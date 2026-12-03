import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

export const teamMembers = pgTable("team_members", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  bio: text("bio").notNull(),
  imageUrl: text("image_url").notNull(),
  order: integer("order").notNull().default(0),
});

export const carPhases = pgTable("car_phases", {
  id: serial("id").primaryKey(),
  phase: text("phase").notNull(), // e.g., "Phase 1 - Hayate 11"
  title: text("title").notNull(),
  description: text("description").notNull(),
  sketchUrl: text("sketch_url"),
  cadUrl: text("cad_url"),
  cfdUrl: text("cfd_url"),
  order: integer("order").notNull().default(0),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// === SCHEMAS ===

export const insertTeamMemberSchema = createInsertSchema(teamMembers).omit({ id: true });
export const insertCarPhaseSchema = createInsertSchema(carPhases).omit({ id: true });
export const insertMessageSchema = createInsertSchema(messages).omit({ id: true, createdAt: true });

// === TYPES ===

export type TeamMember = typeof teamMembers.$inferSelect;
export type InsertTeamMember = z.infer<typeof insertTeamMemberSchema>;

export type CarPhase = typeof carPhases.$inferSelect;
export type InsertCarPhase = z.infer<typeof insertCarPhaseSchema>;

export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
