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
  years: number[];
  element: string;
  luckyColors: string[];
  luckyNumbers: string;
}

export const zodiacAnimals: ZodiacAnimal[] = [
  { id: "rat", name: "Rat", years: [1936, 1948, 1960, 1972, 1984, 1996, 2008, 2020], element: "Water", luckyColors: ["Blue", "Gold", "Green"], luckyNumbers: "2 & 3" },
  { id: "ox", name: "Ox", years: [1937, 1949, 1961, 1973, 1985, 1997, 2009, 2021], element: "Earth", luckyColors: ["White", "Yellow", "Green"], luckyNumbers: "1 & 4" },
  { id: "tiger", name: "Tiger", years: [1938, 1950, 1962, 1974, 1986, 1998, 2010, 2022], element: "Wood", luckyColors: ["Blue", "Gray", "Orange"], luckyNumbers: "1 & 3" },
  { id: "rabbit", name: "Rabbit", years: [1939, 1951, 1963, 1975, 1987, 1999, 2011, 2023], element: "Wood", luckyColors: ["Red", "Pink", "Purple"], luckyNumbers: "3 & 4" },
  { id: "dragon", name: "Dragon", years: [1940, 1952, 1964, 1976, 1988, 2000, 2012, 2024], element: "Earth", luckyColors: ["Gold", "Silver", "Gray"], luckyNumbers: "1 & 6" },
  { id: "snake", name: "Snake", years: [1941, 1953, 1965, 1977, 1989, 2001, 2013, 2025], element: "Fire", luckyColors: ["Black", "Red", "Yellow"], luckyNumbers: "2 & 8" },
  { id: "horse", name: "Horse", years: [1942, 1954, 1966, 1978, 1990, 2002, 2014, 2026], element: "Fire", luckyColors: ["Yellow", "Green", "Red"], luckyNumbers: "2 & 7" },
  { id: "goat", name: "Goat", years: [1943, 1955, 1967, 1979, 1991, 2003, 2015, 2027], element: "Earth", luckyColors: ["Brown", "Red", "Purple"], luckyNumbers: "3 & 9" },
  { id: "monkey", name: "Monkey", years: [1944, 1956, 1968, 1980, 1992, 2004, 2016, 2028], element: "Metal", luckyColors: ["White", "Blue", "Gold"], luckyNumbers: "4 & 9" },
  { id: "rooster", name: "Rooster", years: [1945, 1957, 1969, 1981, 1993, 2005, 2017, 2029], element: "Metal", luckyColors: ["Gold", "Brown", "Yellow"], luckyNumbers: "5 & 7" },
  { id: "dog", name: "Dog", years: [1946, 1958, 1970, 1982, 1994, 2006, 2018, 2030], element: "Earth", luckyColors: ["Red", "Green", "Purple"], luckyNumbers: "3 & 4" },
  { id: "pig", name: "Pig", years: [1947, 1959, 1971, 1983, 1995, 2007, 2019, 2031], element: "Water", luckyColors: ["Yellow", "Gray", "Brown"], luckyNumbers: "2 & 5" },
];

