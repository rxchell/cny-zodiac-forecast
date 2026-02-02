import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const votes = pgTable("votes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  votedYes: integer("voted_yes").notNull().default(0),
  votedNo: integer("voted_no").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertVoteSchema = createInsertSchema(votes).pick({});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Vote = typeof votes.$inferSelect;

export interface ZodiacForecast {
  id: string;
  title: string;
  icon: string;
  color: string;
  prediction: string;
  details: string;
}

export interface DailyFortune {
  message: string;
  luckyItem: string;
  luckyTime: string;
}

export const zodiacForecasts: ZodiacForecast[] = [
  {
    id: "lucky-color",
    title: "Lucky Colour",
    icon: "palette",
    color: "from-gray-700 to-gray-900",
    prediction: "Gold, Silver & Blue",
    details: "These powerful colours will attract prosperity and good fortune. Wear them on important occasions for maximum luck!"
  },
  {
    id: "health",
    title: "Health",
    icon: "heart",
    color: "from-green-800 to-emerald-900",
    prediction: "Excellent Vitality",
    details: "Your energy levels will be high this year! Focus on morning exercises and maintain a balanced diet for optimal wellness."
  },
  {
    id: "career",
    title: "Career",
    icon: "briefcase",
    color: "from-blue-500 to-indigo-500",
    prediction: "Rising Star",
    details: "Major breakthroughs await! Be bold in presenting your ideas. A promotion or new opportunity may come in the second quarter."
  },
  {
    id: "lucky-number",
    title: "Lucky Number",
    icon: "hash",
    color: "from-purple-800 to-violet-950",
    prediction: "4 & 9",
    details: "These numbers bring fortune! Use them for important decisions, lottery, or when choosing dates for significant events."
  },
  {
    id: "wealth",
    title: "Wealth",
    icon: "coins",
    color: "from-red-800 to-red-950",
    prediction: "Abundant Prosperity",
    details: "Financial luck is strong! Investment opportunities will arise. Be wise with savings and consider long-term investments."
  },
  {
    id: "love",
    title: "Love",
    icon: "heart-handshake",
    color: "from-pink-700 to-rose-900",
    prediction: "Blossoming Romance",
    details: "Singles may find love in unexpected places. Couples will deepen their bond. Communication is key to harmony."
  },
  {
    id: "daily-fortune",
    title: "Daily Fortune",
    icon: "treasure-chest",
    color: "from-amber-600 to-yellow-700",
    prediction: "Today's Lucky Message",
    details: "Tap to reveal your special fortune for today! Discover your lucky item and auspicious time."
  }
];

export const dailyFortunes: string[] = [
  "A surprise gift will brighten your day!",
  "Trust your instincts - they will guide you well.",
  "An old friend will bring good news.",
  "Today is perfect for starting something new.",
  "Patience will reward you with sweet success.",
  "A small act of kindness will return tenfold.",
  "Lucky encounters await you this afternoon.",
  "Your creativity will solve a tricky problem.",
  "Unexpected money may come your way!",
  "Love is in the air - keep your heart open."
];

export const luckyItems: string[] = [
  "Red Envelope", "Gold Coin", "Jade Pendant", 
  "Bamboo Plant", "Koi Fish Charm", "Lucky Cat",
  "Dragon Figurine", "Red Lantern", "Fortune Cookie"
];

export const luckyTimes: string[] = [
  "8:08 AM", "11:11 AM", "2:28 PM", 
  "3:33 PM", "6:08 PM", "8:18 PM"
];
