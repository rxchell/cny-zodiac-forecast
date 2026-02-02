# 2026 Year of the Fire Horse - CNY Zodiac Forecast

A mobile-first, interactive Chinese New Year zodiac forecast website celebrating the Year of the Fire Horse (2026). Experience personalized fortune readings with stunning animated backgrounds, playful interactions, and traditional CNY aesthetics.

## Live Demo

**[https://zodiac-forecast.replit.app/](https://zodiac-forecast.replit.app/)**

## Features

### Core Features

- **12 Chinese Zodiac Forecasts** - Unique 2026 Fire Horse year predictions for each zodiac animal covering luck, love, career, wealth, health, and more
- **Animated City Backgrounds** - Each zodiac animal has its own themed animated scene:
  - Rat: Lantern Alley with swaying lanterns
  - Ox: Spring Fields with golden waves
  - Tiger: Firecracker Night with sparking fireworks
  - Rabbit: Moon Festival Garden with falling petals
  - Dragon: Heavenly Ascent with drifting clouds
  - Snake: Jade Temple with shimmering talismans
  - Horse: Red Banner Wind with flowing banners
  - Goat: Mountain Blessings with ink-wash mountains
  - Monkey: Festival Rooftops with twinkling lights
  - Rooster: Golden Dawn with sunrise animation
  - Dog: Courtyard Watch with swaying tassels
  - Pig: Fortune Courtyard with floating coins

### Interactive Elements

- **Intro Screen** - Animated welcome screen with coin spray effect
- **Zodiac Selector** - Horizontal scrollable picker with cute animal icons in traditional CNY outfits
- **Floating Forecast Icons** - Tap to reveal detailed predictions for each life category
- **Daily Fortune** - Treasure chest that reveals your daily fortune message
- **Dice Roll Game** - Roll for lucky numbers
- **Color Wheel** - Spin to discover your lucky color
- **Vote Section** - Cast your vote with confetti celebration
- **Share Button** - Share your fortune via native share, WhatsApp, email, or copy link
- **Music Toggle** - Background CNY music control

### Easter Eggs

- Tap the intro screen 5 times for a secret message
- Hidden interactions throughout the app

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Component library
- **Framer Motion** - Animations and transitions
- **Wouter** - Lightweight routing
- **TanStack Query** - Server state management

### Backend
- **Express 5** - Node.js server framework
- **TypeScript** - Type safety
- **Drizzle ORM** - Database toolkit (optional PostgreSQL support)

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AnimatedBackground.tsx  # Themed city backgrounds
│   │   │   ├── FloatingIcons.tsx       # Forecast icons and popups
│   │   │   ├── IntroScreen.tsx         # Welcome animation
│   │   │   ├── MusicToggle.tsx         # Audio controls
│   │   │   ├── ShareButton.tsx         # Social sharing
│   │   │   ├── VoteSection.tsx         # Voting feature
│   │   │   └── ZodiacSelector.tsx      # Animal picker
│   │   ├── pages/
│   │   │   └── Home.tsx                # Main page
│   │   └── lib/
│   │       └── queryClient.ts          # API configuration
├── server/
│   ├── index.ts                        # Express server
│   ├── routes.ts                       # API endpoints
│   └── storage.ts                      # Data layer
├── shared/
│   └── schema.ts                       # Types and zodiac data
└── public/
    └── audio/                          # Background music
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd zodiac-forecast
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:5000](http://localhost:5000) in your browser

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `SESSION_SECRET` | Session encryption key | Yes |
| `DATABASE_URL` | PostgreSQL connection string | No (uses in-memory storage) |

## Deployment

### On Replit
The app is configured for one-click deployment on Replit. Click the "Publish" button to deploy.

### Other Platforms
1. Build the production bundle:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

The app runs on port 5000 by default. Set the `PORT` environment variable to change this.

## Design Philosophy

- **Mobile-First** - Optimized for touch interactions and small screens
- **Traditional CNY Theme** - Red and gold color palette throughout
- **Accessible Animations** - Respects `prefers-reduced-motion` settings
- **Performance** - Lightweight animations, lazy loading, minimal bundle size

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/fortune` | GET | Get daily fortune based on date seed |
| `/api/votes` | GET | Get current vote counts |
| `/api/votes` | POST | Submit a vote |

## Credits

- Zodiac animal designs inspired by traditional Chinese paper-cut art
- Fortune predictions based on Chinese astrology principles for the Fire Horse year
- Sound effects and music from royalty-free sources

## License

MIT License - Feel free to use this project for personal or commercial purposes.

---

**Gong Xi Fa Cai! May the Year of the Fire Horse bring you prosperity and good fortune!**
