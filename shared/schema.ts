import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Tickets table
export const tickets = pgTable("tickets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: text("key").notNull().unique(), // JIRA key like DEV-123
  title: text("title").notNull(),
  description: text("description"),
  priority: text("priority").notNull(), // low, medium, high, highest
  type: text("type").notNull(), // story, task, bug, epic
  status: text("status").notNull(), // todo, in-progress, done
  assignee: text("assignee").notNull(),
  parent: text("parent"), // parent epic/story
  estimate: text("estimate"), // like "8h", "2h"
  dueDate: text("due_date"), // formatted date string
  labels: text("labels").array(), // JIRA labels
  comments: integer("comments").default(0), // number of comments
  score: real("score").notNull(), // AI calculated score
  scoreFactors: jsonb("score_factors"), // explanation of score calculation
  whySelected: text("why_selected"), // human readable explanation
  isFocused: boolean("is_focused").default(false), // is this the current focus
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Microtasks table
export const microtasks = pgTable("microtasks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ticketId: varchar("ticket_id").notNull().references(() => tickets.id),
  title: text("title").notNull(),
  description: text("description"),
  timeEstimate: text("time_estimate").notNull(), // like "45 min"
  completed: boolean("completed").default(false),
  order: integer("order").notNull(), // for sorting
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertTicketSchema = createInsertSchema(tickets).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMicrotaskSchema = createInsertSchema(microtasks).omit({
  id: true,
  createdAt: true,
});

export type InsertTicket = z.infer<typeof insertTicketSchema>;
export type Ticket = typeof tickets.$inferSelect;
export type InsertMicrotask = z.infer<typeof insertMicrotaskSchema>;
export type Microtask = typeof microtasks.$inferSelect;

// Frontend interfaces for compatibility
export interface JIRATicket {
  key: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high" | "highest";
  type: "story" | "task" | "bug" | "epic";
  assignee: string;
  assignedBy: string;
  dueDate?: string;
  estimate?: string;
  microTasks: MicroTask[];
  whySelected: string;
  score: number;
  scoreFactors: ScoreFactors;
}

export interface MicroTask {
  id: string;
  title: string;
  description: string;
  timeEstimate: string;
  completed: boolean;
}

export interface TicketListItem {
  key: string;
  title: string;
  priority: 'low' | 'medium' | 'high' | 'highest';
  type: 'story' | 'task' | 'bug' | 'epic';
  parent?: string;
  assignee: string;
  status: 'todo' | 'in-progress' | 'done';
  estimate?: string;
  score: number;
  scoreFactors: ScoreFactors;
  isFocused?: boolean;
}

export interface ScoreFactors {
  priorityWeight: number;
  dueDateUrgency: number;
  effortScore: number;
  parentContext: number;
  statusWeight: number;
  freshnessScore: number;
  commentActivity: number;
  explanation: string;
}
