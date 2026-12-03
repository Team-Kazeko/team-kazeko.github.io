import { teamMembers, carPhases, messages, type InsertTeamMember, type InsertCarPhase, type InsertMessage, type TeamMember, type CarPhase, type Message } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getTeamMembers(): Promise<TeamMember[]>;
  createTeamMember(member: InsertTeamMember): Promise<TeamMember>;
  clearTeamMembers(): Promise<void>;

  getCarPhases(): Promise<CarPhase[]>;
  createCarPhase(phase: InsertCarPhase): Promise<CarPhase>;
  clearCarPhases(): Promise<void>;

  createMessage(message: InsertMessage): Promise<Message>;
}

export class DatabaseStorage implements IStorage {
  async getTeamMembers(): Promise<TeamMember[]> {
    return await db.select().from(teamMembers).orderBy(teamMembers.order);
  }

  async createTeamMember(member: InsertTeamMember): Promise<TeamMember> {
    const [newMember] = await db.insert(teamMembers).values(member).returning();
    return newMember;
  }

  async clearTeamMembers(): Promise<void> {
    await db.delete(teamMembers);
  }

  async getCarPhases(): Promise<CarPhase[]> {
    return await db.select().from(carPhases).orderBy(carPhases.order);
  }

  async createCarPhase(phase: InsertCarPhase): Promise<CarPhase> {
    const [newPhase] = await db.insert(carPhases).values(phase).returning();
    return newPhase;
  }

  async clearCarPhases(): Promise<void> {
    await db.delete(carPhases);
  }

  async createMessage(message: InsertMessage): Promise<Message> {
    const [newMessage] = await db.insert(messages).values(message).returning();
    return newMessage;
  }
}

export const storage = new DatabaseStorage();
