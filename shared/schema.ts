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
  rating?: string;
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
  { id: "rat", name: "Rat", years: [1936, 1948, 1960, 1972, 1984, 1996, 2008, 2020], element: "Water", luckyColors: ["Blue", "Black"], luckyNumbers: "4 & 9" },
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
  health: { prediction: string; details: string; rating?: string };
  career: { prediction: string; details: string; rating?: string };
  wealth: { prediction: string; details: string; rating?: string };
  love: { prediction: string; details: string; rating?: string };
}> = {
  rat: {
    health: { prediction: "Balance & Rest", details: "The Fire Horse year carries intense Yang Fire energy — Rats may need extra care with stress levels and physical wellbeing. Balance activity and rest, avoid overwork and long nights.", rating: "★★★☆☆" },
    career: { prediction: "Challenging Year", details: "Rats typically directly clash with the Horse; career momentum may slow or feel like 'pushing uphill.' Avoid impulsive decisions and high-risk projects. Stay patient and strategic.", rating: "★★★☆☆" },
    wealth: { prediction: "Guard Savings", details: "Unexpected expenses may appear — guard savings and watch for financial risk. Not the year for major investments or risky ventures. Budget carefully and prepare for fluctuations.", rating: "★★★☆☆" },
    love: { prediction: "Emotional Balance", details: "Social opportunities exist but emotional balance is key; avoid miscommunication or emotional reaction. Focus on quality connections over quantity. Best months: April, August, September.", rating: "★★★☆☆" },
  },
  ox: {
    health: { prediction: "Balance Work & Rest", details: "2026 requires health caution for Ox. Your endurance is tested - balance work with rest and maintain regular checkups. Don't push yourself too hard. Stomach and digestive health need attention." },
    career: { prediction: "Steady Effort Wins", details: "Steady effort yields rewards in 2026. Avoid impulsive decisions or risky ventures. Stay organized and diplomatic with colleagues. Your reliability is your greatest asset this year." },
    wealth: { prediction: "Build Long-Term Security", details: "Avoid speculation and focus on building savings for long-term security. 2026 isn't the year for risky investments. Your practical approach to money serves you well." },
    love: { prediction: "Romance Highly Favored", details: "The Horse is your special romance animal! Singles should actively socialize, especially from August onwards. Best months: May, June, September, December. Accept love, not just give it." },
  },
  tiger: {
    health: { prediction: "Strong Energy", details: "The Horse is an ally of the Tiger, bringing harmony and good health energy in 2026. Your vitality is high. Stay active and maintain your natural enthusiasm for physical activities." },
    career: { prediction: "Travel & Opportunity", details: "Career and travel opportunities arise in 2026! Your initiative drives progress. Stay adaptable to new environments. Be proactive and harness the Horse's forward momentum for career gains." },
    wealth: { prediction: "Stable Prospects", details: "Generally stable financial prospects in 2026. The supportive Horse energy benefits Tigers. Stay diplomatic to avoid conflicts that could affect your finances. Good time for steady investments." },
    love: { prediction: "Exciting Developments", details: "Opportunities for exciting romantic developments in 2026. Clear communication and emotional balance are key. Be open to new connections. Avoid conflicts with difficult individuals." },
  },
  rabbit: {
    health: { prediction: "Generally Good", details: "Positive health outlook for Rabbits in 2026. Stars like 'Tian De' offer support and protection. Maintain your gentle self-care routines. Emotional wellbeing is especially favored this year." },
    career: { prediction: "Partnerships Flourish", details: "Nurture partnerships in 2026. Avoid workplace gossip and politics. Opportunities for growth come through collaboration. Stay humble and communicate openly. Your diplomatic skills are valued." },
    wealth: { prediction: "Careful Management", details: "Finances require careful management in 2026. Save consciously and protect against minor losses. Your cautious nature serves you well. Focus on protecting what you have." },
    love: { prediction: "Love Life Brightens", details: "Love life brightens for Rabbit singles in 2026! The supportive energy brings romantic opportunities. Couples should deepen trust through quality time and thoughtful gestures." },
  },
  dragon: {
    health: { prediction: "High Energy, Watch Burnout", details: "The Horse's momentum resonates with Dragon's strength in 2026. High energy but watch for burnout. Your vitality is excellent but pace yourself. Balance activity with adequate rest." },
    career: { prediction: "Moments of Glory", details: "Year of impressive successes! Moments of glory are possible in 2026. Leadership opportunities and recognition await. Avoid impulsivity in important decisions. Your charisma opens major doors." },
    wealth: { prediction: "Fluctuating But Positive", details: "Finances fluctuate but remain generally positive in 2026. Bold moves can pay off but stay grounded. The Horse year supports Dragon's ambitious financial goals. Share fortune generously." },
    love: { prediction: "Highs & Lows", details: "Love brings highs and lows in 2026. Singles meet potential partners through new groups. Best love months: August, September, December. Committed relationships may become more serious." },
  },
  snake: {
    health: { prediction: "Avoid Burnout", details: "Spirit Essence is low in 2026 - prioritize rest and emotional health. The fast Horse energy can drain Snakes. Focus on staying grounded. Avoid overwork and maintain balance." },
    career: { prediction: "Trust Your Instincts", details: "Not everything goes as planned in 2026. Trust your instincts but don't rush decisions. Stay calm and double-check facts. Teamwork may be required. Be flexible and adapt." },
    wealth: { prediction: "Exercise Caution", details: "Financial caution helps avoid trouble in 2026. Don't splurge on luxuries. The Horse's fast energy can lead to impulsive spending. Focus on careful, strategic financial decisions." },
    love: { prediction: "Communication Brings Clarity", details: "Focus on communication for relationship clarity in 2026. Stay emotionally grounded. The year's energy requires patience in love. Build connections through meaningful conversations." },
  },
  horse: {
    health: { prediction: "Extra Caution Needed", details: "This is your Ben Ming Nian (zodiac year) - extra health caution needed! Prone to accidents, burns, or misfortunes. Wear red gifted by loved ones for protection. Nervous and digestive systems vulnerable." },
    career: { prediction: "Leadership Opportunities", details: "Strong career growth and leadership opportunities in your zodiac year! But avoid impulsiveness and risky ventures. Focus on stability and reliable partnerships. Work hard - results come later." },
    wealth: { prediction: "Stability Over Luxury", details: "Financial stability highlighted but avoid overspending on luxuries. Steady income with potential bonuses. Success luck is low - you'll work hard without immediate results. Patience pays off." },
    love: { prediction: "Exciting But Balance Needed", details: "Exciting romantic developments but balance is needed. Your zodiac year favors family milestones. Wear red for luck. Pace yourself in relationships and make measured decisions." },
  },
  goat: {
    health: { prediction: "Positive Overall", details: "The Horse brings supportive energy for Goat health in 2026. Generally positive outlook with natural vitality. Stay grounded and embrace the year's opportunities for wellness activities." },
    career: { prediction: "Advancement Opportunities", details: "Opportunities for career advancement and collaboration arise in 2026. The Horse's supportive energy benefits Goats. Embrace teamwork and nurture professional relationships." },
    wealth: { prediction: "Stable With Care", details: "Generally stable finances with careful management in 2026. The Horse year supports Goat prosperity. Stay grounded and avoid unnecessary risks. Protect your comfort and security." },
    love: { prediction: "Deepening Connections", details: "Potential for deepening relationships in 2026. The supportive Horse energy nurtures Goat romance. Singles may find meaningful connections. Couples strengthen their bonds." },
  },
  monkey: {
    health: { prediction: "Rest & Recharge", details: "Spirit Essence is low in 2026 - prioritize rest and avoid burnout. The Horse's fast pace can exhaust Monkeys. Focus on quality sleep and stress reduction. Pace yourself carefully." },
    career: { prediction: "Achieve the Impossible", details: "Can achieve previously impossible things in 2026! Your sharp intelligence and strategic mindset transform challenges into lasting successes. Use wit and adaptability to seize opportunities." },
    wealth: { prediction: "Adaptability Pays", details: "Your adaptability leads to financial opportunities in 2026. The Horse year rewards clever thinking. Turn the year's effervescent energy into concrete financial accomplishments." },
    love: { prediction: "Good Connection Potential", details: "Good connection potential in 2026. Your wit attracts interesting partners. Best compatibility with Dragons and Rats this year. Keep relationships playful and engaging." },
  },
  rooster: {
    health: { prediction: "Excellent Energy", details: "One of the most auspicious signs in 2026! Good health energy and vitality. The Double Star of Powerful Mentors blesses you. Embrace the surge of energy the Horse year brings." },
    career: { prediction: "Take Control & Achieve", details: "Surge of energy and initiative! Your natural organizational skills are highly valued in 2026. Can take control and achieve goals with precision. Leadership and recognition are likely." },
    wealth: { prediction: "Strong Prospects", details: "Strong prospects for wealth and success in 2026. Hidden stars bring prosperity, clarity, and wisdom. Your methodical nature transforms the Horse's energy into concrete accomplishments." },
    love: { prediction: "Special Romance Year", details: "You're the special love animal for Rats and Dragons in 2026! Good compatibility with Ox and Snake. Enter the year prepared for meaningful romantic connections." },
  },
  dog: {
    health: { prediction: "Monitor Family Health", details: "Generally smooth health year but monitor family health in 2026. Be proactive with preventive care. The Horse brings supportive energy. Stay organized amid changes." },
    career: { prediction: "Hard Work Pays Off", details: "Promising partnerships and career advancement in 2026! Hard work from previous years pays off. Achievements come with ease. Travel opportunities may support growth." },
    wealth: { prediction: "Steady & Positive", details: "Steady and positive financial outlook in 2026. Your past dedication and loyalty are rewarded. The Horse year brings smooth progress across all financial aspects. Enjoy stability." },
    love: { prediction: "Relationships Strengthen", details: "Relationships strengthen in 2026. Communicate openly to avoid emotional distance. Deepen bonds through shared responsibility and mutual care. Maintain open communication with partners." },
  },
  pig: {
    health: { prediction: "Manage Through Routine", details: "Balanced, fulfilling health year when managed through diet and routine in 2026. Stay grounded and focused. Set boundaries to protect your energy from those who may drain you." },
    career: { prediction: "Helpful Support", details: "Helpful people support your work in 2026! Collaboration is fruitful and career advancements are likely. Embrace teamwork and stay responsible. Your sincerity wins trust." },
    wealth: { prediction: "Steady Effort Rewards", details: "Steady effort brings financial rewards in 2026. Prepare for unexpected expenses with insurance or savings. The Horse year supports Pig prosperity through collaboration and generosity." },
    love: { prediction: "Cherished Memories", details: "Relationships deepen through shared responsibility and mutual care in 2026. Create cherished memories with loved ones. A year for self-discovery - contemplate what you truly want." },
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
