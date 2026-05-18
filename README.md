# NovaVest AI

AI-powered wealth management platform for modern investors. Portfolio analytics, interactive dashboards, JWT-secured auth, and Gemini-based investment signals — built as a full-stack **Next.js** application with **MongoDB Atlas**.

---

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [MongoDB Atlas setup](#mongodb-atlas-setup)
- [Google Gemini setup](#google-gemini-setup)
- [Admin access](#admin-access)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Pages & routes](#pages--routes)
- [API reference](#api-reference)
- [Database schema](#database-schema)
- [Authentication](#authentication)
- [Theming](#theming)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Tradeoffs & assumptions](#tradeoffs--assumptions)
- [Future improvements](#future-improvements)

---

## Features

### Marketing site
- Animated landing page (Hero, Features, Statistics, Testimonials, Pricing, FAQ)
- Smooth scroll navigation and responsive mobile layout
- Dark / light mode toggle

### Authentication
- Email & password signup and login
- Passwords hashed with **bcrypt**
- **JWT** stored in **httpOnly** cookie (`novavest_token`)
- Protected dashboard routes via Edge proxy

### Dashboard
- Portfolio metrics (value, growth, risk score, AI signal count)
- **Recharts** — portfolio vs S&P 500 line chart, allocation pie chart
- Holdings table and activity timeline
- **Analytics** page with signal accuracy and history
- **Settings** — profile, notifications, AI preferences, appearance
- **Admin** — user management (role: `admin` only)

### AI recommendations
- **Google Gemini** generates BUY / SELL / HOLD signals from portfolio data
- Graceful fallback to demo signals if API key is missing or quota exceeded
- Refresh from dashboard with loading state

### Data
- **MongoDB Atlas** — Users, portfolios, transactions
- Auto-seeded portfolio on signup
- Demo data fallback when DB is unavailable (local dev)

---

## Tech stack

| Layer | Technology |
|--------|------------|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| Language | TypeScript |
| UI | React 19, Tailwind CSS v4, Framer Motion |
| Charts | Recharts |
| Icons | Lucide React |
| Theme | next-themes (dark / light / system) |
| Database | MongoDB Atlas + Mongoose |
| Auth | JWT (jsonwebtoken + jose), bcryptjs |
| Validation | Zod |
| AI | Google Generative AI SDK (Gemini) |

---

## Architecture

```mermaid
flowchart TB
    subgraph Browser["Browser"]
        UI["React UI<br/>Landing · Auth · Dashboard"]
    end

    subgraph Next["Next.js Application"]
        Proxy["Edge Proxy<br/>src/proxy.ts"]
        Pages["App Router Pages"]
        API["API Route Handlers<br/>src/app/api/*"]
        Models["Mongoose Models<br/>User · Portfolio · Transaction"]
    end

    subgraph External["External Services"]
        Atlas["MongoDB Atlas"]
        Gemini["Google Gemini API"]
    end

    UI --> Proxy
    UI --> Pages
    UI -->|fetch| API
    Proxy -->|JWT check| Pages
    API --> Models
    Models --> Atlas
    API --> Gemini
```

**Design decisions**

| Decision | Rationale |
|----------|-----------|
| Next.js monolith | UI and API in one repo — no separate Express server |
| MongoDB | Flexible schema for portfolio assets and transactions |
| httpOnly JWT cookie | Reduces XSS token theft vs `localStorage` |
| Edge proxy (`jose`) | Fast auth gate before dashboard pages load |
| Zod on APIs | Runtime validation beyond TypeScript |
| CSS variables for themes | Dark mode unchanged; light mode via tokens |

---

## Getting started

### Prerequisites

- **Node.js** 20+ and **npm**
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster (free tier works)
- [Google AI Studio](https://aistudio.google.com/apikey) API key (optional, for live AI signals)

### Installation

```bash
git clone <your-repo-url>
cd novavest-ai
npm install
cp .env.example .env.local
```

Edit `.env.local` with your credentials (see [Environment variables](#environment-variables)).

```bash
# Verify database connection
npm run db:test

# Start development server
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)**.

### First-time usage

1. Visit **Sign up** and create an account.
2. A portfolio and sample transactions are seeded automatically.
3. Open **Dashboard** → click **Refresh AI signals** (requires `GEMINI_API_KEY`).
4. Toggle theme from the floating button (landing) or sidebar (dashboard).

---

## Environment variables

Copy `.env.example` to `.env.local`. **Never commit `.env.local`.**

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | Yes | Atlas connection string; use database name `novavest` in the path |
| `JWT_SECRET` | Yes | Random secret for signing JWTs (32+ chars). Generate: `openssl rand -base64 32` |
| `GEMINI_API_KEY` | No | Google AI Studio key for live recommendations |
| `GEMINI_MODEL` | No | Default: `gemini-2.5-flash` |
| `ADMIN_EMAIL` | No | Comma-separated emails auto-promoted to `admin` role |

**Example `.env.local`:**

```env
MONGODB_URI=mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/novavest?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=your-long-random-secret-here
GEMINI_API_KEY=your-gemini-api-key
GEMINI_MODEL=gemini-2.5-flash
ADMIN_EMAIL=you@example.com
```

---

## MongoDB Atlas setup

1. Create a free cluster at [cloud.mongodb.com](https://cloud.mongodb.com).
2. **Database Access** → create a user with read/write on `novavest`.
3. **Network Access** → add your IP (or `0.0.0.0/0` for development only).
4. **Connect** → copy the connection string and replace `USER`, `PASSWORD`, and ensure `/novavest` is the database name.
5. Test connection:

```bash
npm run db:test
```

Or with the dev server running: `GET http://localhost:3000/api/health/db`

---

## Google Gemini setup

1. Go to [Google AI Studio → API Keys](https://aistudio.google.com/apikey).
2. Create an API key and add it to `.env.local` as `GEMINI_API_KEY`.
3. Restart the dev server.
4. Log in → **Dashboard** → **Refresh AI signals**.

**Verify it's live:** In DevTools → Network → `ai-recommendations` response should include `"source": "gemini"`. If you see `"source": "fallback"`, check the key, model name, or API quota.

> **Note:** `gemini-2.0-flash` may hit free-tier quota limits. This project defaults to **`gemini-2.5-flash`**.

---

## Admin access

The **Admin** page (`/admin`) is restricted to users with role `admin`.

You become admin if:

- Your email is listed in `ADMIN_EMAIL`, or
- You are the **first** registered user, or
- You are the **only** user in the database

**Promote a user manually:**

```bash
npm run admin:promote -- user@example.com
```

Then log out and log back in. Admin can list users and change roles via `/api/admin/users`.

---

## Available scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (Turbopack) |
| `npm run dev:clean` | Delete `.next` cache and start dev |
| `npm run dev:webpack` | Start dev with Webpack (if Turbopack issues) |
| `npm run build` | Production build |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint |
| `npm run db:test` | Test MongoDB connection |
| `npm run admin:promote -- <email>` | Promote user to admin |

---

## Project structure

```
novavest-ai/
├── src/
│   ├── app/
│   │   ├── (marketing)/          # Public landing page
│   │   │   └── page.tsx
│   │   ├── (auth)/               # Login & signup
│   │   │   ├── login/page.tsx
│   │   │   └── signup/page.tsx
│   │   ├── (dashboard)/          # Protected app
│   │   │   ├── layout.tsx          # DashboardShell
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── analytics/page.tsx
│   │   │   ├── settings/page.tsx
│   │   │   └── admin/page.tsx
│   │   ├── api/                    # REST API routes
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── profile/
│   │   │   ├── transactions/
│   │   │   ├── ai-recommendations/
│   │   │   ├── admin/users/
│   │   │   └── health/db/
│   │   ├── layout.tsx              # Root layout + ThemeProvider
│   │   └── globals.css             # Theme tokens & utilities
│   ├── components/
│   │   ├── landing/                # Hero, Features, Pricing, etc.
│   │   ├── dashboard/              # Charts, tables, sidebar
│   │   ├── auth/                   # Login & signup forms
│   │   ├── theme/                  # Dark/light toggle
│   │   └── ui/                     # Button, Input, Card, Label
│   ├── lib/
│   │   ├── auth.ts                 # JWT helpers
│   │   ├── mongodb.ts              # DB connection
│   │   ├── validations.ts          # Zod schemas
│   │   ├── admin-access.ts         # Admin role logic
│   │   ├── format.ts               # Locale-safe number formatting
│   │   ├── chart-theme.ts          # Recharts theme tokens
│   │   ├── demo-data.ts            # Fallback demo data
│   │   └── seed-portfolio.ts       # Signup portfolio seed
│   ├── models/                     # Mongoose schemas
│   └── proxy.ts                    # Route protection (JWT)
├── scripts/
│   ├── test-db.mjs
│   └── promote-admin.mjs
├── .env.example
└── package.json
```

---

## Pages & routes

| Route | Access | Description |
|-------|--------|-------------|
| `/` | Public | Marketing landing page |
| `/login` | Public | Sign in |
| `/signup` | Public | Create account |
| `/dashboard` | Protected | Main portfolio overview |
| `/analytics` | Protected | Charts and signal history |
| `/settings` | Protected | Profile & preferences |
| `/admin` | Protected + `admin` role | User management |

Protected routes are guarded by `src/proxy.ts` (JWT in cookie). Unauthenticated users are redirected to `/login`.

---

## API reference

All protected routes require the `novavest_token` httpOnly cookie (set on login/register).

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/auth/register` | POST | No | Create account, seed portfolio, set cookie |
| `/api/auth/login` | POST | No | Sign in, set cookie |
| `/api/auth/logout` | POST | No | Clear session cookie |
| `/api/dashboard` | GET | Yes | Portfolio, assets, activity |
| `/api/transactions` | GET | Yes | Transaction history |
| `/api/profile` | GET | Yes | Current user profile |
| `/api/profile` | POST | Yes | Update profile & preferences |
| `/api/ai-recommendations` | POST | Yes | Gemini AI signals (or fallback) |
| `/api/admin/users` | GET | Admin | List all users |
| `/api/admin/users` | PATCH | Admin | Update user role |
| `/api/health/db` | GET | No | MongoDB connection health |

### AI recommendations example

```http
POST /api/ai-recommendations
Content-Type: application/json
Cookie: novavest_token=...

{ "portfolio": [{ "symbol": "AAPL", "value": 48200, "allocation": 19.4 }] }
```

**Response (success):**

```json
{
  "recommendations": [
    {
      "signal": "BUY",
      "asset": "NVDA",
      "confidence": 87,
      "reasoning": "Strong momentum in AI sector."
    }
  ],
  "source": "gemini",
  "model": "gemini-2.5-flash"
}
```

**Response (fallback):**

```json
{
  "recommendations": [ ... ],
  "source": "fallback",
  "reason": "..."
}
```

---

## Database schema

### User

| Field | Type | Notes |
|-------|------|-------|
| `name` | String | Required |
| `email` | String | Required, unique |
| `password` | String | bcrypt hash |
| `role` | String | `investor` \| `analyst` \| `admin` |
| `notifications` | Object | `email`, `push`, `aiSignals` |
| `aiPreferences` | Object | `riskTolerance`, `signalFrequency` (1–10) |
| `createdAt` | Date | Auto |

### Portfolio

| Field | Type | Notes |
|-------|------|-------|
| `userId` | ObjectId | Ref → User |
| `totalValue` | Number | |
| `monthlyGrowth` | Number | |
| `riskScore` | Number | |
| `assets` | Array | `symbol`, `name`, `value`, `allocation`, `change` |
| `updatedAt` | Date | |

### Transaction

| Field | Type | Notes |
|-------|------|-------|
| `userId` | ObjectId | Ref → User |
| `type` | String | `buy` \| `sell` \| `dividend` |
| `symbol` | String | |
| `shares`, `price`, `total` | Number | |
| `date` | Date | |

---

## Authentication

```mermaid
sequenceDiagram
    participant User
    participant UI as Auth UI
    participant API as /api/auth/*
    participant DB as MongoDB
    participant Cookie as httpOnly cookie

    User->>UI: Login / Signup
    UI->>API: POST credentials
    API->>DB: Verify or create user
    API->>Cookie: Set novavest_token (JWT, 7 days)
    User->>UI: Visit /dashboard
    Note over UI: proxy.ts validates JWT (jose)
    UI->>API: API calls with cookie
    API->>API: verifyToken (jsonwebtoken)
```

- **Sign up:** Creates user, seeds portfolio + transactions, issues JWT.
- **Sign out:** `POST /api/auth/logout` clears the cookie.
- **Protected pages:** `src/proxy.ts` runs on Edge before dashboard routes render.

---

## Theming

- **Default:** Dark (matches original design).
- **Toggle:** Landing (top-right), dashboard sidebar, or Settings → Appearance.
- **Persistence:** `localStorage` key `novavest-theme` via `next-themes`.
- **Implementation:** CSS variables in `src/app/globals.css` (`--nv-bg`, `--nv-text`, etc.).

---

## Deployment

### Vercel (recommended)

1. Push the repo to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Set root directory to `novavest-ai` if the repo is a monorepo.
4. Add all environment variables from `.env.example`.
5. Deploy.

```bash
npx vercel --prod
```

Ensure **MongoDB Atlas** allows Vercel IPs (or `0.0.0.0/0` for testing).

### Production checklist

- [ ] Strong `JWT_SECRET` (unique per environment)
- [ ] `MONGODB_URI` with production cluster
- [ ] `GEMINI_API_KEY` with API restrictions
- [ ] `ADMIN_EMAIL` set for known admins
- [ ] Do not expose `.env.local` in git

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Hydration mismatch on dashboard | Fixed via `en-US` formatting in `src/lib/format.ts`; hard-refresh browser |
| Redirected from `/admin` | Run `npm run admin:promote -- your@email.com` or set `ADMIN_EMAIL` |
| AI always shows same 3 signals | Fallback mode — check `GEMINI_API_KEY`, restart dev server, verify `source` in Network tab |
| Gemini 429 quota error | Use `GEMINI_MODEL=gemini-2.5-flash` in `.env.local` |
| Turbopack / `.next` errors | Run `npm run dev:clean` |
| `db:test` fails | Check Atlas IP whitelist and credentials in `MONGODB_URI` |
| Port 3000 in use | Next.js will use 3001 automatically |

---

## Tradeoffs & assumptions

- **No real brokerage integration** — portfolio data is seeded / demo for assignment purposes.
- **Gemini latency** — recommendations take ~2–10 seconds; UI shows loading state.
- **JWT-only auth** — no Google/GitHub OAuth (can be added later).
- **Admin API** — role changes in admin UI update MongoDB; demo user list replaced with live API.
- **Not financial advice** — AI signals are for demonstration only.

---

## Future improvements

- WebSocket live price feeds
- OAuth (Google) sign-in
- Multi-currency portfolios
- AI signal backtesting
- JWT refresh token rotation
- Brokerage API integration (Plaid / Alpaca)
- E2E tests (Playwright)

---

## License

This project is provided for educational and assignment purposes. Add your license here if open-sourcing.

---

<p align="center">
  Built with Next.js · MongoDB · Gemini · Tailwind CSS
</p>
