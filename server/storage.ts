import { type User, type InsertUser, type AudioCacheEntry, type InsertAudioCache, users, audioCache } from "@shared/schema";
import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

const db = drizzle(pool);

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getCachedAudio(cardId: string, language: string, voiceId: string): Promise<AudioCacheEntry | undefined>;
  cacheAudio(entry: InsertAudioCache): Promise<AudioCacheEntry>;
  clearAudioCache(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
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

  async getCachedAudio(cardId: string, language: string, voiceId: string): Promise<AudioCacheEntry | undefined> {
    const [entry] = await db
      .select()
      .from(audioCache)
      .where(
        and(
          eq(audioCache.cardId, cardId),
          eq(audioCache.language, language),
          eq(audioCache.voiceId, voiceId)
        )
      );
    return entry;
  }

  async cacheAudio(entry: InsertAudioCache): Promise<AudioCacheEntry> {
    const [cached] = await db.insert(audioCache).values(entry).returning();
    return cached;
  }

  async clearAudioCache(): Promise<void> {
    await db.delete(audioCache);
  }
}

export const storage = new DatabaseStorage();
