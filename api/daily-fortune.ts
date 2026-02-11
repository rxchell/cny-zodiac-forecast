import type { VercelRequest, VercelResponse } from "@vercel/node";

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const animalId = (req.query.animal as string) || "rat";
  const today = new Date();
  const seed =
    today.getFullYear() * 10000 +
    (today.getMonth() + 1) * 100 +
    today.getDate();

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
      "Deep thinking reveals hidden truths.",
      "Your intuition about people proves correct.",
      "Patience and observation lead to advantage.",
      "A mysterious opportunity unfolds before you.",
      "Your analytical mind solves today's puzzle.",
      "Quiet confidence attracts the right attention.",
    ],
    horse: [
      "Unstoppable energy carries you forward today!",
      "Freedom and adventure call - answer boldly!",
      "Your enthusiasm inspires a team effort.",
      "A spontaneous decision leads to great results.",
      "Physical activity brings mental clarity today.",
      "Your independent spirit attracts admirers.",
      "The open road ahead promises exciting destinations.",
      "Trust your adventurous heart today.",
    ],
    goat: [
      "Your creative vision shines brilliantly today!",
      "Artistic pursuits bring unexpected recognition.",
      "A nurturing gesture creates lasting bonds.",
      "Peace and beauty surround you today.",
      "Your gentle approach wins where force would fail.",
      "Creative inspiration strikes at the perfect moment.",
      "Compassion opens doors that ambition cannot.",
      "Trust your aesthetic instincts today.",
    ],
    monkey: [
      "Clever thinking turns challenges into advantages!",
      "Your wit and humor brighten everyone's day.",
      "A playful approach solves a serious problem.",
      "Innovation comes naturally to you today.",
      "Your versatility impresses decision-makers.",
      "A fun social gathering brings valuable connections.",
      "Quick adaptation to change brings rewards.",
      "Your clever mind sees opportunities others miss.",
    ],
    rooster: [
      "Your sharp eye for detail catches something important!",
      "Punctuality and precision earn you praise today.",
      "Speaking up confidently brings positive results.",
      "Your organizational skills save the day.",
      "A bold presentation wins hearts and minds.",
      "Attention to quality sets you apart from others.",
      "Your honest feedback is deeply appreciated.",
      "Early morning energy propels you to success.",
    ],
    dog: [
      "Loyalty and trust strengthen important bonds today.",
      "Your protective instincts guide you wisely.",
      "A faithful friend brings wonderful news.",
      "Your honesty and integrity open new doors.",
      "Standing up for what's right earns deep respect.",
      "A reliable approach wins long-term trust.",
      "Your genuine concern for others is rewarded.",
      "Faithful companionship brings great comfort today.",
    ],
    pig: [
      "Generosity and warmth attract wonderful people!",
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

  const luckyItems =
    animalItems[animalId] || ["Red Envelope", "Gold Coin", "Jade Pendant"];

  const luckyTimes = [
    "8:08 AM",
    "11:11 AM",
    "2:28 PM",
    "3:33 PM",
    "6:08 PM",
    "8:18 PM",
  ];

  const animalHash = animalId
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);

  return res.json({
    message: fortunes[(seed + animalHash) % fortunes.length],
    luckyItem: luckyItems[((seed * 7 + animalHash) % luckyItems.length)],
    luckyTime: luckyTimes[((seed * 13 + animalHash) % luckyTimes.length)],
  });
}
