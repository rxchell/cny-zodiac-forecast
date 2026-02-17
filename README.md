# 2026 Year of the Fire Horse - CNY Zodiac Forecast

A mobile-first, interactive Chinese New Year zodiac forecast website celebrating the Year of the Fire Horse (2026). Experience personalized fortune readings with stunning animated backgrounds, playful interactions, sound effects, and traditional CNY aesthetics.

## Live Demo

**[https://cny-zodiac-forecast.vercel.app/](https://cny-zodiac-forecast.vercel.app/)**

## Features

### Core Features

- **12 Chinese Zodiac Forecasts** - Unique 2026 Fire Horse year predictions for each zodiac animal
- **Default Zodiac: Horse** - The app opens to the Horse zodiac by default (Year of the Horse 2026)
- **Detailed Aspect Ratings** - Star ratings (1-5) for Health, Career, Love, and Wealth
- **Lucky Colors & Numbers** - Personalized lucky attributes for each animal
- **Ratings Summary Popup** - Quick-view star button on each animal shows all ratings, lucky colors/numbers, and prediction text at a glance

### Zodiac Animals & Their 2026 Outlook

| Animal | Lucky Colours | Lucky Numbers | Best Aspects |
|--------|---------------|---------------|--------------|
| Rat | Blue, Silver, Gold | 4 & 9 | Clash year - balance needed |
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

Each zodiac animal has its own themed animated scene powered by Framer Motion:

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

- **Intro Screen** - Animated welcome screen featuring two cute CNY horses with coin spray effect and Easter egg (tap 5 times for a secret message). Text reads "Tap the lucky horses 3 times!"
- **Zodiac Selector** - Horizontal scrollable picker with cute animal icons and star rating buttons
- **Floating Forecast Icons** - Tap CNY-themed icons (red packets, gold ingots, jade leaves, etc.) to reveal detailed predictions for each life category
- **Zodiac Animal Carriers** - Animated zodiac characters deliver each forecast icon
- **Daily Fortune** - Treasure chest reveals your daily fortune message with lucky item and lucky time
- **Dice Roll Game** - Roll 3D dice for lucky numbers 1-6; numbers 7-9 use a number roller
- **Color Wheel** - Spin to discover your lucky color
- **Vote Section** - Cast your "Yes" vote for a "HORSEH LIAO!" celebration with galloping CNY horse image, confetti, and victory music; "No" vote plays a funny retro lose sound
- **Share Button** - CNY-themed share dialog with native share, WhatsApp, email, and copy link options
- **Music Toggle** - Background CNY guzheng music auto-plays from the intro screen, user can mute/unmute via header toggle

### Audio System

- **Background Music** - CNY guzheng music starts very softly on the intro/landing page (volume 0.02), increases slightly on the main forecast page (volume 0.04), and uses a shared audio instance so music continues seamlessly between screens
- **Coin Sound Effects** - Coin spill sounds play on each intro screen horse tap (volume 0.65)
- **Victory Music** - Custom celebration music plays when voting "Yes", automatically mutes background music during playback and resumes it after the victory clip ends
- **Lose Sound** - Funny retro video game lose sound plays for 1.5 seconds on each "No" vote tap (volume 0.5)

### Design Features

- **CNY Theme** - Immersive red and gold color palette throughout
- **Mobile-First** - Optimized for touch interactions across all screen sizes (iPhone SE to desktop)
- **Responsive Layout** - Floating icons container: 400px on mobile, 450px on tablet+
- **2-Second Toasts** - Quick, unobtrusive notifications
- **Reduced Motion Support** - Respects `prefers-reduced-motion` accessibility setting
- **Rounded Cards** - Consistent `rounded-md` card styling
- **Image Preloading** - Horse image and audio files are preloaded to prevent lag during animations

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Radix-based component library
- **Framer Motion** - Animations, transitions, and gesture handling
- **Wouter** - Lightweight client-side routing
- **TanStack Query v5** - Server state management and caching
- **Lucide React** - Icon library
- **Web Audio API** - Coin sound effects and audio management

### Backend
- **Express 5** - Node.js server framework
- **TypeScript** - Full type safety
- **In-Memory Storage** - No database required for core functionality (optional PostgreSQL support via Drizzle ORM)
- **Zod** - Request body validation

### Deployment
- **Vercel** - Primary hosting via serverless API functions (`api/` directory) and `vercel.json` config
- **Replit** - Supported with one-click publish

## Project Structure

```
├── client/
│   ├── index.html                            # Entry HTML with meta tags & Google Fonts
│   ├── src/
│   │   ├── App.tsx                           # Root component with routing
│   │   ├── main.tsx                          # React entry point
│   │   ├── index.css                         # Global styles & Tailwind config
│   │   ├── components/
│   │   │   ├── AnimatedBackground.tsx        # 12 themed city backgrounds per animal
│   │   │   ├── DailyFortune.tsx              # Treasure chest daily fortune reveal
│   │   │   ├── FloatingIcons.tsx             # Forecast icons, popups, dice, color wheel
│   │   │   ├── IntroScreen.tsx               # Welcome animation with horses & coin spray
│   │   │   ├── MouseCityBackground.tsx       # Rat-specific background scene
│   │   │   ├── MusicToggle.tsx               # Audio controls & shared audio instance
│   │   │   ├── ShareButton.tsx               # CNY-themed social sharing dialog
│   │   │   ├── VoteSection.tsx               # Voting with horse celebration
│   │   │   ├── ZodiacAnimalCarrier.tsx       # Animated zodiac character carriers
│   │   │   ├── ZodiacCard.tsx                # Individual zodiac card component
│   │   │   ├── ZodiacIcons.tsx               # Custom SVG CNY icons
│   │   │   ├── ZodiacSelector.tsx            # Horizontal animal picker with ratings
│   │   │   └── ui/                           # shadcn/ui primitives
│   │   ├── hooks/
│   │   │   └── use-toast.ts                  # Toast notification hook
│   │   ├── lib/
│   │   │   ├── queryClient.ts                # TanStack Query configuration
│   │   │   └── utils.ts                      # Utility functions
│   │   └── pages/
│   │       ├── Home.tsx                      # Main page (defaults to Horse zodiac)
│   │       └── not-found.tsx                 # 404 page
├── server/
│   ├── index.ts                              # Express app setup and middleware
│   ├── routes.ts                             # API route definitions
│   ├── storage.ts                            # In-memory data layer
│   ├── vite.ts                               # Vite dev server integration
│   └── static.ts                             # Production static file serving
├── shared/
│   └── schema.ts                             # Types, zodiac data, forecasts & validation
├── api/                                      # Vercel serverless functions
│   ├── votes.ts                              # GET/POST /api/votes
│   └── daily-fortune.ts                      # GET /api/daily-fortune
├── attached_assets/                          # Images, audio, and design reference files
│   ├── cny_horses_1771296397288.png          # CNY horses for intro/landing page
│   ├── horse_cny_1770793678138.png           # CNY horse for vote celebration
│   ├── freesound_community-coins-spill-*.mp3 # Coin spill sound effect
│   ├── freesound_community-*lose*.mp3        # Funny lose sound for "No" vote
│   └── New_Recording_12_*.mp3                # Victory celebration music for "Yes" vote
├── vercel.json                               # Vercel deployment configuration
├── vite.config.ts                            # Vite build configuration with aliases
├── tailwind.config.ts                        # Tailwind CSS configuration
├── tsconfig.json                             # TypeScript configuration
├── drizzle.config.ts                         # Drizzle ORM configuration
└── package.json                              # Dependencies and scripts
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm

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

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/votes` | GET | Get current vote counts (`{ yesVotes, noVotes }`) |
| `/api/votes` | POST | Submit a vote (`{ vote: "yes" | "no" }`) |
| `/api/daily-fortune` | GET | Get daily fortune with optional `?animal=` query param |

### Daily Fortune Response

```json
{
  "message": "Quick thinking brings unexpected rewards today!",
  "luckyItem": "Gold Coin",
  "luckyTime": "8:08 AM"
}
```

## Deployment

### On Vercel (Primary)

1. Push your code to a GitHub repository
2. Import the project in [Vercel](https://vercel.com)
3. Select **"Other"** as the framework preset
4. Vercel will automatically detect the `vercel.json` config:
   - **Build Command**: `npx vite build --config vite.config.ts`
   - **Output Directory**: `dist/public`
   - Serverless API functions in `api/` directory are deployed automatically
5. Deploy

Note: Votes use in-memory storage and will reset on serverless cold starts. For persistent votes, connect a PostgreSQL database.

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

## Accessibility

- Full keyboard navigation support
- Screen reader compatible with ARIA labels and `data-testid` attributes
- Respects `prefers-reduced-motion` for all animations
- High contrast text on all backgrounds
- Touch-friendly targets sized for mobile

## Credits

- Zodiac predictions based on traditional Chinese astrology for Fire Horse year
- Animated backgrounds inspired by traditional CNY scenes
- Background music: Chinese New Year song (guzheng) from Internet Archive
- Coin sound effects from Freesound community
- Horse illustrations: CNY-themed horse artwork

## License

MIT License - Feel free to use this project for personal or commercial purposes.

---

**Gong Xi Fa Cai! May the Year of the Fire Horse bring you prosperity and good fortune!**
