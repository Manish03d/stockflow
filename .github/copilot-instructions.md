Project: StockFlow (npm workspaces monorepo: apps/api, apps/web).
Stack: Node.js, Express, TypeScript, Prisma 6 + local PostgreSQL 18, Zod, JWT, bcryptjs, Jest + Supertest. Docker is NOT installed. Redis is not set up yet.
Rules:

- Work one phase at a time. Show a short plan first and wait for my approval.
- Money is in paise (integers). Never use floats.
- Never commit .env or any secret. Check git status before committing.
- Git: branch from develop as feat/<name>, Conventional Commits, no force push, merge with --no-ff.
- Run npm run typecheck and tests before every commit.
- Read docs/MASTER_PROMPT.md sections 4, 7, 8, 11 and 12 only when needed. Update PROGRESS.md after each phase.
- The .env is in the project root. Prisma loads it through apps/api/prisma.config.ts.
