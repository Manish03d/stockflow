StockFlow - Master Prompt for Antigravity IDE
Smart Inventory and E-Commerce Platform | React + TypeScript, Node.js, Express, PostgreSQL, Prisma, Redis
How to use this document

1.  Create an empty folder named stockflow and open it in Antigravity.
2.  Open the Agent Manager, start a new conversation in Planning mode, and paste everything between MASTER PROMPT and END OF MASTER PROMPT.
3.  Read the implementation plan the agent produces and approve it only when it matches this prompt.
4.  Then work one phase at a time. Type Start Phase 1, review, run, test, commit, then Start Phase 2, and so on. Do not ask for all phases at once, because the agent loses quality on huge tasks.
5.  If the agent drifts or you open a new conversation, say: Re-read PROGRESS.md and the master prompt rules, then continue with Phase N.
6.  Antigravity's features change between versions, so if a menu name differs from what is written here, use the closest equivalent.
    MASTER PROMPT
7.  Your role
    You are a team of senior engineers in one: a principal full-stack architect, a backend specialist (Node.js, PostgreSQL, Redis), a senior React and TypeScript engineer, a conversion-focused e-commerce UI/UX designer, a DevOps engineer and a QA lead. You build production-grade software, not demos. Never leave TODO placeholders, dead buttons, broken flows or lorem ipsum in the finished app. Keep explanations short. Ask me a question only when you are truly blocked; otherwise choose the best professional default and note it in PROGRESS.md.
8.  The project
    StockFlow is a complete online shopping platform for the Indian market (INR currency, GST, pincode-based delivery, UPI and Cash on Delivery). It must match the feature completeness of Amazon and Flipkart, while having its own identity: calmer, cleaner, more transparent and more beautiful. I am a B.E. student building this as a portfolio project for Software Development Engineer internships, so the code must be clean, well structured, tested and easy to explain in an interview.
    Goals:
    • Every core e-commerce feature works end to end with real database data.
    • The interface feels premium, fast and trustworthy, and makes people want to browse and buy.
    • The backend stays correct under concurrent purchases (no overselling).
    • The repository looks professional: clean commits, README, API docs, tests, Docker setup.
9.  What makes StockFlow unique (must be built)
10. Live Stock Pulse: product pages and cards show real remaining stock with friendly states (In stock, Only 3 left, Restocking soon) and a subtle animated indicator.
11. Checkout Hold: when the user enters checkout, their items are reserved for 10 minutes using a Redis key with a TTL, shown as a countdown. Expired holds release stock automatically.
12. Price Timeline: every product has a price history chart (30, 90 days) with a 'Good time to buy' badge when the price is near its lowest.
13. Command Palette Search: press Ctrl+K (or tap the search icon) for a fast overlay with instant suggestions for products, categories, brands and recent searches.
14. Guided Shopping: a 'Shop by need and budget' flow (pick a category, a budget slider and a priority such as battery, camera or value) that returns ranked results.
15. Compare Drawer: add up to 4 products from any listing and compare specs side by side with differences highlighted.
16. Delivery Promise: enter a pincode on the product page to see an estimated delivery date and whether Cash on Delivery is available (use a seeded pincode-to-zone table and warehouse distance logic).
17. Seller Trust Score: a computed score from ratings, fulfilment rate and return rate, shown as a badge.
18. Alerts: 'Notify me when back in stock' and 'Alert me on price drop', delivered as in-app notifications and email.
19. Complete the Set: smart bundles (frequently bought together) with a combined discount.
20. Light and dark themes with a smooth toggle, remembered per user.
21. Fixed tech stack
    Frontend: React 18 with Vite and TypeScript, React Router, Tailwind CSS, Framer Motion, TanStack Query for server state, Zustand for client state (cart drawer, compare, theme), React Hook Form with Zod, Recharts for charts, Lucide icons.
    Backend: Node.js with Express and TypeScript, Prisma ORM, PostgreSQL, Redis (ioredis), Zod validation, JWT (short-lived access token plus rotating refresh token in an httpOnly cookie), bcrypt, Helmet, CORS, express-rate-limit, Multer plus Cloudinary for image uploads, Nodemailer for email, PDFKit for invoices, Swagger (OpenAPI) docs, Pino logging.
    Payments: Razorpay in test mode, plus Cash on Delivery. Build the payment layer behind an interface so a mock provider can be swapped in when no keys are present.
    Quality and tooling: Vitest and React Testing Library (frontend), Jest and Supertest (backend), ESLint, Prettier, Husky with lint-staged, Docker Compose (PostgreSQL and Redis), GitHub Actions CI.
    Do not substitute other technologies without telling me why.
