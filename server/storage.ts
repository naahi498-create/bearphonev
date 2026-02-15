import { eq } from "drizzle-orm";
import { db } from "./db";
import {
  users, products, sellerSubmissions, serviceRequests,
  type User, type InsertUser,
  type Product, type InsertProduct,
  type SellerSubmission, type InsertSellerSubmission,
  type ServiceRequest, type InsertServiceRequest,
} from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getUserCount(): Promise<number>;

  getProducts(): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: number, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: number): Promise<void>;

  getSellerSubmissions(): Promise<SellerSubmission[]>;
  createSellerSubmission(sub: InsertSellerSubmission): Promise<SellerSubmission>;

  getServiceRequests(): Promise<ServiceRequest[]>;
  createServiceRequest(req: InsertServiceRequest): Promise<ServiceRequest>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getUserCount(): Promise<number> {
    const result = await db.select().from(users);
    return result.length;
  }

  async getProducts(): Promise<Product[]> {
    return db.select().from(products);
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const [created] = await db.insert(products).values(product).returning();
    return created;
  }

  async updateProduct(id: number, product: Partial<InsertProduct>): Promise<Product | undefined> {
    const [updated] = await db.update(products).set(product).where(eq(products.id, id)).returning();
    return updated;
  }

  async deleteProduct(id: number): Promise<void> {
    await db.delete(products).where(eq(products.id, id));
  }

  async getSellerSubmissions(): Promise<SellerSubmission[]> {
    return db.select().from(sellerSubmissions);
  }

  async createSellerSubmission(sub: InsertSellerSubmission): Promise<SellerSubmission> {
    const [created] = await db.insert(sellerSubmissions).values(sub).returning();
    return created;
  }

  async getServiceRequests(): Promise<ServiceRequest[]> {
    return db.select().from(serviceRequests);
  }

  async createServiceRequest(req: InsertServiceRequest): Promise<ServiceRequest> {
    const [created] = await db.insert(serviceRequests).values(req).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
