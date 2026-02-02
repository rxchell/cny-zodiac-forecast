# 2026 Year of the Fire Horse - CNY Zodiac Forecast

A mobile-first, interactive Chinese New Year zodiac forecast website celebrating the Year of the Fire Horse (2026). Experience personalized fortune readings with stunning animated backgrounds, playful interactions, and traditional CNY aesthetics.

## Live Demo

**[https://zodiac-forecast.replit.app/](https://zodiac-forecast.replit.app/)**

## Features

### Core Features

- **12 Chinese Zodiac Forecasts** - Unique 2026 Fire Horse year predictions for each zodiac animal
- **Detailed Aspect Ratings** - Star ratings (1-5) for Health, Career, Love, and Wealth
- **Lucky Colors & Numbers** - Personalized lucky attributes for each animal
- **Ratings Summary Popup** - Quick-view star button on each animal shows all ratings at a glance

### Zodiac Animals & Their 2026 Outlook

| Animal | Lucky Colours | Lucky Numbers | Best Aspects |
|--------|---------------|---------------|--------------|
| Rat | Blue, Black | 4 & 9 | Clash year - balance needed |
| Ox | Brown, Olive | 2 & 8 | Steady progress all around |
| Tiger | Red, Blue | 1, 3 & 7 | Career excellence (5 stars) |
| Rabbit | Light Green, Pastels | 5, 6 & 9 | Health & Wealth (5 stars) |
| Dragon | Gold, Silver | 1, 6 & 7 | Career & Wealth strong |
| Snake | Green, Black | 3 & 8 | Strategic career growth |
| Horse | Light Green, Yellow | 2, 3 & 7 | Ben Ming Nian - wear red! |
| Goat | Yellow, Brown | 5, 6 & 8 | Harmonious year overall |
| Monkey | Silver, White | 4, 7 & 9 | Creative career potential |
| Rooster | Gold, White | 5, 7 & 8 | Strong all-around year |
| Dog | Blue, Black | 3, 4 & 9 | Recognition & relationships |
| Pig | Gold, Red | 2, 5 & 8 | Hidden income opportunities |

### Animated City Backgrounds

Each zodiac animal has its own themed animated scene:

- **Rat** - Lantern Alley with swaying red lanterns and scurrying rat
- **Ox** - Spring Fields with golden rice waves
- **Tiger** - Firecracker Night with sparking fireworks
- **Rabbit** - Moon Festival Garden with falling petals and glowing moon
- **Dragon** - Heavenly Ascent with drifting clouds
- **Snake** - Jade Temple with shimmering talismans
- **Horse** - Red Banner Wind with flowing banners
- **Goat** - Mountain Blessings with ink-wash mountains
- **Monkey** - Festival Rooftops with twinkling lights
- **Rooster** - Golden Dawn with sunrise animation
- **Dog** - Courtyard Watch with swaying red tassels
- **Pig** - Fortune Courtyard with floating gold coins

### Interactive Elements

- **Intro Screen** - Animated welcome screen with coin spray effect and Easter egg (tap 5 times)
- **Zodiac Selector** - Horizontal scrollable picker with cute animal icons
- **Star Rating Buttons** - Quick summary popup for each animal's 2026 outlook
- **Floating Forecast Icons** - Tap to reveal detailed predictions for each life category
- **Daily Fortune** - Treasure chest reveals your daily fortune message
- **Dice Roll Game** - Roll for lucky numbers
- **Color Wheel** - Spin to discover your lucky color
- **Vote Section** - Cast your vote with confetti celebration
- **Share Button** - Share via native share, WhatsApp, email, or copy link (CNY themed)
- **Music Toggle** - Background CNY music control

### Design Features

- **CNY Theme** - Red and gold color palette throughout
- **Mobile-First** - Optimized for touch interactions
- **2-Second Toasts** - Quick, unobtrusive notifications
- **Reduced Motion Support** - Respects user accessibility preferences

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
- **In-Memory Storage** - No database required (optional PostgreSQL support)

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AnimatedBackground.tsx  # Themed city backgrounds per animal
│   │   │   ├── FloatingIcons.tsx       # Forecast icons and popups
│   │   │   ├── IntroScreen.tsx         # Welcome animation
│   │   │   ├── MusicToggle.tsx         # Audio controls
│   │   │   ├── ShareButton.tsx         # Social sharing (CNY themed)
│   │   │   ├── VoteSection.tsx         # Voting feature
│   │   │   └── ZodiacSelector.tsx      # Animal picker with ratings
│   │   ├── components/ui/
│   │   │   └── toaster.tsx             # CNY themed notifications
│   │   ├── pages/
│   │   │   └── Home.tsx                # Main page
│   │   └── lib/
│   │       └── queryClient.ts          # API configuration
├── server/
│   ├── index.ts                        # Express server
│   ├── routes.ts                       # API endpoints
│   └── storage.ts                      # In-memory data layer
├── shared/
│   └── schema.ts                       # Types, zodiac data & forecasts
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
| `DATABASE_URL` | PostgreSQL connection string | No (uses in-memory) |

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

The app runs on port 5000 by default.

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/fortune` | GET | Get daily fortune based on date seed |
| `/api/votes` | GET | Get current vote counts |
| `/api/votes` | POST | Submit a vote |

## Accessibility

- Full keyboard navigation support
- Screen reader compatible with ARIA labels
- Respects `prefers-reduced-motion` for animations
- High contrast text on all backgrounds

## Credits

- Zodiac predictions based on traditional Chinese astrology for Fire Horse year
- Animated backgrounds inspired by traditional CNY scenes
- Sound effects and music from royalty-free sources

## License

MIT License - Feel free to use this project for personal or commercial purposes.

---

**Gong Xi Fa Cai! May the Year of the Fire Horse bring you prosperity and good fortune!**
