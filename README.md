# Uptime Monitor

A production-style uptime monitoring app (à la Better Uptime / Pingdom), built as
a portfolio project.

## Architecture

This is an npm-workspaces monorepo with three packages:

- **`apps/web`** — Next.js (App Router, TypeScript, Tailwind) app. Handles auth,
  the private dashboard, monitor CRUD, and public status pages. Reads/writes
  Postgres via Prisma; only talks to Redis to manage job scheduling metadata.
- **`apps/worker`** — Standalone Node.js process. Consumes scheduled jobs from
  Redis/BullMQ, performs the actual HTTP health checks, writes results to
  Postgres, and manages incident state. Deployed independently (Render
  Background Worker) from the web app (Vercel).
- **`packages/db`** — Shared Prisma schema and generated client, imported by
  both `apps/web` and `apps/worker` as `@uptime-monitor/db`, so both processes
  use the exact same types for the database.

```
Next.js (apps/web) ──────► PostgreSQL (Neon)
        │                        ▲
        ▼                        │
   Redis/BullMQ ──────► Worker (apps/worker) ──► monitored URLs
     (Upstash)
```

## Status

🚧 Under active development. See commit history / project phases:

- [x] Phase 1 — Project setup
- [ ] Phase 2 — Database + Prisma
- [ ] Phase 3 — Authentication
- [ ] Phase 4 — Monitor CRUD
- [ ] Phase 5 — Monitoring worker
- [ ] Phase 6 — Redis + BullMQ scheduling
- [ ] Phase 7 — Check history
- [ ] Phase 8 — Uptime/response-time analytics
- [ ] Phase 9 — Incident detection
- [ ] Phase 10 — Dashboard + graphs
- [ ] Phase 11 — Public status pages
- [ ] Phase 12 — Security/error handling
- [ ] Phase 13 — Deployment
- [ ] Phase 14 — Testing + polish

## Development

```bash
npm install          # installs all workspaces from the root
npm run dev:web       # start the Next.js app (localhost:3000)
npm run dev:worker    # start the worker process
```

Database commands (added in Phase 2):

```bash
npm run db:generate   # generate the Prisma client
npm run db:migrate    # run migrations
npm run db:studio     # open Prisma Studio
```
