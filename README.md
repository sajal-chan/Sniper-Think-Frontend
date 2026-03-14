# SniperThink Full Stack — Interactive Strategy Flow + File Processing System

A complete, production-ready full-stack application built for SniperThink. Features an interactive React frontend for lead capture with a distributed file processing backend.

## 📋 Project Structure

```
SniperThink-Isolated/
├── frontend/                          # React + Vite + TypeScript frontend
│   ├── src/
│   │   ├── components/StrategyFlow/   # Main section + sub-components
│   │   ├── components/ui/             # Reusable UI primitives
│   │   ├── hooks/                     # Custom React hooks
│   │   ├── services/                  # API client
│   │   ├── data/                      # Content data
│   │   └── types/                     # TypeScript interfaces
│   ├── public/                        # Static assets
│   ├── dist/                          # Production build (after npm run build)
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── vercel.json                    # Vercel deployment config
│   ├── README.md
│   └── ARCHITECTURE.md                # Architecture decision record
│
├── backend/                           # Node.js + Express backend
│   ├── config/                        # Database & Redis config
│   ├── controllers/                   # Request handlers
│   ├── routes/                        # API endpoints
│   ├── services/                      # Business logic (queue service)
│   ├── workers/                       # BullMQ file processing worker
│   ├── middleware/                    # Multer upload config
│   ├── types/                         # TypeScript interfaces
│   ├── prisma/                        # Prisma ORM schema
│   ├── uploads/                       # Local file storage
│   ├── package.json
│   ├── tsconfig.json
│   ├── server.ts                      # Express entry point
│   ├── README.md
│   └── .env.example
│
├── .git/                              # Git repository
├── README.md                          # This file
└── .gitignore
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 12+
- Redis 6+
- npm or yarn

### 1. Clone Repository
\`\`\`bash
git clone <repo-url>
cd SniperThink-Isolated
\`\`\`

### 2. Frontend Setup
\`\`\`bash
cd frontend
npm install
cp .env.example .env
# Edit .env and set VITE_API_URL=http://localhost:5000
npm run dev
\`\`\`
Frontend runs on http://localhost:5173

### 3. Backend Setup (in another terminal)
\`\`\`bash
cd backend
npm install
cp .env.example .env
# Edit .env with your PostgreSQL and Redis URLs
npm run prisma:migrate
npm run dev
\`\`\`
Backend API runs on http://localhost:5000

### 4. Worker Setup (in a third terminal)
\`\`\`bash
cd backend
npm run dev:worker
\`\`\`

## 📱 Frontend — Interactive Strategy Flow

A scroll-based storytelling section built with React + TypeScript + Framer Motion.

### Features
- ✅ 5-step interactive flow with unique animations per step
- ✅ Scroll-driven progress bar (teal→blue gradient)
- ✅ Responsive ProgressIndicator (fixed desktop / sticky mobile)
- ✅ Modal form with real-time validation
- ✅ Seamless backend API integration
- ✅ Dark mode (SniperThink brand-aligned)
- ✅ Zero external UI frameworks — pure CSS

### Tech Stack
- React 18 + TypeScript (strict)
- Vite bundler
- Framer Motion animations
- Axios HTTP client
- Plain CSS with design tokens

### Key Files
- `src/components/StrategyFlow/StrategyFlow.tsx` — Main orchestrator component
- `src/components/StrategyFlow/StepCard.tsx` — Individual step card with animations
- `src/hooks/useIntersectionObserver.ts` — Fire-once viewport trigger
- `src/hooks/useScrollProgress.ts` — Scroll-driven progress tracking
- `src/data/strategySteps.ts` — 5-step content (edit here to change copy)

### Build & Deploy

**Local preview:**
\`\`\`bash
cd frontend
npm run build
npm run preview
\`\`\`

**Deploy to Vercel:**
1. Push frontend/ to GitHub
2. Import repo at vercel.com
3. Framework: Vite (auto-detected)
4. Env vars: `VITE_API_URL` = backend URL
5. Deploy

See [frontend/README.md](frontend/README.md) for details.

## 🔧 Backend — File Processing API

Node.js + Express backend with distributed job processing via BullMQ.

### Key Endpoints
- `POST /api/upload` — Upload PDF/TXT file, start processing
- `GET /api/jobs/:jobId/status` — Check job progress
- `GET /api/jobs/:jobId/result` — Retrieve processing result
- `POST /api/interest` — Register user interest (frontend integration)

### Architecture
- **Express.js** — HTTP API server
- **BullMQ** — Redis-backed job queue
- **Prisma ORM** — PostgreSQL database
- **Workers** — Standalone BullMQ worker process
- **File Processing** — PDF extraction (pdf-parse), TXT reading, keyword analysis

### Processing Flow
1. File upload → stored on disk
2. Job created (PENDING status)
3. Enqueued to processing queue
4. Worker picks up job (concurrency: 3)
5. Extracts text (PDF/TXT)
6. Counts words, paragraphs
7. Extracts top 10 keywords
8. Stores result
9. Job marked COMPLETED
10. On error: automatic retry (max 3 attempts)

### Build & Deploy

**Local production build:**
\`\`\`bash
cd backend
npm run build
npm start
# In another terminal:
npm run worker
\`\`\`

**Deploy to Render.com:**
1. Push backend/ to GitHub
2. New Web Service on render.com
3. Build: `npm run build`
4. Start: `npm start`
5. Env vars: DATABASE_URL, REDIS_URL, PORT
6. Deploy

See [backend/README.md](backend/README.md) for details.

## 🗄️ Database Schema

### User
- Stores name, email, file uploads

### File
- Links users to uploaded files on disk

### Job
- Tracks processing status (PENDING → PROCESSING → COMPLETED)
- Stores progress (0–100)
- Auto-retries on failure

### Result
- Stores processing results: word count, paragraphs, keywords

## 🔐 Security & Validation
- File type whitelist (PDF, TXT only)
- 10 MB file size limit
- Express CORS enabled (all origins in dev)
- Input validation on all endpoints
- TypeScript strict mode throughout

## 📊 Brand Alignment
- **Primary color:** Teal `#00C9A7` (matches SniperThink logo)
- **Dark background:** `#0A0A0A` (matches website)
- **Typography:** Space Grotesk (headings) + Inter (body)
- **Tone:** "Clarity, not chaos" — precision-focused messaging

