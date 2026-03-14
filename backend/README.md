# SniperThink Backend — Distributed File Processing System

A production-ready Node.js + Express backend for processing PDF and TXT files using BullMQ job queues with PostgreSQL and Redis.

## Tech Stack
- **Runtime:** Node.js 18+, Express.js, TypeScript (strict mode)
- **Queue:** BullMQ (Redis-backed job queue)
- **Database:** PostgreSQL with Prisma ORM
- **File Processing:** multer (upload), pdf-parse (PDF extraction)
- **Cache/Broker:** Redis (ioredis)

## Prerequisites
- Node.js 18+
- PostgreSQL 12+ (local or remote)
- Redis 6+ (local or remote)
- npm or yarn

## Local Setup

### 1. Clone and Install
\`\`\`bash
git clone <repo-url>
cd backend
npm install
\`\`\`

### 2. Environment Configuration
\`\`\`bash
cp .env.example .env
\`\`\`

Edit `.env`:
\`\`\`
DATABASE_URL=postgresql://user:password@localhost:5432/sniperthink
REDIS_URL=redis://localhost:6379
PORT=5000
MAX_FILE_SIZE_MB=10
\`\`\`

### 3. Database Setup
\`\`\`bash
npm run prisma:migrate
npx prisma generate
\`\`\`

### 4. Build and Run

**Development mode** (server only):
\`\`\`bash
npm run dev
\`\`\`
Server runs on http://localhost:5000

**Development mode** (worker in separate terminal):
\`\`\`bash
npm run dev:worker
\`\`\`

**Production build**:
\`\`\`bash
npm run build
npm start
\`\`\`

**Production worker** (separate terminal):
\`\`\`bash
npm run worker
\`\`\`

## API Endpoints

### POST /api/upload
Upload a PDF or TXT file and start processing.

**Request:**
\`\`\`bash
curl -X POST http://localhost:5000/api/upload \\
  -F "file=@document.pdf" \\
  -F "name=John Doe" \\
  -F "email=john@example.com"
\`\`\`

**Response:**
\`\`\`json
{
  "message": "File uploaded successfully",
  "jobId": 1
}
\`\`\`

### GET /api/jobs/:jobId/status
Check the processing status of a job.

**Request:**
\`\`\`bash
curl http://localhost:5000/api/jobs/1/status
\`\`\`

**Response:**
\`\`\`json
{
  "jobId": "1",
  "status": "PROCESSING",
  "progress": 60
}
\`\`\`

**Status values:** PENDING, PROCESSING, COMPLETED, FAILED

### GET /api/jobs/:jobId/result
Retrieve the processing result once completed.

**Request:**
\`\`\`bash
curl http://localhost:5000/api/jobs/1/result
\`\`\`

**Response (completed):**
\`\`\`json
{
  "jobId": "1",
  "wordCount": 1250,
  "paragraphCount": 42,
  "topKeywords": ["data", "system", "analysis", "engine", "intelligence", ...]
}
\`\`\`

**Response (not completed):**
\`\`\`json
{
  "message": "Job not yet completed",
  "status": "PROCESSING"
}
\`\`\`

### POST /api/interest
Register user interest (for SniperThink strategy flow frontend).

**Request:**
\`\`\`bash
curl -X POST http://localhost:5000/api/interest \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "selectedStep": "Connect & Analyze"
  }'
\`\`\`

**Response:**
\`\`\`json
{
  "message": "Interest registered successfully"
}
\`\`\`

## Architecture

### Request Flow
1. User uploads file via `POST /api/upload`
2. File is saved to `./uploads/` directory
3. User and File records created in PostgreSQL
4. Job record created with status PENDING
5. Job is enqueued to BullMQ "file-processing" queue
6. Server responds with jobId

### Worker Flow
1. Worker picks up job from queue (concurrency: 3)
2. Updates Job status → PROCESSING, progress → 10%
3. Reads file from disk
4. If PDF: extracts text via pdf-parse
   If TXT: reads UTF-8 text
5. Updates progress → 40%
6. Counts words and paragraphs
7. Updates progress → 70%
8. Extracts top 10 keywords (excluding stopwords)
9. Updates progress → 90%
10. Stores Result record in database
11. Updates Job status → COMPLETED, progress → 100%
12. On error: updates Job status → FAILED and retries (max 3 attempts)

### Retry Strategy
- Failed jobs are automatically retried up to 3 times
- Exponential backoff: 2 seconds, 4 seconds, 8 seconds

## Database Schema

### User
- `id` (PK)
- `name` (string)
- `email` (string, unique)
- `files` (relation to File)
- `createdAt` (timestamp)

### File
- `id` (PK)
- `userId` (FK)
- `filePath` (string, disk path)
- `fileName` (string, original filename)
- `uploadedAt` (timestamp)
- `job` (one-to-one relation to Job)

### Job
- `id` (PK)
- `fileId` (FK, unique)
- `status` (enum: PENDING, PROCESSING, COMPLETED, FAILED)
- `progress` (0–100)
- `retries` (counter)
- `createdAt` (timestamp)
- `result` (one-to-one relation to Result)

### Result
- `id` (PK)
- `jobId` (FK, unique)
- `wordCount` (integer)
- `paragraphCount` (integer)
- `keywords` (array of strings)

## File Limits
- **Max file size:** 10 MB
- **Allowed types:** PDF (`application/pdf`), TXT (`text/plain`)
- **Storage location:** `./uploads/` (relative to backend root)

## Error Handling
- All endpoints return `{ "error": "message" }` on failure
- Validation errors return 400 Bad Request
- Not found errors return 404 Not Found
- Server errors return 500 Internal Server Error
- Global error handler logs all errors to console

## CORS & Security
- CORS enabled for all origins in development
- File type validation in multer (whitelist)
- File size limit enforced by multer
- Input validation on all endpoints

## TypeScript Strict Mode
- All variables, parameters, return types explicitly typed
- No implicit any
- Proper error handling with type guards
- Enum for job statuses (type-safe)

## Development Commands
| Command | Description |
|---|---|
| `npm run dev` | Start server (ts-node) |
| `npm run dev:worker` | Start worker (ts-node) |
| `npm run build` | Compile TypeScript to dist/ |
| `npm start` | Run compiled server |
| `npm run worker` | Run compiled worker |
| `npm run prisma:generate` | Generate Prisma client |
| `npm run prisma:migrate` | Create and apply migrations |

## Troubleshooting

### PostgreSQL Connection Failed
Check DATABASE_URL is correct and PostgreSQL is running:
\`\`\`bash
psql postgres://user:password@localhost:5432/sniperthink
\`\`\`

### Redis Connection Failed
Check REDIS_URL and Redis is running:
\`\`\`bash
redis-cli ping
\`\`\`

### Jobs Not Processing
Ensure worker is running in a separate terminal:
\`\`\`bash
npm run dev:worker
\`\`\`

### Upload Fails
- Check uploads/ directory exists and is writable
- Check file is PDF or TXT and under 10 MB
- Check name and email fields are provided

## Deployment

### Backend on Render.com
1. Push backend/ to GitHub
2. New Web Service on render.com
3. **Build command:** `npm run build`
4. **Start command:** `npm start`
5. **Environment variables:** DATABASE_URL, REDIS_URL, PORT
6. Deploy

### Frontend Integration
Set frontend `VITE_API_URL` to the deployed backend URL in Vercel environment variables.