// Unique forecasts for each zodiac animal based on traditional Chinese astrology
const animalForecasts: Record<string, {
  health: { prediction: string; details: string };
  career: { prediction: string; details: string };
  wealth: { prediction: string; details: string };
  love: { prediction: string; details: string };
}> = {
  rat: {
    health: { prediction: "Watch Your Nerves", details: "Rats are naturally anxious and quick-thinking. In 2026, focus on calming activities like meditation. Your nervous system needs rest - avoid excessive caffeine and late nights." },
    career: { prediction: "Strategic Success", details: "Your clever mind and adaptability shine this year! Use your natural charm to network. Mid-year brings opportunities for leadership roles. Trust your instincts in negotiations." },
    wealth: { prediction: "Accumulating Fortune", details: "Rats are natural savers. 2026 rewards your thrifty nature with steady gains. Avoid risky investments - your cautious approach to money will pay off. Spring brings unexpected income." },
    love: { prediction: "Charming Connections", details: "Your wit and sociability attract admirers. Singles may find love through friends or social events. Couples should plan romantic adventures - your partner craves your playful attention." },
  },
  ox: {
    health: { prediction: "Steady & Strong", details: "The dependable Ox enjoys robust constitution in 2026. Your endurance is your strength, but don't overwork. Schedule regular breaks and prioritize sleep. Stomach health needs attention." },
    career: { prediction: "Patient Progress", details: "Your diligence and reliability are recognized this year. Slow and steady wins the race - don't rush important decisions. Autumn brings promotion opportunities for those who've worked hard." },
    wealth: { prediction: "Solid Foundations", details: "Oxen build wealth through hard work, not luck. 2026 favors real estate and long-term investments. Avoid lending money to friends. Your practical approach to finances ensures security." },
    love: { prediction: "Loyal Devotion", details: "Oxen seek deep, committed relationships. Singles may find a steady partner in work environments. Couples thrive through shared responsibilities - plan a home project together." },
  },
  tiger: {
    health: { prediction: "High Energy Year", details: "Tigers have boundless energy but must channel it wisely. 2026 calls for regular exercise to burn off restlessness. Watch for stress-related tension in shoulders and back." },
    career: { prediction: "Bold Leaps Forward", details: "Your courage and competitive spirit bring major wins! Take calculated risks in Q2. Leadership roles suit you well, but practice patience with slower colleagues." },
    wealth: { prediction: "Feast or Famine", details: "Tigers experience dramatic financial swings. 2026 brings both windfalls and unexpected expenses. Create an emergency fund. Avoid gambling - your confidence may exceed your luck." },
    love: { prediction: "Passionate Adventures", details: "Tigers love intensely and attract easily. Singles should avoid rushing into commitments. Couples need excitement - plan spontaneous trips. Jealousy is your relationship challenge this year." },
  },
  rabbit: {
    health: { prediction: "Gentle Self-Care", details: "Sensitive Rabbits need peaceful environments for good health. 2026 calls for stress reduction and gentle exercise like yoga. Protect your emotional wellbeing - limit negative media." },
    career: { prediction: "Diplomatic Success", details: "Your tact and artistic sensibilities shine professionally. Creative fields and negotiation roles favor you. Avoid office politics - your peacemaking skills are needed elsewhere." },
    wealth: { prediction: "Refined Prosperity", details: "Rabbits attract wealth through elegance and good taste. Art, fashion, and beauty investments pay off. Your cautious nature protects you from scams. Inheritance possible for some." },
    love: { prediction: "Tender Romance", details: "Romantic and affectionate, Rabbits seek harmonious love. Singles attract cultured admirers. Couples flourish with quality time and thoughtful gestures. Avoid critical partners." },
  },
  dragon: {
    health: { prediction: "Vitality Peaks", details: "Powerful Dragons enjoy excellent health in 2026! Your natural vigor carries you far, but ego can lead to burnout. Balance ambition with rest. Heart health needs attention." },
    career: { prediction: "Commanding Heights", details: "This is YOUR year for career dominance! Dragons attract success effortlessly. Major promotions, business launches, and recognition await. Your charisma opens doors - walk through them confidently." },
    wealth: { prediction: "Golden Abundance", details: "Dragons are destined for wealth in 2026. Bold investments pay off handsomely. Business ventures thrive under your leadership. Share your fortune generously - karma returns threefold." },
    love: { prediction: "Magnetic Attraction", details: "Dragons mesmerize potential partners with their power and charm. Singles have many suitors - choose wisely. Couples must balance power - let your partner shine sometimes too." },
  },
  snake: {
    health: { prediction: "Mind-Body Balance", details: "Intuitive Snakes must trust their body's signals. 2026 favors holistic health approaches. Digestion and circulation need attention. Your natural wisdom guides you toward healing practices." },
    career: { prediction: "Strategic Moves", details: "Snakes excel through intelligence and careful planning. Behind-the-scenes work brings rewards. Avoid power struggles - use your wisdom to outmaneuver obstacles elegantly." },
    wealth: { prediction: "Calculated Gains", details: "Snakes accumulate wealth through shrewd decisions. 2026 favors research-based investments. Trust your instincts about financial opportunities. Beware of those seeking to exploit your generosity." },
    love: { prediction: "Mysterious Allure", details: "Snakes captivate with depth and mystery. Singles attract intense connections. Couples need to maintain intrigue - reveal yourselves slowly. Jealousy and possessiveness are your challenges." },
  },
  horse: {
    health: { prediction: "Active Vitality", details: "This is your year, Horse! Your natural athleticism peaks in 2026. Channel energy into outdoor activities. Watch for overexertion - even Horses need to rest. Leg and joint care essential." },
    career: { prediction: "Freedom to Excel", details: "Horses thrive in independent roles this year. Entrepreneurship favors you. Avoid restrictive corporate environments. Travel for work brings opportunities. Your enthusiasm inspires teams." },
    wealth: { prediction: "Adventurous Fortune", details: "Horses earn through passion and movement. 2026 brings wealth through travel, sports, or transportation industries. Impulsive spending is your weakness - budget for adventures separately." },
    love: { prediction: "Wild Hearts", details: "Free-spirited Horses need partners who respect independence. Singles find love during travels or activities. Couples should explore together - routine kills Horse romance." },
  },
  goat: {
    health: { prediction: "Nurturing Wellness", details: "Gentle Goats need calm environments for health. 2026 calls for artistic expression as therapy. Anxiety affects digestion - eat mindfully. Nature walks restore your spirit." },
    career: { prediction: "Creative Flow", details: "Goats shine in artistic and caring professions. 2026 rewards your creativity and compassion. Seek supportive work environments - harsh criticism damages your performance." },
    wealth: { prediction: "Comfortable Security", details: "Goats prefer comfort over extreme wealth. 2026 brings enough for a peaceful life. Patron supporters may fund your creative projects. Avoid financial risks - stability matters more to you." },
    love: { prediction: "Gentle Devotion", details: "Romantic Goats seek partners who provide security and appreciation. Singles attract through vulnerability and artistic talents. Couples flourish with domestic harmony and shared aesthetics." },
  },
  monkey: {
    health: { prediction: "Mental Agility", details: "Quick-witted Monkeys need mental stimulation for health. 2026 calls for puzzles, learning, and variety. Boredom leads to unhealthy habits. Nervous system needs B vitamins." },
    career: { prediction: "Clever Innovation", details: "Monkeys outsmart the competition this year! Your problem-solving abilities bring recognition. Tech and communication fields favor you. Multiple income streams suit your versatile nature." },
    wealth: { prediction: "Resourceful Gains", details: "Clever Monkeys find money in unusual places. 2026 brings opportunities through innovation and quick thinking. Trading and negotiation bring profits. Avoid get-rich-quick schemes despite your confidence." },
    love: { prediction: "Playful Romance", details: "Witty Monkeys attract through humor and intelligence. Singles find love through games and adventures. Couples need constant stimulation - boredom kills Monkey relationships. Keep things fun!" },
  },
  rooster: {
    health: { prediction: "Disciplined Wellness", details: "Organized Roosters thrive with health routines. 2026 rewards early rising and structured exercise. Perfectionism can cause stress - allow for flexibility. Respiratory health needs attention." },
    career: { prediction: "Precision Pays", details: "Detail-oriented Roosters excel in 2026. Your organizational skills are valued. Finance, administration, and quality control roles shine. Speak up about achievements - modesty hides your talents." },
    wealth: { prediction: "Methodical Prosperity", details: "Roosters build wealth through careful planning and hard work. 2026 favors budgeting and systematic saving. Your keen eye spots good investments. Avoid flashy spending to impress others." },
    love: { prediction: "Devoted Partnership", details: "Loyal Roosters seek admiration and appreciation. Singles attract through confidence and style. Couples thrive with mutual respect and shared goals. Criticism pushes partners away - offer praise instead." },
  },
  dog: {
    health: { prediction: "Faithful Wellness", details: "Loyal Dogs maintain steady health through consistent habits. 2026 calls for social activity - isolation harms you. Worry affects sleep and stomach. Regular walks with friends boost wellbeing." },
    career: { prediction: "Trustworthy Success", details: "Dogs earn success through reliability and honesty. 2026 rewards your loyalty with stable positions. Service and protection fields favor you. Your integrity attracts mentors and promotions." },
    wealth: { prediction: "Honest Earnings", details: "Dogs accumulate wealth slowly but surely. 2026 brings security through steady employment. You're too generous - learn to receive as well as give. Avoid lending beyond your means." },
    love: { prediction: "Loyal Companion", details: "Devoted Dogs make faithful partners. Singles find love through shared causes or community activities. Couples bond through service to others. Your anxiety about betrayal needs addressing." },
  },
  pig: {
    health: { prediction: "Indulgent Balance", details: "Pleasure-loving Pigs must balance enjoyment with moderation. 2026 tempts with excess - watch diet and alcohol. Your good nature attracts others who may drain your energy. Set boundaries." },
    career: { prediction: "Generous Success", details: "Pigs succeed through kindness and collaboration. 2026 favors hospitality, entertainment, and care industries. Your sincerity wins trust. Don't let others take credit for your work." },
    wealth: { prediction: "Fortunate Abundance", details: "Lucky Pigs attract wealth effortlessly. 2026 brings prosperity through generosity - what you give returns multiplied. Watch for overspending on loved ones. Comfort is your priority over status." },
    love: { prediction: "Warm-Hearted Love", details: "Affectionate Pigs create cozy, loving relationships. Singles attract through kindness and good food. Couples thrive in domestic bliss. Your trusting nature can be exploited - choose partners carefully." },
  },
};

