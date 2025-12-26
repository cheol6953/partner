import { users, franchises, type User, type InsertUser, type Franchise, type InsertFranchise, type NtsVerificationResult } from "@shared/schema";
import { db } from "./db";
import { eq, ilike, and, desc, SQL } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Franchise methods
  createFranchise(franchise: InsertFranchise): Promise<Franchise>;
  getFranchises(filters?: { region?: string; name?: string; sortBy?: 'viewCount' | 'recent' }): Promise<Franchise[]>;
  getFranchiseById(id: number): Promise<Franchise | undefined>;
  incrementViewCount(id: number): Promise<number>;
  updateFranchiseVerification(id: number, data: NtsVerificationResult): Promise<Franchise | undefined>;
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
    const conditions: SQL[] = [];

    if (filters?.region) {
      conditions.push(eq(franchises.region, filters.region));
    }

    if (filters?.name) {
      conditions.push(ilike(franchises.name, `%${filters.name}%`));
    }

    let query = db.select().from(franchises).$dynamic();

    if (conditions.length > 0) {
      query = query.where(conditions.length === 1 ? conditions[0] : and(...conditions));
    }

    // Apply sorting with secondary sort by createdAt for stability
    if (filters?.sortBy === 'viewCount') {
      return await query.orderBy(desc(franchises.viewCount), desc(franchises.createdAt));
    } else {
      return await query.orderBy(desc(franchises.createdAt));
    }
  }

  async getFranchiseById(id: number): Promise<Franchise | undefined> {
    const [franchise] = await db.select().from(franchises).where(eq(franchises.id, id));
    return franchise;
  }

  async incrementViewCount(id: number): Promise<number> {
    const franchise = await this.getFranchiseById(id);
    if (!franchise) return 0;
    
    const newCount = (franchise.viewCount || 0) + 1;
    await db.update(franchises)
      .set({ viewCount: newCount })
      .where(eq(franchises.id, id));
    
    return newCount;
  }

  async updateFranchiseVerification(id: number, data: NtsVerificationResult): Promise<Franchise | undefined> {
    const [updated] = await db.update(franchises)
      .set({
        ntsBusinessStatus: data.b_stt,
        ntsBusinessStatusCode: data.b_stt_cd,
        ntsTaxType: data.tax_type,
        ntsTaxTypeCode: data.tax_type_cd,
        ntsEndDate: data.end_dt || null,
        ntsVerifiedAt: new Date(),
      })
      .where(eq(franchises.id, id))
      .returning();
    
    return updated;
  }
}

export const storage = new DatabaseStorage();
