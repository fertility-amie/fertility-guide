
import { db } from "./db";
import { inquiries, guides, type InsertInquiry, type Inquiry, type InsertGuide, type Guide } from "@shared/schema";
import { asc } from "drizzle-orm";

export interface IStorage {
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
  getGuides(): Promise<Guide[]>;
  createGuide(guide: InsertGuide): Promise<Guide>;
}

export class DatabaseStorage implements IStorage {
  async createInquiry(insertInquiry: InsertInquiry): Promise<Inquiry> {
    const [inquiry] = await db.insert(inquiries).values(insertInquiry).returning();
    return inquiry;
  }

  async getGuides(): Promise<Guide[]> {
    return await db.select().from(guides).orderBy(asc(guides.order));
  }

  async createGuide(insertGuide: InsertGuide): Promise<Guide> {
    const [guide] = await db.insert(guides).values(insertGuide).returning();
    return guide;
  }
}

export const storage = new DatabaseStorage();
