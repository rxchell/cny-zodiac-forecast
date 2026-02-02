import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

const voteSchema = z.object({
  vote: z.enum(["yes", "no"]),
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/votes", async (req, res) => {
    try {
      const votes = await storage.getVotes();
      res.json(votes);
    } catch (error) {
      res.status(500).json({ error: "Failed to get votes" });
    }
  });

  app.post("/api/votes", async (req, res) => {
    try {
      const parsed = voteSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid vote" });
      }

      const votes = await storage.addVote(parsed.data.vote);
      res.json(votes);
    } catch (error) {
      res.status(500).json({ error: "Failed to add vote" });
    }
  });

  app.get("/api/daily-fortune", async (req, res) => {
    try {
      const animalId = (req.query.animal as string) || "rat";
      const today = new Date();
      const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
      
      // Animal-specific daily fortunes for 2026 Fire Horse year
      const animalFortunes: Record<string, string[]> = {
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
      
      const fortunes = animalFortunes[animalId] || animalFortunes.rat;
      
      // Animal-specific lucky items
      const animalItems: Record<string, string[]> = {
        rat: ["Gold Coin", "Blue Amulet", "Ink Brush"],
        ox: ["Bamboo Plant", "Brown Leather Belt", "Earth Stone"],
        tiger: ["Red Envelope", "Tiger Eye Gem", "Sword Charm"],
        rabbit: ["Jade Rabbit", "Moon Cake", "Pastel Ribbon"],
        dragon: ["Dragon Pearl", "Gold Ingot", "Imperial Seal"],
        snake: ["Emerald Ring", "Black Silk Scarf", "Wisdom Scroll"],
        horse: ["Lucky Horseshoe", "Yellow Ribbon", "Wind Chime"],
        goat: ["Wool Charm", "Art Brush", "Harmony Bell"],
        monkey: ["Golden Banana", "Silver Mirror", "Puzzle Box"],
        rooster: ["Golden Feather", "Sunrise Crystal", "White Rose"],
        dog: ["Blue Collar Charm", "Loyalty Medal", "Guardian Bell"],
        pig: ["Fortune Cookie", "Gold Piggy Bank", "Red Tassel"],
      };
      
      const luckyItems = animalItems[animalId] || ["Red Envelope", "Gold Coin", "Jade Pendant"];
      
      const luckyTimes = [
        "8:08 AM", "11:11 AM", "2:28 PM", 
        "3:33 PM", "6:08 PM", "8:18 PM"
      ];

      // Use seed combined with animal ID hash for variety
      const animalHash = animalId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      
      res.json({
        message: fortunes[(seed + animalHash) % fortunes.length],
        luckyItem: luckyItems[(seed * 7 + animalHash) % luckyItems.length],
        luckyTime: luckyTimes[(seed * 13 + animalHash) % luckyTimes.length],
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to get daily fortune" });
    }
  });

  return httpServer;
}
