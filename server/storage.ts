import { type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

export interface VoteData {
  yesVotes: number;
  noVotes: number;
}

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getVotes(): Promise<VoteData>;
  addVote(type: "yes" | "no"): Promise<VoteData>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private votes: VoteData;

  constructor() {
    this.users = new Map();
    this.votes = { yesVotes: 88, noVotes: 3 };
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getVotes(): Promise<VoteData> {
    return { ...this.votes };
  }

  async addVote(type: "yes" | "no"): Promise<VoteData> {
    if (type === "yes") {
      this.votes.yesVotes++;
    } else {
      this.votes.noVotes++;
    }
    return { ...this.votes };
  }
}

export const storage = new MemStorage();
