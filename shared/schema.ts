import { pgTable, text, serial, timestamp, varchar, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === ROLES ===
// "owner" is the only role that can read booking inquiries; it can do everything else too.
export const ROLES = ["owner", "seo", "content"] as const;
export type Role = (typeof ROLES)[number];

// Each role logs in with a shared password set via Vercel env vars
// (OWNER_PASSWORD / SEO_PASSWORD / CONTENT_PASSWORD). There is no accounts table.

// === AUDIT LOG SCHEMA ===
export const auditLog = pgTable("audit_log", {
  id: serial("id").primaryKey(),
  actor: text("actor").notNull(),
  action: text("action").notNull(),
  target: text("target"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === CORPORATE CONTENT SCHEMA ===
export const corporateContent = pgTable("corporate_content", {
  id: serial("id").primaryKey(),
  sectionKey: text("section_key").notNull().unique(),
  content: jsonb("content").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// === SITE CONTENT SCHEMA (generic content for all pages) ===
export const siteContent = pgTable("site_content", {
  id: serial("id").primaryKey(),
  sectionKey: text("section_key").notNull().unique(),
  content: jsonb("content").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// === SITE IMAGES SCHEMA ===
export const siteImages = pgTable("site_images", {
  id: serial("id").primaryKey(),
  imageKey: text("image_key").notNull().unique(),
  url: text("url").notNull(),
  originalName: text("original_name"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// === TABLE DEFINITIONS ===
export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  eventType: text("event_type").notNull(),
  location: text("location").notNull(),
  date: text("date").notNull(),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  // Null on inquiries sent before the "Check Your Date" form.
  guestCount: text("guest_count"),
  budget: text("budget"),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  location: text("location").notNull(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  imageUrl: text("image_url"),
  content: text("content"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === SCHEMAS ===
// The form requires guest count, budget and email itself. Here they stay optional,
// so a visitor who still has the old form open during a deploy isn't turned away.
const requiredText = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required`).max(max, `${label} is too long`);
export const insertInquirySchema = createInsertSchema(inquiries)
  .omit({ id: true, createdAt: true })
  .extend({
    eventType: requiredText("Event type", 100),
    location: requiredText("City & venue", 500),
    date: requiredText("Event date", 40),
    name: requiredText("Name", 200),
    message: z.string().max(5000, "Your message is too long").nullish(),
  });
export const insertPostSchema = createInsertSchema(posts).omit({ id: true, createdAt: true });
export const insertCorporateContentSchema = createInsertSchema(corporateContent).omit({ id: true, updatedAt: true });
export const updateCorporateContentSchema = z.object({
  sectionKey: z.string(),
  content: z.record(z.any()),
});
export const insertSiteContentSchema = createInsertSchema(siteContent).omit({ id: true, updatedAt: true });
export const updateSiteContentSchema = z.object({
  sectionKey: z.string(),
  content: z.record(z.any()),
});
export const insertSiteImageSchema = createInsertSchema(siteImages).omit({ id: true, updatedAt: true });

// === TYPES ===
export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;

export type Post = typeof posts.$inferSelect;
export type InsertPost = z.infer<typeof insertPostSchema>;

export type CorporateContent = typeof corporateContent.$inferSelect;
export type InsertCorporateContent = z.infer<typeof insertCorporateContentSchema>;
export type UpdateCorporateContent = z.infer<typeof updateCorporateContentSchema>;

export type SiteContent = typeof siteContent.$inferSelect;
export type InsertSiteContent = z.infer<typeof insertSiteContentSchema>;
export type UpdateSiteContent = z.infer<typeof updateSiteContentSchema>;

export type SiteImage = typeof siteImages.$inferSelect;
export type InsertSiteImage = z.infer<typeof insertSiteImageSchema>;

export type AuditLogEntry = typeof auditLog.$inferSelect;
export type InsertAuditLogEntry = typeof auditLog.$inferInsert;