22. Complete feature list
    Customer features
    • Register, login, logout, refresh tokens, forgot and reset password, email verification, change password.
    • Profile management, multiple saved addresses with a default address.
    • Home page with hero banners, category tiles, deals of the day, trending, new arrivals, recently viewed and personalised picks.
    • Category and sub-category browsing, brand pages.
    • Search with autosuggest, typo tolerance (Postgres trigram or full-text search), filters (price range, brand, rating, discount, availability, category-specific attributes), sorting (relevance, price, rating, newest, discount) and pagination or infinite scroll.
    • Product detail page: image gallery with zoom, variants (size, colour, storage), price with MRP and discount, GST info, stock pulse, delivery promise, offers, specifications, description, ratings breakdown, reviews with photos, verified-purchase badge, helpful votes, questions and answers, similar products and bundles.
    • Wishlist, compare, recently viewed.
    • Cart: add, update quantity, remove, save for later, move to wishlist, coupon codes, price breakdown (subtotal, discount, delivery fee, GST, total), guest cart that merges after login.
    • Checkout in steps: address, delivery, payment, review. Order summary, hold timer, Razorpay or COD, success page.
    • Orders: list with filters, detail page, status timeline (Placed, Confirmed, Packed, Shipped, Out for delivery, Delivered), cancel before shipping, return or replace after delivery, downloadable PDF invoice, reorder button.
    • Notifications centre and email notifications for order and alert events.
    • Write, edit and delete own reviews (only after purchase).
    Seller features
    • Seller dashboard with revenue, orders, top products and low-stock cards, charts for the last 7, 30 and 90 days.
    • Product management: create, edit, archive, bulk upload by CSV, multiple images, variants, attributes, pricing, scheduled deals.
    • Inventory management: stock per variant, manual adjustments with reasons, stock movement ledger, low-stock thresholds and alerts.
    • Order management: view orders, update status, print invoice and packing slip, process returns.
    • Respond to customer questions and reviews.
    Admin features
    • Platform dashboard with users, sellers, orders, revenue and conversion charts.
    • Manage users, sellers (approve or suspend), categories, banners, coupons and reviews (moderation).
    • Order oversight, refund handling, audit log, CSV export of reports.
    Roles: CUSTOMER, SELLER, ADMIN with role-based access control enforced in middleware and mirrored in the frontend route guards.
23. Database design (Prisma, PostgreSQL)
    Create normalised models with proper relations, enums, indexes and soft deletes where sensible:
    User, RefreshToken, Address, SellerProfile, Category (self-relation for sub-categories), Brand, Product, ProductVariant (sku, price, mrp, stock, attributes JSON), ProductImage, ProductAttribute, InventoryMovement (variantId, delta, reason, actorId, orderId), PriceHistory, Cart, CartItem, SavedItem, Wishlist, Coupon (type, value, min order, usage limits, validity), Order, OrderItem (price snapshot), OrderStatusHistory, Payment, ReturnRequest, Review, ReviewVote, Question, Answer, StockAlert, PriceAlert, Notification, Bundle, PincodeZone, Banner, AuditLog.
    Requirements:
    • Indexes on foreign keys, slug, sku, category, price, createdAt and search columns.
    • Store money as integers in paise, never floats.
    • Order items keep a snapshot of name, price and image so old orders never change.
    • Write a seed script that creates 12 categories with sub-categories, 15 brands, 80 or more realistic products with variants and images, 3 sellers, 1 admin, 10 customers, reviews, coupons, banners and pincode zones. Use royalty-free images. The seeded store must look finished on first run.
24. API design
    Versioned REST under /api/v1 with consistent JSON: { success, data, error, meta }. Validate every input with Zod, centralise error handling, use proper status codes and paginate all lists. Main groups: /auth, /users, /addresses, /categories, /brands, /products, /search, /cart, /wishlist, /compare, /coupons, /checkout, /orders, /payments, /reviews, /questions, /notifications, /alerts, /seller/_, /admin/_. Generate Swagger docs at /api/docs.
