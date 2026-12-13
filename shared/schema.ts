
import { pgTable, text, serial, integer, numeric, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  age: integer("age").notNull(),
  amh: numeric("amh").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const guides = pgTable("guides", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  category: text("category").notNull(),
  order: integer("order").notNull(),
});

export const insertInquirySchema = createInsertSchema(inquiries).pick({
  age: true,
  amh: true,
}).extend({
  amh: z.union([z.number(), z.string()])
    .transform((value) => String(value))
    .refine(
      (value) => Number.isFinite(Number(value)) && Number(value) >= 0,
      "AMH must be a non-negative number",
    ),
});

export const insertGuideSchema = createInsertSchema(guides).pick({
  title: true,
  content: true,
  category: true,
  order: true,
});

export type InsertInquiry = z.infer<typeof insertInquirySchema>;
export type Inquiry = typeof inquiries.$inferSelect;
export type InsertGuide = z.infer<typeof insertGuideSchema>;
export type Guide = typeof guides.$inferSelect;
