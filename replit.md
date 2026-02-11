# 2026 Year of the Rat - CNY Zodiac Forecast

## Overview

A mobile-first, interactive Chinese New Year zodiac forecast website for the Year of the Rat (2026). The application presents zodiac predictions in an engaging, playful format with animated rat characters, micro-interactions, daily fortunes, and a voting feature for a company competition. Built with React frontend and Express backend, focusing on performance and mobile usability.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Animations**: Framer Motion for interactive animations and transitions
- **Build Tool**: Vite with React plugin

The frontend follows a component-based architecture:
- `client/src/pages/` - Page-level components (Home, Not Found)
- `client/src/components/` - Feature components (IntroScreen, ZodiacCard, VoteSection, DailyFortune, ShareButton, MusicToggle)
- `client/src/components/ui/` - Reusable shadcn/ui primitives
- `client/src/hooks/` - Custom React hooks
- `client/src/lib/` - Utility functions and query client configuration

### Backend Architecture
- **Framework**: Express 5 on Node.js
- **API Pattern**: RESTful JSON API under `/api` prefix
- **Development**: Vite dev server integration with HMR support
- **Production**: Static file serving from built assets

The backend uses a simple layered structure:
- `server/index.ts` - Express app setup and middleware
- `server/routes.ts` - API route definitions
- `server/storage.ts` - Data access layer (currently in-memory, database-ready)
- `server/vite.ts` - Development server integration
- `server/static.ts` - Production static file serving

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` (shared between frontend/backend)
- **Validation**: Zod schemas generated from Drizzle schemas via drizzle-zod
- **Current Storage**: In-memory storage with interface ready for database migration

### Key Features
1. **Intro Screen**: Animated loading screen with interactive rat characters and Easter eggs (tap 5 times for secret message)
2. **Zodiac Forecasts**: Expandable cards showing predictions for luck, love, career, wealth, etc.
3. **Daily Fortune**: Seed-based daily fortune generator for consistent daily predictions
4. **Vote System**: Humorous voting interaction with confetti animations
5. **Share Button**: Native share API integration with clipboard fallback
6. **Music Toggle**: Melodic CNY background music (guzheng) auto-plays after intro, user can mute/unmute via header toggle
7. **Coin Sound Effects**: Web Audio API coin clinking sounds on each intro screen rat tap
8. **HORSEH LIAO! Celebration**: Galloping horse animation + "HORSEH LIAO!" text + victory fanfare on Yes vote

## External Dependencies

### Database
- **PostgreSQL**: Primary database (requires `DATABASE_URL` environment variable)
- **Drizzle Kit**: Database migration tool (`npm run db:push`)
- **connect-pg-simple**: Session storage for PostgreSQL

### UI/UX Libraries
- **Radix UI**: Accessible component primitives (dialogs, dropdowns, tooltips, etc.)
- **Framer Motion**: Animation library for React
- **Lucide React**: Icon library
- **Embla Carousel**: Carousel component
- **CMDK**: Command palette component

### Build & Development
- **Vite**: Frontend build tool and dev server
- **esbuild**: Server bundling for production
- **TypeScript**: Type checking across the codebase
- **Tailwind CSS**: Utility-first CSS framework

### Form & Validation
- **React Hook Form**: Form state management
- **Zod**: Schema validation
- **@hookform/resolvers**: Zod integration for React Hook Form

### Fonts
- External Google Fonts: Poppins (primary), DM Sans, Fira Code, Geist Mono, Architects Daughter