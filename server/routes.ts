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
      const today = new Date();
      const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
      
      const fortunes = [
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
      
      const luckyItems = [
        "Red Envelope", "Gold Coin", "Jade Pendant", 
        "Bamboo Plant", "Koi Fish Charm", "Lucky Cat",
        "Dragon Figurine", "Red Lantern", "Fortune Cookie"
      ];
      
      const luckyTimes = [
        "8:08 AM", "11:11 AM", "2:28 PM", 
        "3:33 PM", "6:08 PM", "8:18 PM"
      ];

      res.json({
        message: fortunes[seed % fortunes.length],
        luckyItem: luckyItems[(seed * 7) % luckyItems.length],
        luckyTime: luckyTimes[(seed * 13) % luckyTimes.length],
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to get daily fortune" });
    }
  });

  return httpServer;
}
