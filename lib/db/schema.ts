import { pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core"

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  fullName: varchar("full_name", { length: 160 }).notNull(),
  email: varchar("email", { length: 254 }).notNull(),
  company: varchar("company", { length: 160 }),
  service: varchar("service", { length: 120 }).notNull(),
  budget: varchar("budget", { length: 80 }).notNull(),
  description: text("description").notNull(),
  source: varchar("source", { length: 80 }).default("website").notNull(),
  status: varchar("status", { length: 32 }).default("new").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
})

export type Inquiry = typeof inquiries.$inferSelect
export type NewInquiry = typeof inquiries.$inferInsert
