# Developer Guide - 2026 CNY Zodiac Forecast

This guide covers the technical architecture, component patterns, and development workflows for the CNY Zodiac Forecast project.

## Table of Contents

1. [Tech Stack](#tech-stack)
2. [Architecture Overview](#architecture-overview)
3. [Data Model](#data-model)
4. [Component Architecture](#component-architecture)
5. [Audio System](#audio-system)
6. [Animation System](#animation-system)
7. [API Layer](#api-layer)
8. [Styling & Theming](#styling--theming)
9. [Development Workflow](#development-workflow)
10. [Local Development with VS Code](#local-development-with-vs-code)
11. [Testing](#testing)
12. [Deployment](#deployment)
13. [Adding New Features](#adding-new-features)

---

## Tech Stack

### Frontend

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18 | UI component library |
| TypeScript | 5.x | Type-safe JavaScript |
| Vite | 5.x | Build tool, dev server with HMR |
| Tailwind CSS | 3.x | Utility-first CSS framework |
| shadcn/ui | - | Radix-based accessible component library (Button, Card, Dialog, Toast, etc.) |
| Framer Motion | 11.x | Declarative animations, gestures, and transitions |
| Wouter | 3.x | Lightweight client-side routing (~1.5KB) |
| TanStack Query | v5 | Server state management, caching, and mutations |
| Lucide React | - | SVG icon library |
| Radix UI | - | Accessible UI primitives (used under shadcn/ui) |
| Web Audio API | Native | Coin sound effects and programmatic audio |

### Backend

| Technology | Version | Purpose |
|-----------|---------|---------|
| Node.js | 18+ | JavaScript runtime |
| Express | 5 | HTTP server framework |
| TypeScript | 5.x | Type-safe server code |
| Zod | 3.x | Request body validation |
| Drizzle ORM | - | TypeScript-first SQL ORM (optional, for PostgreSQL) |
| drizzle-zod | - | Generate Zod schemas from Drizzle table definitions |

### Build & Dev Tools

| Technology | Purpose |
|-----------|---------|
| Vite | Frontend bundling, HMR, dev server middleware |
| esbuild | Server bundling for production (CJS output) |
| tsx | TypeScript execution for dev server and build scripts |
| PostCSS + Autoprefixer | CSS processing for Tailwind |
| TypeScript Compiler (`tsc`) | Type checking via `npm run check` |

### Deployment Targets

| Platform | Method |
|----------|--------|
| Replit | One-click publish, Express serves both API and static files |
| Vercel | Vite static build + serverless API functions (`api/` directory) |
| Self-hosted | `npm run build` + `npm start` (Express on port 5000) |

### Key Dependencies Summary

```
Frontend:  react, framer-motion, @tanstack/react-query, wouter, tailwindcss, lucide-react
Backend:   express, zod, drizzle-orm (optional)
Build:     vite, esbuild, tsx, typescript
UI:        @radix-ui/* (via shadcn/ui), class-variance-authority, clsx, tailwind-merge
Audio:     Web Audio API (native), HTMLAudioElement (native)
Vercel:    @vercel/node (serverless function types)
```

---

## Architecture Overview

The project follows a client-server architecture with maximum logic pushed to the frontend:

```
┌─────────────────────────────────────────────┐
│                  Frontend                   │
│  React 18 + TypeScript + Vite + Tailwind    │
│                                             │
│  ┌─────────┐  ┌──────────┐  ┌───────────┐  │
│  │  Pages   │  │Components│  │  Hooks/   │  │
│  │ (Home)   │──│ (12+)    │──│  Queries  │  │
│  └─────────┘  └──────────┘  └───────────┘  │
│        │              │            │        │
│        └──────────────┼────────────┘        │
│                       │                     │
│              ┌────────────────┐             │
│              │ shared/schema  │             │
│              │ (types + data) │             │
│              └────────────────┘             │
└───────────────────────┬─────────────────────┘
                        │ HTTP (fetch)
┌───────────────────────┴─────────────────────┐
│                  Backend                     │
│         Express 5 + TypeScript              │
│                                             │
│  ┌──────────┐  ┌───────────┐  ┌──────────┐ │
│  │  routes   │──│  storage  │──│MemStorage│ │
│  │ (3 APIs)  │  │(interface)│  │(in-memory│ │
│  └──────────┘  └───────────┘  └──────────┘ │
└─────────────────────────────────────────────┘
```

### Key Design Decisions

- **Zodiac data lives in `shared/schema.ts`** - All 12 animals, their forecasts, lucky colors/numbers, and ratings are defined here so both frontend and backend can access the same types and data.
- **In-memory storage** - Votes and user data use `MemStorage` class. The `IStorage` interface makes it straightforward to swap in a PostgreSQL implementation.
- **Shared audio instance** - A singleton pattern (`getSharedAudio()`) ensures background music plays continuously across screen transitions without restarting.

---

## Data Model

### Core Types (`shared/schema.ts`)

```typescript
// Zodiac forecast for a single life aspect (e.g., Health, Career)
interface ZodiacForecast {
  id: string;        // e.g., "health", "career"
  title: string;     // Display name
  icon: string;      // Icon identifier
  color: string;     // Theme color for the card
  prediction: string; // Short prediction text
  details: string;   // Extended details
  rating?: string;   // Star rating as string, e.g., "4" out of 5
}

// Zodiac animal definition
interface ZodiacAnimal {
  id: string;        // e.g., "rat", "ox"
  name: string;      // Display name
  years: number[];   // Birth years
  element: string;   // Chinese element
  emoji: string;     // Character representation
}

// Daily fortune response
interface DailyFortune {
  message: string;
  luckyItem: string;
  luckyTime: string;
}
```

### Data Functions

- `zodiacAnimals` - Array of all 12 zodiac animals with metadata
- `getZodiacForecasts(animalId: string)` - Returns array of `ZodiacForecast` for a given animal. This is the single source of truth used by both the floating icon popups and the summary rating popup.

### Storage Interface

```typescript
interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getVotes(): Promise<VoteData>;
  addVote(type: "yes" | "no"): Promise<VoteData>;
}
```

---

## Component Architecture

### Page Flow

```
App.tsx
 └─ Home.tsx
     ├─ IntroScreen.tsx (shown first, dismissed on tap)
     │   └─ Coin spray animation + background music start
     └─ Main Content (shown after intro)
         ├─ Header (back button, share, music toggle)
         ├─ ZodiacSelector.tsx (horizontal scrollable picker)
         │   └─ Star rating popup per animal
         ├─ FloatingIcons.tsx (main forecast area)
         │   ├─ ZodiacAnimalCarrier.tsx (animated characters)
         │   ├─ Forecast icon popups (health, career, love, wealth, etc.)
         │   ├─ Treasure chest daily fortune
         │   ├─ Dice roll game
         │   └─ Color wheel
         ├─ VoteSection.tsx (voting with celebrations)
         ├─ AnimatedBackground.tsx (themed per animal)
         └─ Footer
```

### Key Components

#### IntroScreen (`IntroScreen.tsx`)
- Manages intro animation state and coin spray
- Starts background music via `getSharedAudio()` at very low volume (0.02)
- Tracks tap count for Easter egg (5 taps = secret message)
- Uses `sessionStorage` to skip intro on same-session revisits

#### FloatingIcons (`FloatingIcons.tsx`)
- The largest component (~1268 lines) handling the main forecast interaction area
- Contains sub-components: `Dice3DFace`, `NumberRoller`, color wheel spinner
- Uses `Dialog` components for forecast popups
- Dice roll: numbers 1-6 use 3D dice face, numbers 7-9 use a number roller animation
- Each forecast icon is carried by a `ZodiacAnimalCarrier`

#### MusicToggle (`MusicToggle.tsx`)
- Exports `getSharedAudio()` function for the singleton audio pattern
- Accepts `volume` prop (default 0.04) and `autoPlay` prop
- Toggle button with Volume2/VolumeX icons

#### VoteSection (`VoteSection.tsx`)
- "Yes" vote: plays victory music, mutes background, shows galloping horse + "HORSEH LIAO!" + confetti, resumes background music when victory clip ends
- "No" vote: plays 1.5s retro lose sound, grows Yes button, shrinks No button
- Horse image preloaded in `useEffect` to prevent animation lag

#### AnimatedBackground (`AnimatedBackground.tsx`)
- 12 unique animated scenes, one per zodiac animal
- Each scene uses Framer Motion for particle/element animations
- Renders behind main content with `absolute inset-0` positioning

#### ZodiacSelector (`ZodiacSelector.tsx`)
- Horizontally scrollable animal picker
- Each animal button has a star icon to open a ratings summary popup
- Summary popup uses `getZodiacForecasts()` for consistent data

---

## Audio System

The audio system uses a shared singleton pattern to maintain continuous playback across screen transitions.

### Architecture

```
MusicToggle.tsx
 ├─ getSharedAudio()  ← Singleton HTMLAudioElement
 │   └─ CNY guzheng music, looped
 │
 ├─ IntroScreen.tsx
 │   └─ Calls getSharedAudio(), sets volume to 0.02, starts playback
 │
 ├─ MusicToggle (component)
 │   └─ Calls getSharedAudio(), sets volume to 0.04, auto-plays
 │
 └─ VoteSection.tsx
     ├─ On "Yes": pauses shared audio, plays victory clip, resumes on end
     └─ On "No": plays retro lose sound for 1.5s
```

### Volume Levels

| Audio | Volume | Notes |
|-------|--------|-------|
| Background music (intro) | 0.02 | Very soft ambient backdrop |
| Background music (main) | 0.04 | Slightly louder, still subtle |
| Coin spill sound | 0.65 | Clearly audible over background |
| Victory celebration music | 0.70 | Prominent during vote celebration |
| Retro lose sound | 0.50 | Noticeable but not jarring |

### Adding New Sound Effects

1. Place the audio file in `attached_assets/`
2. Import it: `import mySoundSrc from "@assets/my-sound-file.mp3";`
3. Create an `HTMLAudioElement` ref in `useEffect`:
   ```typescript
   const audioRef = useRef<HTMLAudioElement | null>(null);
   useEffect(() => {
     audioRef.current = new Audio(mySoundSrc);
     audioRef.current.volume = 0.5;
     return () => { audioRef.current?.pause(); };
   }, []);
   ```
4. Play on interaction: `audioRef.current?.play().catch(() => {});`
5. To mute/resume background music during playback, use `getSharedAudio()` from `MusicToggle.tsx`

---

## Animation System

All animations use **Framer Motion**. Key patterns:

### Entry Animations
```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.3 }}
>
```

### Looping Animations
```typescript
<motion.div
  animate={{ rotate: [-3, 3, -3] }}
  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
>
```

### Spring Physics (used for vote button scaling)
```typescript
<motion.div
  animate={{ scale: yesButtonScale }}
  transition={{ type: "spring", stiffness: 300 }}
>
```

### Horse Galloping Animation
The horse uses multiple layered animations:
- **Entrance**: `x: "120%" -> "0%"` with spring physics
- **Bounce**: `y: [0, -12, 0, -8, 0]` repeating
- **Gallop effect**: `scaleX/scaleY` squash and stretch at 0.3s cycle

### Reduced Motion
Components check `prefers-reduced-motion` and pass it to `ZodiacAnimalCarrier`:
```typescript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
```

---

## API Layer

### Express Routes (`server/routes.ts`)

| Route | Method | Request Body | Response |
|-------|--------|-------------|----------|
| `/api/votes` | GET | - | `{ yesVotes: number, noVotes: number }` |
| `/api/votes` | POST | `{ vote: "yes" \| "no" }` | `{ yesVotes: number, noVotes: number }` |
| `/api/daily-fortune` | GET | Query: `?animal=rat` | `{ message, luckyItem, luckyTime }` |

### Vercel Serverless Functions (`api/`)

Mirror the Express routes for Vercel deployment:
- `api/votes.ts` - Handles GET and POST for votes
- `api/daily-fortune.ts` - Handles GET for daily fortune

### Frontend Data Fetching

Uses TanStack Query v5 (object form only):

```typescript
// GET request
const { data } = useQuery<VoteData>({
  queryKey: ["/api/votes"],
});

// POST mutation with cache invalidation
const mutation = useMutation({
  mutationFn: async (vote: "yes" | "no") => {
    return apiRequest("POST", "/api/votes", { vote });
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["/api/votes"] });
  },
});
```

---

## Styling & Theming

### Color Palette

The app uses a CNY red/gold theme:

| Usage | Color | Tailwind Class |
|-------|-------|----------------|
| Primary background | Deep red | `bg-red-700`, `bg-red-800` |
| Accent/highlights | Gold/Yellow | `text-yellow-400`, `border-yellow-400` |
| Card backgrounds | White | `bg-white` |
| Text on red | Yellow/White | `text-yellow-400`, `text-white` |
| Star ratings | Yellow | `text-yellow-400 fill-yellow-400` |

### Responsive Breakpoints

- **Mobile (default)**: Full-width cards, 400px floating icons container
- **Tablet (sm: 640px+)**: 450px floating icons container
- **Desktop (lg: 1024px+)**: Centered content with max-width

### Key CSS Patterns

- `backdrop-blur-md` - Frosted glass effect for headers
- `bg-gradient-to-r from-red-700/90 to-red-600/90` - Translucent header
- `border-2 border-yellow-400 shadow-2xl` - Card borders
- `zodiac-scrollbar` - Custom scrollbar class for the animal picker

---

## Development Workflow

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with HMR (port 5000) |
| `npm run build` | Build for production (frontend + server) |
| `npm start` | Run production build |
| `npm run check` | TypeScript type checking |
| `npm run db:push` | Push Drizzle schema to database |

### Dev Server

The dev server (`npm run dev`) runs Express on port 5000 with Vite middleware for HMR. Both the API and frontend are served from the same port. The Vite config handles path aliases:

| Alias | Resolves To |
|-------|-------------|
| `@/` | `client/src/` |
| `@shared/` | `shared/` |
| `@assets/` | `attached_assets/` |

### File Naming Conventions

- Components: PascalCase (e.g., `ZodiacSelector.tsx`)
- Pages: PascalCase in `client/src/pages/`
- Utilities: camelCase (e.g., `queryClient.ts`)
- Assets: Original filenames preserved in `attached_assets/`

---

## Local Development with VS Code

### Prerequisites

- [Node.js 18+](https://nodejs.org/) (LTS recommended)
- [VS Code](https://code.visualstudio.com/)
- [Git](https://git-scm.com/)

### Initial Setup

1. **Clone and install**
   ```bash
   git clone <repository-url>
   cd zodiac-forecast
   npm install
   ```

2. **Create a `.env` file** in the project root (optional, for session/database support):
   ```env
   SESSION_SECRET=any-random-string-here
   # DATABASE_URL=postgresql://user:password@localhost:5432/zodiac  # optional
   ```

3. **Start the dev server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5000](http://localhost:5000) in your browser. The server handles both the API and frontend with hot module replacement (HMR) — changes to React components update instantly without a full reload.

### Recommended VS Code Extensions

| Extension | ID | Purpose |
|-----------|----|---------|
| ESLint | `dbaeumer.vscode-eslint` | JavaScript/TypeScript linting |
| Tailwind CSS IntelliSense | `bradlc.vscode-tailwindcss` | Tailwind class autocomplete and hover previews |
| TypeScript Importer | `pmneo.tsimporter` | Auto-import suggestions |
| Prettier | `esbenp.prettier-vscode` | Code formatting |
| PostCSS Language Support | `csstools.postcss` | Syntax highlighting for Tailwind directives in CSS |
| ES7+ React Snippets | `dsznajder.es7-react-js-snippets` | React component snippets |
| Auto Rename Tag | `formulahendry.auto-rename-tag` | Auto-rename paired HTML/JSX tags |

### VS Code Workspace Settings

Create a `.vscode/settings.json` for the best experience:

```json
{
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "tailwindCSS.includeLanguages": {
    "typescript": "javascript",
    "typescriptreact": "javascript"
  },
  "tailwindCSS.experimental.classRegex": [
    ["className\\s*=\\s*\"([^\"]*)\"", "([^\"]*)"],
    ["className\\s*=\\s*\\{`([^`]*)`\\}", "([^`]*)"]
  ],
  "files.associations": {
    "*.css": "tailwindcss"
  },
  "emmet.includeLanguages": {
    "typescriptreact": "html"
  }
}
```

### Path Aliases in VS Code

The project uses TypeScript path aliases (`@/`, `@shared/`, `@assets/`). These are already configured in `tsconfig.json`, so VS Code IntelliSense and auto-imports should work out of the box:

```json
// tsconfig.json (already configured)
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./client/src/*"],
      "@shared/*": ["./shared/*"]
    }
  }
}
```

The `@assets/` alias is handled by Vite at build time (defined in `vite.config.ts`), so it works during `npm run dev` and `npm run build` but may show a red underline in VS Code for asset imports. This is normal and does not affect functionality.

### Debugging in VS Code

Create a `.vscode/launch.json` for debugging:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug Server",
      "type": "node",
      "request": "launch",
      "runtimeExecutable": "npx",
      "runtimeArgs": ["tsx", "server/index.ts"],
      "env": {
        "NODE_ENV": "development"
      },
      "console": "integratedTerminal",
      "restart": true
    },
    {
      "name": "Debug in Chrome",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:5000",
      "webRoot": "${workspaceFolder}/client/src",
      "sourceMapPathOverrides": {
        "webpack:///./client/src/*": "${webRoot}/*"
      }
    }
  ],
  "compounds": [
    {
      "name": "Full Stack Debug",
      "configurations": ["Debug Server", "Debug in Chrome"]
    }
  ]
}
```

- **Debug Server**: Launches the Express + Vite dev server with the VS Code debugger attached. You can set breakpoints in `server/` files.
- **Debug in Chrome**: Opens Chrome with DevTools connected to VS Code. You can set breakpoints in `client/src/` files.
- **Full Stack Debug**: Launches both at once for full-stack debugging.

### Running a Production Build Locally

```bash
# Build both frontend and server
npm run build

# Start the production server
npm start

# Open http://localhost:5000
```

### Type Checking

Run TypeScript checks without building:

```bash
npm run check
```

This checks all files in `client/src/`, `shared/`, and `server/` against the `tsconfig.json` configuration.

### Common VS Code Issues

| Issue | Solution |
|-------|----------|
| Red underlines on `@assets/` imports | Normal — Vite resolves these at runtime. The app works correctly. |
| Tailwind classes not autocompleting | Install the Tailwind CSS IntelliSense extension and add the workspace settings above. |
| TypeScript errors not showing | Make sure VS Code is using the workspace TypeScript (`typescript.tsdk` setting). Click the TypeScript version in the bottom status bar and select "Use Workspace Version". |
| Import suggestions not working | Restart the TypeScript server: `Cmd/Ctrl + Shift + P` then "TypeScript: Restart TS Server". |
| Port 5000 already in use | Kill the existing process: `lsof -i :5000` then `kill <PID>`, or change the port via `PORT=3000 npm run dev`. |
| Hot reload not working | Make sure you're editing files inside `client/src/`. Changes to `server/` files require a manual server restart. |

---

## Testing

### Manual Testing Checklist

1. **Intro Screen**: Tap rat image, verify coin spray + sound, tap 5 times for Easter egg
2. **Zodiac Selector**: Scroll through all 12 animals, tap star for ratings popup
3. **Floating Icons**: Tap each icon, verify popup with correct data
4. **Daily Fortune**: Tap treasure chest, verify fortune loads
5. **Dice Roll**: Roll dice, verify 3D face (1-6) or number roller (7-9)
6. **Color Wheel**: Spin, verify color result
7. **Vote Yes**: Verify horse gallop + "HORSEH LIAO!" + confetti + victory music + background music mutes then resumes
8. **Vote No**: Verify lose sound + button size changes + humorous messages
9. **Share**: Test native share, WhatsApp, email, copy link
10. **Music Toggle**: Mute/unmute, verify continuity across screens
11. **Responsive**: Test on iPhone SE (375px), iPhone 14 Pro Max (430px), iPad (768px), Desktop (1280px+)

### data-testid Attributes

All interactive and meaningful elements have `data-testid` attributes for automated testing:

- `button-vote-yes`, `button-vote-no` - Vote buttons
- `button-music-toggle` - Music mute/unmute
- `button-share` - Share dialog trigger
- `button-back-to-intro` - Return to intro screen
- `button-reveal-fortune` - Treasure chest button
- `text-horseh-liao` - Victory text
- `img-galloping-horse` - Horse animation
- `text-vote-thanks` - Thank you message
- `section-forecasts` - Forecasts container

---

## Deployment

### Replit

The app is configured for one-click deployment. Click "Publish" in Replit.

### Vercel

The project includes Vercel-ready configuration:

1. **`vercel.json`** - Configures build command, output directory, and URL rewrites
2. **`api/votes.ts`** - Serverless function for vote endpoints
3. **`api/daily-fortune.ts`** - Serverless function for daily fortune

Steps:
1. Push code to GitHub
2. Import in Vercel dashboard
3. Vercel auto-detects config from `vercel.json`
4. Deploy

Important: Vercel serverless functions are stateless. Vote counts reset on cold starts unless you connect a persistent database.

### Environment Variables for Production

| Variable | Platform | Notes |
|----------|----------|-------|
| `SESSION_SECRET` | Replit | Auto-configured via Replit secrets |
| `DATABASE_URL` | Both | Optional, for persistent storage |

---

## Adding New Features

### Adding a New Zodiac Forecast Aspect

1. Add the forecast data in `shared/schema.ts` inside `getZodiacForecasts()` for each animal
2. Add a new icon component in `ZodiacIcons.tsx` (SVG-based)
3. The `FloatingIcons.tsx` component will automatically pick up new forecasts from the data

### Adding a New Animated Background

1. Create a new function component in `AnimatedBackground.tsx` (e.g., `function MyScene()`)
2. Add it to the `backgrounds` record keyed by animal ID
3. Use Framer Motion for animations, keep elements simple for performance

### Adding a New API Endpoint

1. Add the route in `server/routes.ts`
2. If it needs storage, add the method to `IStorage` interface and `MemStorage` class in `server/storage.ts`
3. Create a matching Vercel serverless function in `api/` directory
4. Add the rewrite rule in `vercel.json`

### Adding a New Sound Effect

1. Place the audio file in `attached_assets/`
2. Import with the `@assets/` alias
3. Follow the audio pattern described in the [Audio System](#audio-system) section
4. If it should interact with background music, use `getSharedAudio()` from `MusicToggle.tsx`

---

## Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| Music doesn't autoplay | Browsers require user interaction before audio. The intro screen tap triggers playback. |
| Horse animation lags | Image is preloaded in `useEffect`. If still slow, check network tab for asset loading. |
| Fonts not loading | Google Fonts are loaded via CDN in `client/index.html`. Check network connectivity. |
| Vote count resets | Expected with in-memory storage. Connect PostgreSQL via `DATABASE_URL` for persistence. |
| Vite alias errors | Aliases are defined in `vite.config.ts`. Do not modify. Use `@/`, `@shared/`, `@assets/` prefixes. |
| Build warnings about chunk size | The 595KB JS bundle includes all 12 animated backgrounds. Consider code-splitting if needed. |

### Performance Notes

- **12 animated backgrounds** are rendered conditionally (only the selected animal's background renders)
- **Audio elements** are created once in `useEffect` and reused
- **Image preloading** prevents layout shift during horse animation
- **sessionStorage** prevents redundant intro screen on same-session navigation
