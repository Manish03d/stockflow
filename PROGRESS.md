# StockFlow — Project Progress

## Completed Phases

- **Phase 0 — Foundation** (`v0.0.0`): Monorepo (`npm workspaces`), TypeScript strict base config, ESLint v9 flat config, Prettier (`endOfLine: auto`), Husky + lint-staged pre-commit hook, Docker Compose (PostgreSQL 16 + Redis 7), `.env.example`, `README.md`, `PROGRESS.md`, minimal `@stockflow/api` (`/health`) and `@stockflow/web` scaffolds with passing unit/API tests, and Git `main` + `develop` initialization.

## Current Phase

- **Ready for Phase 1 — Database**

## Architecture & Decisions

- **Workspace root**: Initialized directly in `d:\Ecommerce` (the active workspace directory) as an `npm workspaces` monorepo (`apps/api`, `apps/web`).
- **TypeScript module setup**: Root `tsconfig.base.json` enforces strict typechecking (`strict: true`, `noUncheckedIndexedAccess: true`). `apps/api` compiles to `CommonJS`/`Node` for seamless Jest + Supertest + Prisma compatibility; `apps/web` uses `ESNext`/`Bundler` for Vite.
- **ESLint v9 Flat Config**: Configured `eslint.config.mjs` with `typescript-eslint`, React Hooks/Refresh rules for `apps/web`, Node globals for `apps/api`, and `eslint-config-prettier`.
- **Jest Config**: Used `apps/api/jest.config.cjs` so Jest runs directly with `ts-jest` without requiring `ts-node`.

## Known Issues / Notes

- **Docker CLI**: `docker` was not found on `PATH` in this terminal environment. `docker-compose.yml` is ready, and Docker Desktop needs to be installed / on `PATH` (or local/cloud Postgres & Redis URLs provided in `.env`) before running `docker compose up -d` and Phase 1 database migrations.

## Next Steps

- **Phase 1 — Database**: Full Prisma schema (`schema.prisma`), migrations, indexes (including `pg_trgm` / search indexes), and comprehensive seed script (12 categories + sub-categories, 15 brands, 80+ products with variants & images, 3 sellers, 1 admin, 10 customers, reviews, coupons, banners, pincode zones).