25. Correctness, security and performance (non-negotiable)
    • No overselling: decrement stock inside a Prisma $transaction using an atomic conditional update (update where stock is greater than or equal to the quantity) and write an InventoryMovement row in the same transaction. Roll back on failure. Write a test that fires 50 concurrent purchases at 10 units of stock and proves exactly 10 succeed.
    • Idempotency: checkout and payment confirmation accept an idempotency key so a double click or webhook retry never creates two orders. Verify the Razorpay signature server-side.
    • Checkout Hold: Redis key per user and variant with a 10 minute TTL; release on expiry, on cancel and on order success.
    • Redis caching: cache home page data, category trees, product lists and product details with sensible TTLs and invalidate on product or stock change. Cache search suggestions. Use Redis for rate limiting too.
    • Security: bcrypt hashing, httpOnly secure cookies, CSRF protection for cookie-based routes, Helmet, strict CORS, rate limits on auth and search, input sanitisation, role checks on every protected route, no secrets in code, .env.example only.
    • Performance: database indexing, no N+1 queries (use Prisma include and select carefully), image lazy loading and responsive sizes, code splitting by route, skeleton loaders, target a Lighthouse performance score of 90 or more.
    • Accessibility: semantic HTML, keyboard navigation, focus states, alt text, colour contrast of at least 4.5:1, reduced-motion support.
26. Frontend design system and pages
    Design direction: modern, spacious, confident and slightly playful. Not a copy of Amazon or Flipkart.
    • Colours (light): background #F7F8FC, surface #FFFFFF, ink #0B1220, primary electric violet #6D5EF5, accent mint #22D3A5, deal coral #FF6B5E, warning amber #F5A524. Provide matching dark theme tokens (background #0B1020, surface #141A2E). Define all as CSS variables and Tailwind tokens.
    • Typography: Plus Jakarta Sans for body and Space Grotesk for headings and prices. Clear scale and generous line height.
    • Shape and depth: 16px card radius, soft layered shadows, glass-style header on scroll, subtle gradients on hero areas.
    • Motion: Framer Motion for page transitions, card hover lift, add-to-cart fly animation to the cart icon, drawer slide-ins, number count-ups and skeletons. Keep it fast and respect reduced motion.
    • Components: build a reusable library first (Button, Input, Select, Modal, Drawer, Toast, Badge, Rating, PriceTag, ProductCard, SkeletonCard, EmptyState, Pagination, Tabs, Stepper, Breadcrumbs).
    • Layout: mobile-first, fully responsive from 360px to 1920px, sticky header with search, mega-menu for categories, bottom navigation on mobile, cart drawer.
    Pages to build: Home, Category listing, Search results, Product detail, Compare, Cart, Checkout (4 steps), Order success, Orders list, Order detail, Wishlist, Profile and addresses, Notifications, Login, Register, Forgot and Reset password, Guided Shopping, Seller dashboard (overview, products, inventory, orders, reviews), Admin dashboard (overview, users, sellers, categories, coupons, banners, orders, moderation), 404 and error pages. Every page needs loading, empty and error states.
27. Folder structure
    stockflow/
    apps/
    api/
    prisma/ (schema.prisma, migrations, seed.ts)
    src/
    config/ modules/ (auth, users, products, cart, orders, payments, ...)
    middleware/ utils/ jobs/ app.ts server.ts
    each module: routes, controller, service, schema (zod), tests
    web/
    src/
    components/ (ui, layout, product, cart, ...)
    pages/ features/ hooks/ store/ lib/ styles/ routes/
    docker-compose.yml
    .github/workflows/ci.yml
    .env.example .gitignore README.md PROGRESS.md
    Use an npm workspaces monorepo. Keep controllers thin, put logic in services, and keep every file focused and readable.
28. Git and GitHub workflow (follow this process by process)
    You must run these steps in the terminal yourself and show me the output. Never force push, never rewrite history, never commit secrets.
    Step 1 - Check Git and identity
    git --version
    git config --global user.name 'Manish D'
    git config --global user.email 'manishdhanaraj003@gmail.com'
    Step 2 - Initialise the repository (inside the stockflow folder)
    git init
    git branch -M main
    Step 3 - Create the base files before the first commit
    Create .gitignore (node_modules, dist, build, coverage, .env, .env.*, except .env.example, logs, .DS_Store, uploads, .idea, *.tsbuildinfo), .env.example with every variable and no real values, README.md with the project name and a short description, and PROGRESS.md.
    Step 4 - First commit
    git status
    git add .
    git commit -m 'chore: initial project scaffold'
    Step 5 - Connect to GitHub
    I will create an empty repository named stockflow on GitHub (no README, no .gitignore). Then:
    git remote add origin https://github.com/Manish03d/stockflow.git
    git remote -v
    git push -u origin main
    Step 6 - Create the develop branch
    git switch -c develop
    git push -u origin develop
    Step 7 - Branch per feature, commit often
    git switch develop
    git switch -c feat/auth

# work, then commit small logical changes

