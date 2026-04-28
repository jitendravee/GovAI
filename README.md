# GovAI Next.js

AI-powered Indian government schemes assistant. Built with Next.js 14, Clerk auth, and OpenRouter.

## Features

- **Clerk Authentication** — Sign up/in with email, Google, etc.
- **Onboarding** — Multi-step profile form (personal info, location/income, documents)
- **Chat** — Streaming AI chat for scheme guidance with full conversation history
- **My Schemes** — Auto-fetched scheme recommendations based on user profile
- **Shortlist** — Save and manage schemes you're interested in
- **Scheme Chat Context** — Start a chat pre-loaded with a specific scheme's context

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── chat/         # Streaming chat endpoint
│   │   ├── schemes/      # AI scheme suggestions
│   │   └── profile/      # User profile CRUD
│   ├── dashboard/        # Main app (chat, schemes, shortlist)
│   ├── onboarding/       # Multi-step profile setup
│   ├── sign-in/          # Clerk sign-in
│   └── sign-up/          # Clerk sign-up
├── components/
│   ├── chat/             # ChatView, MessageBubble, WelcomeScreen
│   ├── sidebar/          # Sidebar with navigation + chat list
│   └── schemes/          # SchemesView, SchemeCard, ShortlistView
├── store/
│   ├── chat.ts           # Zustand chat store (persisted)
│   ├── schemes.ts        # Zustand schemes + shortlist store
│   └── ui.ts             # Zustand UI state (tab, sidebar)
├── lib/
│   ├── prompts.ts        # AI system prompts
│   └── utils.ts          # Helpers
└── types/index.ts        # TypeScript types
```

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
# From https://clerk.com dashboard
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# From https://openrouter.ai
OPENROUTER_API_KEY=sk-or-v1-...
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## User Flow

1. **Sign Up** → Clerk handles auth
2. **Onboarding** → Fill personal details, location/income, documents
3. **Dashboard** → Three tabs:
   - **Chat** — Free-form AI chat about any scheme
   - **My Schemes** — Auto-generated scheme list based on profile
   - **Shortlist** — Saved schemes you bookmarked
4. **Scheme → Chat** — Click "Chat about this" on any scheme card to start a pre-loaded chat

## Production Notes

- The profile API (`/api/profile`) uses in-memory storage. Replace with a real DB (Supabase, Neon, PlanetScale) for production.
- Set `NEXT_PUBLIC_APP_URL` to your production domain in Vercel/hosting env vars.
- The OpenRouter API key should be kept server-side only (already done via the API route).

## Tech Stack

- **Next.js 14** (App Router)
- **Clerk** — Authentication
- **Zustand** — State management (persisted with localStorage)
- **OpenRouter** — LLM API (GPT-3.5-turbo via OpenRouter)
- **Framer Motion** — Animations
- **Tailwind CSS** — Styling
- **React Markdown** — Markdown rendering in chat
