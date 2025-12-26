import { pgTable, text, serial, integer, boolean, timestamp, varchar, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const facilityTypeEnum = pgEnum("facility_type", [
  "resort",
  "hotel",
  "pension",
  "restaurant",
  "bakery",
  "korean_cuisine",
  "cafe",
  "dessert",
  "dried_goods",
  "seafood",
  "museum",
  "art_gallery",
  "exhibition",
  "literary_hall",
  "botanical_garden",
  "campsite",
  "retreat_forest",
  "cave",
  "waterfall",
  "park_garden",
  "suspension_bridge",
  "cable_car",
  "experience_village",
  "health_checkup",
  "car_repair",
  "sports_facility",
  "medical_facility",
  "hospital_clinic",
  "other"
]);

export const franchises = pgTable("franchises", {
  id: serial("id").primaryKey(),
  facilityType: facilityTypeEnum("facility_type").notNull(),
  name: text("name").notNull(),
  location: text("location").notNull(),
  region: text("region"),
  businessRegistrationNumber: text("business_registration_number").notNull(),
  businessStatus: text("business_status").notNull(),
  imageUrl: text("image_url"),
  viewCount: integer("view_count").default(0),
  // Owner information
  ownerName: text("owner_name"),
  phoneNumber: text("phone_number"),
  registrationPassword: text("registration_password"),
  // NTS verification fields
  ntsBusinessStatus: text("nts_business_status"), // 계속사업자, 휴업자, 폐업자
  ntsBusinessStatusCode: text("nts_business_status_code"), // 01: 계속, 02: 휴업, 03: 폐업
  ntsTaxType: text("nts_tax_type"), // 부가가치세 일반과세자, 간이과세자, 면세사업자 등
  ntsTaxTypeCode: text("nts_tax_type_code"),
  ntsEndDate: text("nts_end_date"), // 폐업일자
  ntsVerifiedAt: timestamp("nts_verified_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertFranchiseSchema = createInsertSchema(franchises).omit({ 
  id: true, 
  createdAt: true,
  viewCount: true,
  ntsBusinessStatus: true,
  ntsBusinessStatusCode: true,
  ntsTaxType: true,
  ntsTaxTypeCode: true,
  ntsEndDate: true,
  ntsVerifiedAt: true,
});

export type Franchise = typeof franchises.$inferSelect;
export type InsertFranchise = z.infer<typeof insertFranchiseSchema>;

// NTS API response type
export interface NtsVerificationResult {
  b_no: string;
  b_stt: string;
  b_stt_cd: string;
  tax_type: string;
  tax_type_cd: string;
  end_dt: string;
  utcc_yn: string;
  tax_type_change_dt: string;
  invoice_apply_dt: string;
}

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
