# SniperThink — Interactive Strategy Flow

An Interactive Strategy Flow section built for the SniperThink website.
Scroll-based storytelling with Framer Motion animations and backend API integration.

## Tech Stack
- React 18 + TypeScript (strict mode)
- Vite
- Framer Motion
- Axios
- Plain CSS with brand design tokens

## Local Development

### Prerequisites
- Node.js 18+
- SniperThink backend running on port 5000 (see `/backend/README.md`)

### Setup
\`\`\`bash
git clone <repo-url>
cd frontend
npm install
cp .env.example .env
# Edit .env — set VITE_API_URL=http://localhost:5000
npm run dev
\`\`\`

Open http://localhost:5173

### Available Scripts
| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview production build locally |
| `npm run type-check` | Run TypeScript compiler check only |

## Environment Variables
| Variable | Default | Description |
|---|---|---|
| `VITE_API_URL` | `http://localhost:5000` | Base URL of the Express backend |

## Deploying to Vercel
1. Push the `frontend/` folder to a GitHub repository
2. Import the repo in vercel.com → "Add New Project"
3. Framework preset should auto-detect as **Vite** (via vercel.json)
4. Add environment variable: `VITE_API_URL` = your deployed backend URL
5. Deploy — Vercel uses `vercel.json` for build config automatically

## Deploying Backend to Render (free tier)
1. Push the `backend/` folder to GitHub
2. Create a new Web Service on render.com
3. Build command: `npm run build`
4. Start command: `npm start`
5. Add environment variables: `DATABASE_URL`, `REDIS_URL`, `PORT`
6. Copy the Render URL into Vercel's `VITE_API_URL` environment variable

## Project Structure
\`\`\`
frontend/
  src/components/StrategyFlow/     # Main section + StepCard, ProgressIndicator, InterestModal
  src/components/ui/              # Reusable Button, Loader
  src/data/strategySteps.ts       # Step content — edit this file to change copy
  src/hooks/                      # useIntersectionObserver, useScrollProgress
  src/services/api.ts             # Axios calls to backend
  src/types/index.ts              # All TypeScript interfaces (single source of truth)
  src/styles/global.css           # Brand tokens + @keyframes
  public/index.html               # HTML template
  index.html                       # Root entry point for Vite
  package.json                    # Dependencies
  tsconfig.json                   # TypeScript config
  vite.config.ts                  # Vite bundler config
  vercel.json                     # Vercel deployment config
\`\`\`

## Brand Colors
- **Teal** `#00C9A7` — primary accent (matches logo)
- **Blue** `#3B82F6` — secondary accent
- **Purple** `#8B5CF6` — tertiary accent
- **Amber** `#F59E0B` — quaternary accent
- **Dark background** `#0A0A0A` — matches website
- **Surface** `#111318` — card backgrounds
- **Text** `#F1F5F9` — primary text
- **Muted** `#94A3B8` — secondary text

## Typography
- **Headings:** 'Space Grotesk' (bold, tight letter-spacing)
- **Body:** 'Inter' (400, 500 weights)

## Key Features
- ✅ Scroll-driven progress bar (teal→blue gradient)
- ✅ Staggered card entrance animations (5 distinct types)
- ✅ Animated step connector lines between cards
- ✅ Responsive ProgressIndicator (fixed vertical desktop / sticky horizontal mobile)
- ✅ Intersection Observer for smooth lazy animations
- ✅ Modal form with real-time validation
- ✅ Backend API integration for lead capture
- ✅ Dark mode only (brand-aligned)
- ✅ Zero external UI frameworks — pure CSS custom properties
