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

export interface ZodiacAnimal {
  id: string;
  name: string;
  emoji: string;
  years: number[];
  element: string;
  luckyColors: string[];
  luckyNumbers: string;
}

export const zodiacAnimals: ZodiacAnimal[] = [
  { id: "rat", name: "Rat", emoji: "🐀", years: [1936, 1948, 1960, 1972, 1984, 1996, 2008, 2020], element: "Water", luckyColors: ["Blue", "Gold", "Green"], luckyNumbers: "2 & 3" },
  { id: "ox", name: "Ox", emoji: "🐂", years: [1937, 1949, 1961, 1973, 1985, 1997, 2009, 2021], element: "Earth", luckyColors: ["White", "Yellow", "Green"], luckyNumbers: "1 & 4" },
  { id: "tiger", name: "Tiger", emoji: "🐅", years: [1938, 1950, 1962, 1974, 1986, 1998, 2010, 2022], element: "Wood", luckyColors: ["Blue", "Gray", "Orange"], luckyNumbers: "1 & 3" },
  { id: "rabbit", name: "Rabbit", emoji: "🐇", years: [1939, 1951, 1963, 1975, 1987, 1999, 2011, 2023], element: "Wood", luckyColors: ["Red", "Pink", "Purple"], luckyNumbers: "3 & 4" },
  { id: "dragon", name: "Dragon", emoji: "🐉", years: [1940, 1952, 1964, 1976, 1988, 2000, 2012, 2024], element: "Earth", luckyColors: ["Gold", "Silver", "Gray"], luckyNumbers: "1 & 6" },
  { id: "snake", name: "Snake", emoji: "🐍", years: [1941, 1953, 1965, 1977, 1989, 2001, 2013, 2025], element: "Fire", luckyColors: ["Black", "Red", "Yellow"], luckyNumbers: "2 & 8" },
  { id: "horse", name: "Horse", emoji: "🐴", years: [1942, 1954, 1966, 1978, 1990, 2002, 2014, 2026], element: "Fire", luckyColors: ["Yellow", "Green", "Red"], luckyNumbers: "2 & 7" },
  { id: "goat", name: "Goat", emoji: "🐐", years: [1943, 1955, 1967, 1979, 1991, 2003, 2015, 2027], element: "Earth", luckyColors: ["Brown", "Red", "Purple"], luckyNumbers: "3 & 9" },
  { id: "monkey", name: "Monkey", emoji: "🐒", years: [1944, 1956, 1968, 1980, 1992, 2004, 2016, 2028], element: "Metal", luckyColors: ["White", "Blue", "Gold"], luckyNumbers: "4 & 9" },
  { id: "rooster", name: "Rooster", emoji: "🐓", years: [1945, 1957, 1969, 1981, 1993, 2005, 2017, 2029], element: "Metal", luckyColors: ["Gold", "Brown", "Yellow"], luckyNumbers: "5 & 7" },
  { id: "dog", name: "Dog", emoji: "🐕", years: [1946, 1958, 1970, 1982, 1994, 2006, 2018, 2030], element: "Earth", luckyColors: ["Red", "Green", "Purple"], luckyNumbers: "3 & 4" },
  { id: "pig", name: "Pig", emoji: "🐷", years: [1947, 1959, 1971, 1983, 1995, 2007, 2019, 2031], element: "Water", luckyColors: ["Yellow", "Gray", "Brown"], luckyNumbers: "2 & 5" },
];

// Generate forecasts for a specific zodiac animal
export function getZodiacForecasts(animalId: string): ZodiacForecast[] {
  const animal = zodiacAnimals.find(a => a.id === animalId) || zodiacAnimals[0];
  
  const forecastVariants: Record<string, { prediction: string; details: string }[]> = {
    "lucky-color": [
      { prediction: animal.luckyColors.join(", "), details: `These powerful colours will attract prosperity and good fortune for ${animal.name}. Wear them on important occasions for maximum luck!` },
    ],
    "health": [
      { prediction: "Excellent Vitality", details: `${animal.name}'s energy levels will be high this year! Focus on morning exercises and maintain a balanced diet for optimal wellness.` },
      { prediction: "Steady Energy", details: `A year of balanced health awaits ${animal.name}. Pay attention to rest and stress management for best results.` },
      { prediction: "Strong Constitution", details: `${animal.name} will enjoy robust health. Outdoor activities and fresh air will boost your wellbeing further.` },
    ],
    "career": [
      { prediction: "Rising Star", details: `Major breakthroughs await ${animal.name}! Be bold in presenting your ideas. A promotion or new opportunity may come soon.` },
      { prediction: "Steady Growth", details: `${animal.name} will see consistent career progress. Focus on building relationships and honing your skills.` },
      { prediction: "New Horizons", details: `Exciting career changes await ${animal.name}! Be open to unexpected opportunities that align with your passions.` },
    ],
    "lucky-number": [
      { prediction: animal.luckyNumbers, details: `These numbers bring fortune to ${animal.name}! Use them for important decisions, lottery, or when choosing dates for significant events.` },
    ],
    "wealth": [
      { prediction: "Abundant Prosperity", details: `Financial luck is strong for ${animal.name}! Investment opportunities will arise. Be wise with savings.` },
      { prediction: "Steady Fortune", details: `${animal.name} will enjoy stable finances. Focus on long-term investments and avoid impulsive spending.` },
      { prediction: "Growing Wealth", details: `Money matters improve for ${animal.name}. New income sources may appear - stay alert for opportunities!` },
    ],
    "love": [
      { prediction: "Blossoming Romance", details: `Singles born under ${animal.name} may find love in unexpected places. Couples will deepen their bond.` },
      { prediction: "Harmonious Hearts", details: `Love flourishes for ${animal.name}. Communication is key to maintaining harmony in relationships.` },
      { prediction: "Passionate Connections", details: `${animal.name} will experience deep emotional connections. Be open to expressing your feelings.` },
    ],
  };

  // Use animal id to deterministically pick variants
  const seed = animal.id.charCodeAt(0);
  
  return [
    {
      id: "lucky-color",
      title: "Lucky Colour",
      icon: "palette",
      color: "from-gray-700 to-gray-900",
      ...forecastVariants["lucky-color"][0],
    },
    {
      id: "health",
      title: "Health",
      icon: "heart",
      color: "from-green-800 to-emerald-900",
      ...forecastVariants["health"][seed % forecastVariants["health"].length],
    },
    {
      id: "career",
      title: "Career",
      icon: "briefcase",
      color: "from-blue-500 to-indigo-500",
      ...forecastVariants["career"][seed % forecastVariants["career"].length],
    },
    {
      id: "lucky-number",
      title: "Lucky Number",
      icon: "hash",
      color: "from-purple-800 to-violet-950",
      ...forecastVariants["lucky-number"][0],
    },
    {
      id: "wealth",
      title: "Wealth",
      icon: "coins",
      color: "from-red-800 to-red-950",
      ...forecastVariants["wealth"][seed % forecastVariants["wealth"].length],
    },
    {
      id: "love",
      title: "Love",
      icon: "heart-handshake",
      color: "from-pink-700 to-rose-900",
      ...forecastVariants["love"][seed % forecastVariants["love"].length],
    },
    {
      id: "daily-fortune",
      title: "Daily Fortune",
      icon: "treasure-chest",
      color: "from-amber-600 to-yellow-700",
      prediction: "Today's Lucky Message",
      details: "Tap to reveal your special fortune for today! Discover your lucky item and auspicious time.",
    },
  ];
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
