# StockFlow

**Smart Inventory & E-Commerce Platform** built for the Indian market (INR pricing, GST breakdown, pincode-based delivery promises, UPI/Razorpay, and Cash on Delivery).

## Tech Stack

- **Frontend (`apps/web`)**: React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, TanStack Query, Zustand, React Hook Form + Zod, Recharts, Lucide Icons
- **Backend (`apps/api`)**: Node.js, Express, TypeScript, Prisma ORM, PostgreSQL, Redis (`ioredis`), Zod, JWT, Pino, Swagger
- **Infrastructure & Quality**: Docker Compose (PostgreSQL 16 + Redis 7), Jest + Supertest, Vitest + React Testing Library, ESLint, Prettier, Husky + lint-staged

## Quick Start

1. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
2. Start PostgreSQL and Redis:
   ```bash
   docker compose up -d
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run development servers:
   ```bash
   npm run dev
   ```
5. Run checks:
   ```bash
   npm run typecheck
   npm run lint
   npm run format:check
   npm test
   ```
