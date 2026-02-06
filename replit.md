# PhonicFusion

## Overview

PhonicFusion is a touch-focused phonics learning web app designed for toddlers (ages 3+). It presents "Sonic Cards" — large, colorful letter/sound cards that children tap to hear AI-generated pronunciations. The app supports English and French, uses ElevenLabs text-to-speech with a soft East African voice (Toluwalope), and falls back to browser-native TTS when the API is unavailable. It's part of a planned dual-brand ecosystem where PhonicFusion handles individual sound mastery and a future "SonicPhonics" app would handle phrase/sentence reading.

The app has three main pages:
- **Dashboard** — Grid of tappable phonics cards (vowels, consonants, blends) with filtering and search
- **Evaluation** — A quiz mode that randomly selects cards and tracks correct answers with confetti celebrations
- **Parents** — A dashboard showing mock progress stats, weekly activity charts, and audio engine status

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side router)
- **State Management**: TanStack React Query for server state, React useState/context for local state
- **Styling**: Tailwind CSS v4 with CSS variables for theming, using a vibrant kid-friendly color palette (orange primary, yellow secondary, cream background)
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives
- **Fonts**: Fredoka (headings/branding) and Nunito (body text) from Google Fonts
- **Animations**: Framer Motion for card interactions, canvas-confetti for celebration effects
- **Charts**: Recharts for the parents dashboard activity visualization
- **Internationalization**: Custom React Context-based i18n system (`client/src/lib/i18n.tsx`) supporting English and French with a simple key-value translation map

### Backend
- **Runtime**: Node.js with Express
- **Language**: TypeScript, compiled with tsx (development) and esbuild (production)
- **API Pattern**: RESTful, all routes prefixed with `/api/`
- **Key Endpoint**: `POST /api/audio/generate` — accepts cardId, sound, and language; checks database cache first, then calls ElevenLabs API, caches the result, and returns base64-encoded MP3 audio
- **Dev Server**: Vite dev server is integrated as middleware in development mode (via `server/vite.ts`), with HMR support
- **Production**: Static files served from `dist/public` with SPA fallback to `index.html`

### Data Storage
- **Database**: PostgreSQL via `DATABASE_URL` environment variable
- **ORM**: Drizzle ORM with `drizzle-zod` for schema validation
- **Schema** (`shared/schema.ts`):
  - `users` table — id (UUID), username (unique), password
  - `audio_cache` table — id (UUID), card_id, language, voice_id, audio_base64, created_at
- **Migrations**: Managed via `drizzle-kit push` (schema-push approach, not migration files)
- **Phonics Data**: Letter/sound definitions are hardcoded in `client/src/lib/data.ts` as a static array of `SonicCardData` objects (29 cards covering vowels, consonants, and blends)

### Audio System
- **Primary**: ElevenLabs API (`eleven_multilingual_v2` model) with voice ID `JMbCR4ujfEfGaawA1YtC` (Toluwalope — soft East African female voice)
- **Fallback**: Browser native Web Speech API (SpeechSynthesis) when ElevenLabs is unavailable
- **Caching Strategy**: Three-tier caching:
  1. Client-side in-memory Map (per session)
  2. Server-side PostgreSQL `audio_cache` table (persistent)
  3. ElevenLabs API call only on full cache miss
- Audio is stored and transmitted as base64-encoded MP3 strings

### Build System
- **Client Build**: Vite with React plugin, Tailwind CSS v4 plugin, and custom meta-images plugin for OpenGraph
- **Server Build**: esbuild bundles server code into `dist/index.cjs`, with strategic dependency bundling (allowlisted deps get bundled to reduce cold start times)
- **Path Aliases**: `@/` → `client/src/`, `@shared/` → `shared/`, `@assets/` → `attached_assets/`

## External Dependencies

### APIs & Services
- **ElevenLabs Text-to-Speech API** — Requires `ELEVENLABS_API_KEY` environment variable. Used for generating phonics audio with the `eleven_multilingual_v2` model. The app degrades gracefully to browser TTS if the key is missing or the API is down.

### Database
- **PostgreSQL** — Requires `DATABASE_URL` environment variable. Used for user accounts and audio caching. Connected via `pg` (node-postgres) pool with Drizzle ORM.

### Key NPM Packages
- `drizzle-orm` + `drizzle-kit` + `drizzle-zod` — Database ORM, migrations, and schema validation
- `@tanstack/react-query` — Server state management
- `framer-motion` — Card animations and transitions
- `recharts` — Charts on the parents dashboard
- `canvas-confetti` — Celebration effects in quiz mode
- `wouter` — Client-side routing
- `zod` — Runtime validation
- `connect-pg-simple` + `express-session` — Session management (available but not actively used in visible routes)
- `shadcn/ui` components — Full suite of Radix-based UI primitives