# KRM Group — Official Website (`KRM Technologies & Ventures`)

Modern, high-performance corporate & engineering portfolio website built with **React 19 + TypeScript + Vite + Tailwind CSS v4**, powered by **MongoDB Atlas + Express / Vercel Serverless API**.

## Environment Setup

Copy `.env.example` to `.env` and set your MongoDB Atlas connection string:

```env
MONGODB_URI="mongodb+srv://<db_username>:<db_password>@cluster0.foccf57.mongodb.net/?compressors=zlib"
MONGODB_DB_NAME="krm_group"
PORT=5000
ADMIN_EMAIL="krmgroup.sl@gmail.com"
ADMIN_PASSWORD="KrmAdmin@2026"
ADMIN_JWT_SECRET="replace-with-a-random-32-char-secret"
```

## Admin Control Panel (`/admin`)

Navigate directly to `/admin` (hidden from public site navigation) to sign in and manage:
- **Dashboard Overview** — Real-time MongoDB counts & recent client inquiries
- **Client Inquiries** — Status workflow (`New`, `In Progress`, `Replied`, `Archived`), internal admin notes & 1-click Email/WhatsApp replies
- **Portfolio Projects** — Add, edit, reorder, or delete projects with live UI card preview & direct screenshot upload
- **KRM Group Ventures** — Manage flagship & upcoming KRM Group subsidiaries
- **Tech Services** — Edit KRM Technologies engineering solutions & deliverables
- **Site & Contact Info** — Live updates to hotline, WhatsApp, email, office address, Hero copy, stats & social links
- **Account Security** — Change admin email & password directly from the dashboard

## Quick Start

```bash
# Seed initial Portfolio Projects & KRM Ventures into MongoDB Atlas
npm run db:seed

# Start full-stack local dev server (Frontend + /api routes on Vite)
npm run dev

# Build production bundle
npm run build

# Run standalone Node/Express server (serves API + built dist/)
npm start
```

## MongoDB Collections & API Endpoints

Database (`krm_group`):
- **`projects`** — Portfolio projects (`GET /api/projects`)
- **`ventures`** — KRM Group divisions & roadmap ventures (`GET /api/ventures`)
- **`inquiries`** — Contact / Project Brief submissions (`POST /api/inquiries`)
- Combined initial load: `GET /api/site-content`
- Health & count check: `GET /api/health`

To update seed data in [`server/seedData.js`](./server/seedData.js) and push changes to MongoDB without deleting inquiries:

```bash
npm run db:sync
```

## Deployment

- **Vercel**: Ready out of the box via [`api/index.js`](./api/index.js) and [`vercel.json`](./vercel.json). Add `MONGODB_URI` and `MONGODB_DB_NAME` in Vercel Project Environment Variables.
- **Render / Railway / VPS**: Build with `npm run build` and start with `npm start` (`node server/index.js`).

## Automatic GitHub Push (`kavindurishan/KRM_Group`)

1. **Automatic Push on Every Commit**: `.githooks/post-commit` is active (`core.hooksPath = .githooks`), so every `git commit` automatically pushes to `origin/main`.
2. **One-Command Stage + Commit + Push**:
   ```bash
   npm run push
   # or with a custom commit message:
   npm run push -- "feat: update portfolio projects"
   ```
3. **Live Background Auto-Push Watcher** (auto-commits & pushes saved edits after 8 seconds):
   ```bash
   npm run auto-push
   ```
