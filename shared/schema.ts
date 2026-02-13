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
  { id: "rat", name: "Rat", years: [1936, 1948, 1960, 1972, 1984, 1996, 2008, 2020], element: "Water", luckyColors: ["Blue", "Silver", "Gold"], luckyNumbers: "4 & 9" },
  { id: "ox", name: "Ox", years: [1937, 1949, 1961, 1973, 1985, 1997, 2009, 2021], element: "Earth", luckyColors: ["Brown", "Olive"], luckyNumbers: "2 & 8" },
  { id: "tiger", name: "Tiger", years: [1938, 1950, 1962, 1974, 1986, 1998, 2010, 2022], element: "Wood", luckyColors: ["Red", "Blue"], luckyNumbers: "1, 3 & 7" },
  { id: "rabbit", name: "Rabbit", years: [1939, 1951, 1963, 1975, 1987, 1999, 2011, 2023], element: "Wood", luckyColors: ["Light Green", "Pastels"], luckyNumbers: "5, 6 & 9" },
  { id: "dragon", name: "Dragon", years: [1940, 1952, 1964, 1976, 1988, 2000, 2012, 2024], element: "Earth", luckyColors: ["Gold", "Silver"], luckyNumbers: "1, 6 & 7" },
  { id: "snake", name: "Snake", years: [1941, 1953, 1965, 1977, 1989, 2001, 2013, 2025], element: "Fire", luckyColors: ["Green", "Black"], luckyNumbers: "3 & 8" },
  { id: "horse", name: "Horse", years: [1942, 1954, 1966, 1978, 1990, 2002, 2014, 2026], element: "Fire", luckyColors: ["Light Green", "Yellow"], luckyNumbers: "2, 3 & 7" },
  { id: "goat", name: "Goat", years: [1943, 1955, 1967, 1979, 1991, 2003, 2015, 2027], element: "Earth", luckyColors: ["Yellow", "Brown"], luckyNumbers: "5, 6 & 8" },
  { id: "monkey", name: "Monkey", years: [1944, 1956, 1968, 1980, 1992, 2004, 2016, 2028], element: "Metal", luckyColors: ["Silver", "White"], luckyNumbers: "4, 7 & 9" },
  { id: "rooster", name: "Rooster", years: [1945, 1957, 1969, 1981, 1993, 2005, 2017, 2029], element: "Metal", luckyColors: ["Gold", "White"], luckyNumbers: "5, 7 & 8" },
  { id: "dog", name: "Dog", years: [1946, 1958, 1970, 1982, 1994, 2006, 2018, 2030], element: "Earth", luckyColors: ["Blue", "Black"], luckyNumbers: "3, 4 & 9" },
  { id: "pig", name: "Pig", years: [1947, 1959, 1971, 1983, 1995, 2007, 2019, 2031], element: "Water", luckyColors: ["Gold", "Red"], luckyNumbers: "2, 5 & 8" },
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
    health: { prediction: "Stable Energy", details: "Generally stable but Oxen should pay attention to stress and back tension from work pressure. Take breaks, stretch regularly, and prioritize rest to maintain your natural endurance.", rating: "★★★★☆" },
    career: { prediction: "Diligence Pays Off", details: "Diligence pays off — consistent effort rather than bold moves leads to steady progress. Your reliability and hard work are recognized. Focus on what you do best.", rating: "★★★★☆" },
    wealth: { prediction: "Moderate & Stable", details: "Moderate and stable gains; low volatility financial planning is advised. Avoid risky investments and focus on building long-term security through steady savings.", rating: "★★★★☆" },
    love: { prediction: "Solid Relationships", details: "Solid relationships, steady emotional development with patience and communication. Take time to nurture bonds. Singles may find lasting connections through shared interests.", rating: "★★★★☆" },
  },
  tiger: {
    health: { prediction: "Energetic Year", details: "Energetic year with strong physical resilience but temper and rest balance are important. Channel your natural vitality wisely and avoid overexertion.", rating: "★★★★☆" },
    career: { prediction: "Excellent Prospects", details: "Excellent — Tigers align well with Fire Horse energy; visibility, leadership, and advancement are likely when balanced with reflection. A standout year for career growth.", rating: "★★★★★" },
    wealth: { prediction: "Good Prospects", details: "Good prospects, especially with thoughtful investments and solid planning. The Horse year supports Tiger's ambitious financial goals.", rating: "★★★★☆" },
    love: { prediction: "High Potential", details: "Romantic potential is high; singles especially may find meaningful connections. Be open to new relationships while maintaining emotional balance.", rating: "★★★★☆" },
  },
  rabbit: {
    health: { prediction: "Excellent Balance", details: "Excellent overall; regular routines and mindful activity keep energy balanced. Your natural grace supports physical and emotional wellbeing.", rating: "★★★★★" },
    career: { prediction: "Steady Advance", details: "Steady advance with recognition and support from mentors. Your diplomatic skills are valued. Focus on collaborative projects.", rating: "★★★★☆" },
    wealth: { prediction: "Income Growth", details: "Income growth and improved financial skills — rational investing and caution around risks bring success. A strong year for building wealth.", rating: "★★★★★" },
    love: { prediction: "Flourishing Bonds", details: "Relationships flourish with communication and calm demeanor; singles have opportunity but should act thoughtfully. Nurture existing connections.", rating: "★★★★☆" },
  },
  dragon: {
    health: { prediction: "Watch Fatigue", details: "Good but busy schedules can lead to fatigue — moderate exercise and rest are key. Balance your ambitious nature with adequate self-care.", rating: "★★★☆☆" },
    career: { prediction: "Strong Potential", details: "Strong potential for achievement and visibility, especially later in the year with focus and humility. Leadership opportunities await.", rating: "★★★★☆" },
    wealth: { prediction: "Steady Growth", details: "Steady accumulation; careful financial planning and risk assessment support wealth growth. Avoid impulsive investments.", rating: "★★★★☆" },
    love: { prediction: "Balance Needed", details: "Romantic opportunities exist but require communication and balance with work life. Make time for meaningful connections.", rating: "★★★☆☆" },
  },
  snake: {
    health: { prediction: "Needs Balance", details: "Needs balance — stress management and calm routines improve wellbeing. Prioritize rest and emotional health this year.", rating: "★★★☆☆" },
    career: { prediction: "Strategic Growth", details: "Opportunities emerge through strategy, networking, and diligence. Trust your instincts while staying flexible and adaptable.", rating: "★★★★☆" },
    wealth: { prediction: "Gradual Growth", details: "Stable, with potential gradual growth; avoid speculative bets. Focus on careful, strategic financial decisions.", rating: "★★★☆☆" },
    love: { prediction: "Charm Helps", details: "Social charm helps in relationships but balance communication to avoid misunderstandings. Build connections through meaningful conversations.", rating: "★★★☆☆" },
  },
  horse: {
    health: { prediction: "High Tempo", details: "High tempo year; risk of burnout is real — consistent sleep, moderation, and pacing matter. This is your Ben Ming Nian - wear red for protection.", rating: "★★★☆☆" },
    career: { prediction: "Big Opportunities", details: "Energetic but volatile — big opportunities exist but require discipline and caution. Focus on stability over risky ventures.", rating: "★★★★☆" },
    wealth: { prediction: "Manage Risk", details: "Active year for finances; save and manage risk carefully rather than speculating. Patience pays off in the long run.", rating: "★★★☆☆" },
    love: { prediction: "Dynamic Life", details: "Dynamic social life but manage expectations and emotional energy wisely. Pace yourself in relationships and make measured decisions.", rating: "★★★☆☆" },
  },
  goat: {
    health: { prediction: "Balanced Year", details: "Balanced and supportive year for wellbeing with regular self-care. The Horse brings harmonious energy for Goat health.", rating: "★★★★☆" },
    career: { prediction: "Smooth Progress", details: "Harmonious collaborations and smooth progress — good for teamwork. Embrace partnerships and nurture professional relationships.", rating: "★★★★☆" },
    wealth: { prediction: "Good Prospects", details: "Good prospects; harmonious energy supports growth and stability. Stay grounded and avoid unnecessary risks.", rating: "★★★★☆" },
    love: { prediction: "Strong Bonds", details: "Strong romantic and family prospects; great for deepening bonds or starting family milestones. Couples strengthen their connections.", rating: "★★★★☆" },
  },
  monkey: {
    health: { prediction: "Stay Attentive", details: "Moderately strong; be attentive to energy dips and stress spikes. Prioritize rest and avoid burnout.", rating: "★★★☆☆" },
    career: { prediction: "Creative Potential", details: "Side income and creative projects have potential; networking beneficial. Your sharp intelligence transforms challenges into successes.", rating: "★★★★☆" },
    wealth: { prediction: "Multiple Streams", details: "Stable with potential growth from multiple income streams. Your adaptability leads to financial opportunities.", rating: "★★★★☆" },
    love: { prediction: "Dynamic Connections", details: "Dynamic social life and connection opportunities but evaluate intentions carefully. Keep relationships playful and engaging.", rating: "★★★☆☆" },
  },
  rooster: {
    health: { prediction: "Generally Positive", details: "Generally positive; maintain respiratory and allergy management. Good health energy and vitality this year.", rating: "★★★★☆" },
    career: { prediction: "Resilience Pays", details: "Turnarounds possible after setbacks — resilience pays. Your natural organizational skills are highly valued.", rating: "★★★★☆" },
    wealth: { prediction: "Upward Trajectory", details: "Good upward trajectory; wealth growth with discipline. Your methodical nature brings concrete accomplishments.", rating: "★★★★☆" },
    love: { prediction: "Strong Energy", details: "Strong romantic energy — great year for love if balanced with goals. Enter the year prepared for meaningful connections.", rating: "★★★★☆" },
  },
  dog: {
    health: { prediction: "Smooth Overall", details: "Smooth overall but occasional low energy — ensure rest and wellness routines. Be proactive with preventive care.", rating: "★★★☆☆" },
    career: { prediction: "Recognition Likely", details: "Positive year with likely recognition and teamwork success. Hard work from previous years pays off.", rating: "★★★★☆" },
    wealth: { prediction: "Strong & Stable", details: "Strong and stable with social ventures and community support. Your dedication and loyalty are rewarded.", rating: "★★★★☆" },
    love: { prediction: "Favorable Year", details: "Favorable for deepening relationships or meaningful new connections. Communicate openly to strengthen bonds.", rating: "★★★★☆" },
  },
  pig: {
    health: { prediction: "Solid Stability", details: "Solid stability; take care of sleep, avoid overthinking. Set boundaries to protect your energy.", rating: "★★★☆☆" },
    career: { prediction: "Support & Growth", details: "Behind-the-scenes support yields growth and recognition. Collaboration is fruitful and advancements are likely.", rating: "★★★★☆" },
    wealth: { prediction: "Hidden Gains", details: "Hidden income and side opportunities can accumulate into meaningful gains. Steady effort brings rewards.", rating: "★★★★☆" },
    love: { prediction: "Attractive Year", details: "Attractive year for romance and deepening emotional connections. Create cherished memories with loved ones.", rating: "★★★★☆" },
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

// Animal-specific daily fortunes for 2026 Fire Horse year
export const animalDailyFortunes: Record<string, string[]> = {
  rat: [
    "Quick thinking brings unexpected rewards today!",
    "A business opportunity appears - act swiftly but wisely.",
    "Your resourcefulness impresses someone important.",
    "Network connections lead to exciting possibilities.",
    "Balance caution with action for best results today.",
    "An old contact resurfaces with promising news.",
    "Your adaptability helps you navigate today's surprises.",
    "Financial intuition is strong - trust your instincts.",
  ],
  ox: [
    "Steady progress today leads to lasting success.",
    "Your patience is rewarded with a breakthrough.",
    "A methodical approach solves a complex problem.",
    "Hard work behind the scenes gets noticed today.",
    "Stay grounded - your stability inspires others.",
    "A reliable friend offers valuable support.",
    "Trust the process - rewards are coming soon.",
    "Your determination moves mountains today.",
  ],
  tiger: [
    "Bold energy favors courageous action today!",
    "Leadership opportunities arise - step forward confidently.",
    "Your natural charisma opens important doors.",
    "Take the leap - fortune favors the brave Tiger.",
    "Creative solutions come easily to you today.",
    "An exciting adventure awaits around the corner.",
    "Your confidence inspires those around you.",
    "Trust your powerful instincts today.",
  ],
  rabbit: [
    "Gentle diplomacy wins hearts today.",
    "A peaceful moment brings valuable insight.",
    "Your artistic sensibilities lead to recognition.",
    "Harmony in relationships brings unexpected joy.",
    "A quiet observation reveals a golden opportunity.",
    "Your grace under pressure impresses others.",
    "Trust your refined intuition today.",
    "Kindness you've shown returns to bless you.",
  ],
  dragon: [
    "Your natural magnetism attracts great fortune!",
    "A grand vision begins to take shape today.",
    "Others look to you for wisdom and guidance.",
    "Ambitious plans receive unexpected support.",
    "Your confidence opens doors to success.",
    "A powerful ally appears when you need them.",
    "Today's bold moves create tomorrow's victories.",
    "Your legendary luck shines especially bright.",
  ],
  snake: [
    "Your wisdom guides you through complexity today.",
    "A clever strategy pays off handsomely.",
    "Intuition reveals hidden opportunities.",
    "Your mysterious charm captivates someone special.",
    "Patience and timing bring perfect results.",
    "A secret advantage becomes clear today.",
    "Trust your deep perception - it's right on target.",
    "Subtle influence achieves your goals elegantly.",
  ],
  horse: [
    "This is YOUR year - embrace the Fire Horse energy!",
    "Freedom and adventure call your name today.",
    "Your enthusiasm opens exciting new pathways.",
    "Quick decisions lead to wonderful outcomes.",
    "Travel or movement brings good fortune.",
    "Your passionate spirit attracts abundance.",
    "Bold action in the Fire Horse year pays off!",
    "Let your independent spirit soar today.",
  ],
  goat: [
    "Creative inspiration flows abundantly today.",
    "A nurturing gesture strengthens important bonds.",
    "Beauty you create brings joy to many.",
    "Collaborative efforts yield beautiful results.",
    "Your gentle nature attracts supportive allies.",
    "Artistic endeavors receive recognition today.",
    "Trust your aesthetic instincts completely.",
    "Compassion you show multiplies and returns.",
  ],
  monkey: [
    "Cleverness and wit bring delightful surprises!",
    "Your quick mind spots opportunities others miss.",
    "Playful energy attracts good luck today.",
    "Innovation and creativity solve any challenge.",
    "A fun approach leads to serious success.",
    "Your adaptability turns problems into possibilities.",
    "Curiosity leads to a valuable discovery.",
    "Laughter and lightness attract abundance.",
  ],
  rooster: [
    "Your attention to detail reveals hidden treasure.",
    "Confidence and style make a powerful impression.",
    "Early rising brings exceptional rewards today.",
    "Your honesty and directness earn deep respect.",
    "Organization and planning create smooth success.",
    "A bold statement captures the right attention.",
    "Your perfectionism pays off beautifully today.",
    "Punctuality opens doors to opportunity.",
  ],
  dog: [
    "Loyalty is rewarded with unexpected blessings.",
    "Your protective instincts guide you correctly.",
    "A trusted friend brings wonderful news today.",
    "Integrity wins you lasting respect and rewards.",
    "Your faithful heart attracts genuine connections.",
    "Justice and fairness prevail in your favor.",
    "Trust your honest instincts - they serve you well.",
    "Devotion to your goals brings breakthrough.",
  ],
  pig: [
    "Generosity you've shown returns multiplied!",
    "Comfort and abundance flow your way today.",
    "Your optimistic outlook attracts good fortune.",
    "A celebration brings joyful connections.",
    "Material luck shines on you today.",
    "Your genuine warmth opens hearts and doors.",
    "Indulge wisely - you deserve today's pleasures.",
    "Prosperity energy surrounds you beautifully.",
  ],
};

// Fallback generic fortunes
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
