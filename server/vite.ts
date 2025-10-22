// server/vite.ts
import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { createServer as createViteServer, createLogger } from "vite";
import { type Server } from "http";
import viteConfig from "../vite.config";
import { nanoid } from "nanoid";
import { fileURLToPath } from "url";

/**
 * Compute __dirname in ESM modules (package.json has "type": "module").
 * This ensures path.resolve(...) always gets a string and avoids
 * ERR_INVALID_ARG_TYPE when files referenced import.meta...
 */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const viteLogger = createLogger();

/** Simple logger used by the server for debug output */
export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

/**
 * Setup Vite middleware for development mode.
 *
 * - Resolves vite.config if it is a factory function (sync or async)
 * - Ensures root is set correctly so Vite can resolve /src/main.tsx
 */
export async function setupVite(app: Express, server: Server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true as const,
  };

  // Resolve viteConfig in a safe way if it was exported as a factory (function)
  let resolvedViteConfig: any = viteConfig;

  if (typeof viteConfig === "function") {
    try {
      // Some vite.config factories accept an `env` argument. Use the function's
      // declared arity to decide how to call it safely.
      const fn: any = viteConfig as any;
      if (typeof fn.length === "number" && fn.length > 0) {
        // Provide an empty env object if the factory expects arguments.
        // Cast to any to satisfy TypeScript at compile time.
        resolvedViteConfig = await fn({} as any);
      } else {
        // No parameters declared, just call it.
        resolvedViteConfig = await fn();
      }
    } catch (err) {
      // If calling the factory fails for any reason, warn and fall back to the raw import.
      console.warn("Warning: calling vite.config factory failed:", err);
      resolvedViteConfig = viteConfig;
    }
  }

  // Ensure root is present so Vite resolves client paths correctly
  if (!resolvedViteConfig || !resolvedViteConfig.root) {
    resolvedViteConfig = {
      ...(resolvedViteConfig || {}),
      root: path.resolve(__dirname, "..", "client"),
    };
  }

  const vite = await createViteServer({
    ...resolvedViteConfig,
    // don't load config file from disk (we passed it already / resolved it)
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg: unknown, options?: any) => {
        viteLogger.error(msg as any, options);
        // hard exit on critical vite errors to make debugging obvious
        process.exit(1);
      },
    },
    server: serverOptions,
    appType: "custom",
  });

  // use Vite's middleware
  app.use(vite.middlewares);

  // Serve index.html via Vite transform so imports like /src/main.tsx are resolved
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;

    try {
      const clientTemplate = path.resolve(__dirname, "..", "client", "index.html");

      // debug logging - helps confirm the template path & existence
      log(`clientTemplate path: ${clientTemplate}`, "vite-debug");
      log(`clientTemplate exists: ${fs.existsSync(clientTemplate)}`, "vite-debug");

      // always reload index.html from disk (in dev) in case it changed
      let template = await fs.promises.readFile(clientTemplate, "utf-8");

      // add a cache-busting query so browser sees fresh client bundle during dev
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`,
      );

      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      // give Vite a chance to rewrite stack traces for easier debugging
      try {
        vite.ssrFixStacktrace(e as Error);
      } catch {
        /* ignore */
      }
      next(e);
    }
  });
}

/**
 * Serve production static build from dist/public (client built into dist/public)
 * Assumes build output is at <project-root>/dist/public (vite config build.outDir)
 */
export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");

  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  app.use(express.static(distPath));

  // fallback to index.html for SPA routes
  app.use("*", (_req, res) => {
    res.sendFile(path.resolve(distPath, "index.html"));
  });
}
