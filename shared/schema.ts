import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("admin"),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true, role: true });
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  nameAr: text("name_ar").notNull(),
  price: integer("price").notNull(),
  category: text("category").notNull(),
  condition: text("condition").notNull().default("new"),
  stock: integer("stock").notNull().default(0),
  image: text("image"),
  description: text("description"),
  descriptionAr: text("description_ar"),
  batteryHealth: integer("battery_health"),
});

export const insertProductSchema = createInsertSchema(products).omit({ id: true });
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

export const sellerSubmissions = pgTable("seller_submissions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  deviceModel: text("device_model").notNull(),
  storage: text("storage").notNull(),
  batteryHealth: integer("battery_health").notNull(),
  openedBefore: boolean("opened_before").notNull().default(false),
  partsReplaced: boolean("parts_replaced").notNull().default(false),
  frontImage: text("front_image").notNull(),
  backImage: text("back_image").notNull(),
  sidesImage: text("sides_image").notNull(),
  batteryImage: text("battery_image"),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertSellerSubmissionSchema = createInsertSchema(sellerSubmissions).omit({ id: true, status: true, createdAt: true });
export type InsertSellerSubmission = z.infer<typeof insertSellerSubmissionSchema>;
export type SellerSubmission = typeof sellerSubmissions.$inferSelect;

export const serviceRequests = pgTable("service_requests", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  deviceModel: text("device_model").notNull(),
  issueDescription: text("issue_description").notNull(),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertServiceRequestSchema = createInsertSchema(serviceRequests).omit({ id: true, status: true, createdAt: true });
export type InsertServiceRequest = z.infer<typeof insertServiceRequestSchema>;
export type ServiceRequest = typeof serviceRequests.$inferSelect;
