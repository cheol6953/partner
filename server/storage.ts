import { users, franchises, type User, type InsertUser, type Franchise, type InsertFranchise } from "@shared/schema";
import { db } from "./db";
import { eq, like, or } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Franchise methods
  createFranchise(franchise: InsertFranchise): Promise<Franchise>;
  getFranchises(filters?: { region?: string; name?: string; sortBy?: 'viewCount' | 'recent' }): Promise<Franchise[]>;
  getFranchiseById(id: number): Promise<Franchise | undefined>;
  incrementViewCount(id: number): Promise<void>;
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

  async createFranchise(franchise: InsertFranchise): Promise<Franchise> {
    const [newFranchise] = await db.insert(franchises).values(franchise).returning();
    return newFranchise;
  }

  async getFranchises(filters?: { region?: string; name?: string; sortBy?: 'viewCount' | 'recent' }): Promise<Franchise[]> {
    let query = db.select().from(franchises);

    if (filters?.region) {
      query = query.where(eq(franchises.region, filters.region));
    }

    if (filters?.name) {
      query = query.where(
        or(
          like(franchises.name, `%${filters.name}%`),
          like(franchises.location, `%${filters.name}%`)
        )
      );
    }

    // Apply sorting
    if (filters?.sortBy === 'viewCount') {
      query = query.orderBy((db) => [db.sql`${franchises.viewCount} DESC`]);
    } else {
      query = query.orderBy((db) => [db.sql`${franchises.createdAt} DESC`]);
    }

    return await query;
  }

  async getFranchiseById(id: number): Promise<Franchise | undefined> {
    const [franchise] = await db.select().from(franchises).where(eq(franchises.id, id));
    return franchise;
  }

  async incrementViewCount(id: number): Promise<void> {
    await db.update(franchises)
      .set({ viewCount: db.sql`${franchises.viewCount} + 1` })
      .where(eq(franchises.id, id));
  }
}

export const storage = new DatabaseStorage();