## 🛠️ Development Commands

### Frontend
\`\`\`bash
cd frontend
npm run dev           # Start dev server
npm run build         # Production build
npm run type-check    # TypeScript check
npm run preview       # Preview production build
\`\`\`

### Backend
\`\`\`bash
cd backend
npm run dev           # Start server
npm run dev:worker    # Start worker
npm run build         # Compile TypeScript
npm start             # Run compiled server
npm run worker        # Run compiled worker
npm run prisma:migrate  # Run migrations
\`\`\`

## 🚢 Full Stack Deployment

### Prerequisites
- GitHub repository (both frontend/ and backend/ folders)
- Vercel account (frontend)
- Render.com account (backend)
- PostgreSQL database (cloud or local)
- Redis instance (cloud or local)

### Step-by-step
1. **Deploy Backend to Render:**
   - Create web service
   - PostgreSQL + Redis URLs in env vars
   - Note the backend URL

2. **Deploy Frontend to Vercel:**
   - Create project (auto-detect Vite)
   - Set `VITE_API_URL` = Render backend URL
   - Deploy

3. **Test Integration:**
   - Open frontend URL
   - Click "Get a Demo" button
   - Fill form and submit
   - Backend receives interest registration

## 📖 Documentation

- [frontend/README.md](frontend/README.md) — Frontend setup, deployment, features
- [frontend/ARCHITECTURE.md](frontend/ARCHITECTURE.md) — Frontend architecture decisions, animation logic, state management
- [backend/README.md](backend/README.md) — Backend API, setup, database schema

## 💪 Production Checklist

- [ ] Database backups configured
- [ ] Redis persistence enabled
- [ ] Error monitoring (Sentry, LogRocket, etc.)
- [ ] API rate limiting added
- [ ] CORS configured for specific origins
- [ ] Environment variables encrypted
- [ ] SSL certificates configured
- [ ] Database migrations versioned
- [ ] Worker auto-restart configured (systemd, PM2, etc.)
- [ ] Logs aggregated (CloudWatch, Datadog, etc.)

## 🎓 Learning Resources

- React patterns: https://react.dev
- Framer Motion: https://www.framer.com/motion/
- BullMQ docs: https://docs.bullmq.io
- Prisma ORM: https://www.prisma.io/docs
- Vite guide: https://vitejs.dev/guide/

## 📝 Notes

- All code is TypeScript with strict mode
- No placeholder comments — all files complete and production-ready
- Follows RESTful API conventions
- Component-based architecture (frontend)
- Separation of concerns (controllers, services, routes in backend)
- Git initialized with first commit including all files

## 📧 Support

For questions or issues, refer to the individual README files in frontend/ and backend/ directories.

---

**Built with ❤️ for SniperThink**
