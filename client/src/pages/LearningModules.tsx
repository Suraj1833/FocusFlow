import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

export default function LearningModules() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card className="max-w-md">
        <CardHeader className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="text-lg">Learning Modules</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Bite-sized guided modules to help you level up on real tasks.
            </CardDescription>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="px-2 py-1">
              Premium
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="text-sm text-muted-foreground">
            Learning Modules are part of our Premium plan. They include guided
            walkthroughs, tips, and short exercises tied to real Jira tasks to
            help interns and junior devs ship with confidence.
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => setOpen(true)}>
              Request access
            </Button>

            <a
              href="mailto:sales@yourcompany.com?subject=Access%20to%20FocusFlow%20Learning%20Modules"
              onClick={(e) => {
                // allow mailto primarily; keep modal as secondary
              }}
              className="text-sm text-muted-foreground underline hover:text-primary"
            >
              Or email sales
            </a>
          </div>

          <div className="text-xs text-muted-foreground">
            Not sure if Premium is right for you? Request a demo and we'll show
            how Learning Modules map to your team's Jira workflow.
          </div>
        </CardContent>
      </Card>

      {/* Lightweight modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          aria-modal="true"
          role="dialog"
        >
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-lg bg-background rounded-lg shadow-lg border p-6 z-10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold">
                  Request access to Learning Modules
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Thanks for your interest! Learning Modules are included with
                  FocusFlow Premium.
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="rounded p-1 hover:bg-muted/50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <p>
                To request access, please contact our team. We'll help you
                enable Learning Modules for your workspace and schedule a quick
                demo if needed.
              </p>

              <div className="flex gap-3">
                <a
                  href="mailto:sales@yourcompany.com?subject=Request%20Access%20to%20FocusFlow%20Learning%20Modules"
                  className="inline-block"
                >
                  <Button>Contact Sales</Button>
                </a>
                <button
                  onClick={() => {
                    // quick simulated request action
                    // In a real app we would call an API here.
                    setOpen(false);
                    window.setTimeout(
                      () =>
                        alert("Request sent — our team will reach out soon!"),
                      150,
                    );
                  }}
                  className="inline-flex items-center justify-center rounded-md px-3 py-2 border bg-muted text-sm hover:bg-muted/80"
                >
                  Request access now
                </button>
              </div>

              <div className="text-xs text-muted-foreground">
                By contacting sales, you can ask about pricing, provisioning for
                your Jira workspace, and custom onboarding for interns.
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