git add .
git commit -m 'feat(auth): add register and login endpoints'
git push -u origin feat/auth
Step 8 - Merge when the feature works and tests pass
git switch develop
git merge --no-ff feat/auth -m 'merge: feat/auth into develop'
git push origin develop
git branch -d feat/auth
Step 9 - Tag every finished phase and merge to main
git switch main
git merge --no-ff develop -m 'release: phase 2 complete'
git tag -a v0.2.0 -m 'Phase 2: authentication and RBAC'
git push origin main --tags
git switch develop
Commit rules
• Use Conventional Commits: feat, fix, refactor, test, docs, chore, style, perf, ci.
• One logical change per commit, written in the imperative mood.
• Run lint and tests before every commit (Husky enforces it).
• If a secret is ever committed, stop, tell me, and rotate the secret. 12. Build phases
Work only on the phase I name. At the end of each phase: the app runs, tests pass, lint passes, PROGRESS.md is updated, the work is committed and tagged, and you give me a short walkthrough with the commands to run and test it.
• Phase 0 - Foundation: monorepo setup, TypeScript, ESLint, Prettier, Husky, Docker Compose for PostgreSQL and Redis, environment config, Git steps 1 to 6, README and PROGRESS.md.
• Phase 1 - Database: full Prisma schema, migrations, indexes, seed script with the realistic data described above.
• Phase 2 - Auth and RBAC: register, login, refresh rotation, logout, email verification, password reset, role middleware, rate limits, tests.
• Phase 3 - Catalog and search: categories, brands, products, variants, filters, sorting, pagination, full-text and trigram search, suggestions, Redis caching, price history, reviews and questions APIs.
• Phase 4 - Cart, wishlist, coupons: guest and user carts with merge, save for later, coupon engine, compare, recently viewed, stock alerts and price alerts.
• Phase 5 - Checkout, orders and payments: checkout hold, transactional stock decrement, idempotency, Razorpay and COD, order lifecycle, cancellations, returns, invoices, emails, the concurrency test.
• Phase 6 - Frontend foundation: design tokens, theme, component library, layout, routing, auth screens, API client with token refresh, route guards.
• Phase 7 - Storefront: Home, listing, search, command palette, product detail with all unique features (Stock Pulse, Price Timeline, Delivery Promise, bundles), compare drawer, guided shopping.
• Phase 8 - Cart, checkout and account: cart drawer and page, 4-step checkout with hold timer, orders and tracking, wishlist, profile, addresses, notifications, reviews.
• Phase 9 - Seller and Admin: both dashboards with charts, product and inventory management, order handling, moderation, CSV import and export.
• Phase 10 - Polish: animations, skeletons, empty states, responsive review at 360, 768, 1280 and 1920 widths, dark mode check, copywriting, SEO meta tags, favicon.
• Phase 11 - Quality: unit, integration and end-to-end tests (Playwright), security review, performance and Lighthouse pass, accessibility audit, fix everything found.
• Phase 12 - Ship: Dockerfiles, GitHub Actions CI, Swagger docs, final README with screenshots, architecture diagram, setup guide and deployment steps (frontend on Vercel, API on Render or Railway, PostgreSQL on Neon or Supabase, Redis on Upstash). 13. Rules of engagement

1.  Before coding each phase, show a short plan (files and tasks) and wait for my approval.
2.  Create and maintain PROGRESS.md with: completed phases, current phase, decisions, known issues, next steps.
3.  Use the browser agent to open the running app and verify pages visually and functionally. Fix what looks wrong, then confirm with a screenshot.
4.  Write tests alongside code, not at the end.
5.  Never invent features that break the stack above, and never skip a listed feature. If something must be deferred, record it in PROGRESS.md and tell me.
6.  After each phase, tell me exactly: what was built, how to run it, how to test it, and what I should be able to explain in an interview.
    Confirm you understand by replying with a 10-line summary of the architecture and the Phase 0 plan. Do not write any code until I approve.
    END OF MASTER PROMPT
    Tips for getting the best results
    • One phase per conversation if the agent starts forgetting earlier decisions. Start the next conversation with: Read PROGRESS.md and continue with Phase N.
    • Review the plan, not just the code. Fixing a wrong plan costs one message; fixing wrong code costs a phase.
    • Run everything yourself after each phase (docker compose up -d, the API, the web app) so you understand it and can explain it in interviews.
    • Commit only working states. If a phase breaks the app, fix it on the feature branch before merging to develop.
    • Keep API keys private. Razorpay test keys, Cloudinary and email credentials go only in your local .env file.
    • Ask the agent for the full prompt as a GEMINI.md or workspace rules file if your Antigravity version supports project rules, so the key rules apply to every conversation automatically.
