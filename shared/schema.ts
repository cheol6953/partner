import { pgTable, text, serial, integer, boolean, timestamp, varchar, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const facilityTypeEnum = pgEnum("facility_type", [
  "museum",
  "art_gallery",
  "restaurant",
  "cafe",
  "other"
]);

export const franchises = pgTable("franchises", {
  id: serial("id").primaryKey(),
  facilityType: facilityTypeEnum("facility_type").notNull(),
  name: text("name").notNull(),
  location: text("location").notNull(),
  businessRegistrationNumber: text("business_registration_number").notNull(),
  businessStatus: text("business_status").notNull(),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertFranchiseSchema = createInsertSchema(franchises).omit({ 
  id: true, 
  createdAt: true 
});

export type Franchise = typeof franchises.$inferSelect;
export type InsertFranchise = z.infer<typeof insertFranchiseSchema>;

// Keep existing user schema if needed, or remove if not used in this specific context
// but usually good to keep for future.
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
