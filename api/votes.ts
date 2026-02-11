import type { VercelRequest, VercelResponse } from "@vercel/node";

let votes = { yesVotes: 88, noVotes: 3 };

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === "GET") {
    return res.json(votes);
  }

  if (req.method === "POST") {
    const { vote } = req.body || {};
    if (vote !== "yes" && vote !== "no") {
      return res.status(400).json({ error: "Invalid vote" });
    }
    if (vote === "yes") {
      votes.yesVotes++;
    } else {
      votes.noVotes++;
    }
    return res.json(votes);
  }

  return res.status(405).json({ error: "Method not allowed" });
}