// Generate forecasts for a specific zodiac animal
export function getZodiacForecasts(animalId: string): ZodiacForecast[] {
  const animal = zodiacAnimals.find(a => a.id === animalId) || zodiacAnimals[0];
  const forecasts = animalForecasts[animalId] || animalForecasts.rat;
  
  return [
    {
      id: "lucky-color",
      title: "Lucky Colour",
      icon: "palette",
      color: "from-gray-700 to-gray-900",
      prediction: animal.luckyColors.join(", "),
      details: `These powerful colours will attract prosperity and good fortune for ${animal.name} in 2026. Wear them on important occasions for maximum luck!`,
    },
    {
      id: "health",
      title: "Health",
      icon: "heart",
      color: "from-green-800 to-emerald-900",
      ...forecasts.health,
    },
    {
      id: "career",
      title: "Career",
      icon: "briefcase",
      color: "from-blue-500 to-indigo-500",
      ...forecasts.career,
    },
    {
      id: "lucky-number",
      title: "Lucky Number",
      icon: "hash",
      color: "from-purple-800 to-violet-950",
      prediction: animal.luckyNumbers,
      details: `These numbers bring fortune to ${animal.name}! Use them for important decisions, lottery, or when choosing dates for significant events in 2026.`,
    },
    {
      id: "wealth",
      title: "Wealth",
      icon: "coins",
      color: "from-red-800 to-red-950",
      ...forecasts.wealth,
    },
    {
      id: "love",
      title: "Love",
      icon: "heart-handshake",
      color: "from-pink-700 to-rose-900",
      ...forecasts.love,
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
