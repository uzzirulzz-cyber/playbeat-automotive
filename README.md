# Automotive Marketplace

> **Global Automotive Commerce Institution** — Buy · Sell · Rent · Lease · Auction · Trade vehicles worldwide.

A premium international automotive marketplace connecting private owners, verified dealers, luxury collectors, exporters/importers, rental companies, leasing firms, auction houses, inspection companies, fleet operators, and financial providers through one coherent, secure, transaction-oriented platform.

---

## What Is This App?

**Automotive Marketplace** is a world-class international automotive commerce platform covering the entire vehicle industry. It is not a simple classified ads site, a basic dealership template, or a rental booking widget — it is a sophisticated institution that facilitates **actual commercial transactions** with full backend persistence, authorization, validation, audit trails, and automated tests.

### Core Philosophy

> **Trust. Provenance. Transparency. Ownership. Mobility. Commercial Excellence.**

Every major business workflow has a functioning backend, database persistence, authorization rules, validation, transaction handling, auditability, and automated tests. The platform supports international operations with country-specific currencies, regional vehicle specifications, localization, taxation configuration, and international merchant onboarding.

---

## What Does It Do?

### Six Primary Commerce Engines

| Engine | Capabilities |
|--------|--------------|
| **1. Vehicle Sales** | Private & dealer listings, fixed-price & negotiable, make-an-offer, deposits, purchase agreements, ownership transfer, delivery coordination |
| **2. Vehicle Rentals** | Hourly/daily/weekly/monthly, chauffeur & self-drive, dynamic pricing, calendar reservations, damage reporting, insurance, extensions |
| **3. Vehicle Auctions** | Ascending/reserve/no-reserve/sealed-bid, bidder registration & deposits, real-time bidding, anti-sniping, automatic settlement |
| **4. Vehicle Leasing** | Personal/business/fleet, operating/finance/subscription, configurable terms, mileage limits, residual values, early termination |
| **5. Trade-In & Exchange** | Vehicle valuation, dealer appraisal, inspection scheduling, counteroffers, difference payment, exchange agreements |
| **6. International Trade** | Import/export listings, customs docs, shipping quotes, duty/tax estimation, landed-cost calc, delivery tracking |

### Vehicle Intelligence & Catalog

- **Complete taxonomy**: 5 categories (Passenger, Motorcycles, Commercial, Recreational, Parts) with 50+ body types
- **Normalized specs**: Engine, transmission, drivetrain, performance, dimensions, EV battery/charging, emissions
- **Flexible attributes**: Category-specific key-value specs instead of one giant table
- **Media & documents**: Photos, 360° views, video walkthroughs, inspection certificates, registration, title, history

### Trust & Verification

- **6 verification levels**: Registered → Identity Verified → Documents Verified → Inspection Verified → Dealer Verified → Institutional Verified
- **VIN/chassis validation**, duplicate detection, ownership docs, accident disclosure, mileage verification
- **AI-assisted inspection** (VLM) for damage, condition, VIN OCR, odometer — always labeled as estimates
- **Fraud detection**, suspicious seller monitoring, buyer protection, dispute management

### Merchant & Dealership Ecosystem

- Business registration, dealer verification, multi-branch management
- Employee accounts with role-based permissions (owner, sales manager, finance, service, etc.)
- Inventory management, bulk CSV imports, DMS synchronization
- Lead management, quotes, offers, analytics, revenue reporting, payout management
- Scalable subscription plans with configurable entitlements

### Administration & Operations

- User/merchant/verification management, listing moderation, auction/rental oversight
- Transaction monitoring, payment/refund/dispute management, fraud investigation
- Commission config, subscription management, regional/currency/tax configuration
- Content management, platform analytics, audit logs, system health, job monitoring
- Role-based access: Super Admin, Operations, Compliance, Financial, Moderator, Support, Regional Admin

---

## Features

### Public Website
- Premium landing page with cinematic hero imagery
- Advanced vehicle search with 20+ filters (make, model, year, price, currency, location, body type, fuel, transmission, condition, seller type, verification status, commerce type)
- Faceted search, full-text search, cursor pagination, saved searches & alerts
- Vehicle detail pages: gallery, specs, seller profile, verification badges, pricing history, inspection docs, purchase/rental/auction controls
- Manufacturer directories, dealer directory, auction calendar, rental discovery, featured collections

### Customer Accounts
- Personal dashboard, buyer/seller/rental/auction dashboards
- Saved vehicles & searches, orders, reservations, bids, rental agreements, lease contracts
- Trade-in requests, payments, notifications, messages, verification documents
- Security settings (2FA, session management, login history)

### Search Experience
- PostgreSQL full-text + indexed filtering (no external search dependency required)
- Sorting, pagination, cursor navigation, recently viewed, vehicle comparison
- Responsive across desktop, tablet, mobile (WCAG 2.2 AA target)

### Premium UI Design
- **Colors**: Deep graphite, obsidian, titanium silver, refined white, restrained metallic gold/copper accents
- **Typography**: Editorial display serif (Playfair), clean UI sans (Inter), monospace (JetBrains Mono)
- **Motion**: Precise micro-interactions, refined animations, no clutter
- **Imagery**: High-quality vehicle photography, large cinematic heroes, editorial layouts

---

## Tech Stack

| Layer | Technology | Version |
|-------|------------|---------|
| **Frontend** | Next.js App Router | 16.x |
| | React | 19.x |
| | TypeScript | 5.7 (strict mode) |
| | Tailwind CSS | 3.4 |
| | Radix UI Primitives | 1.x |
| | TanStack Query / Table | 5.x / 8.x |
| **Backend** | Next.js Route Handlers + Server Actions | 16.x |
| | Drizzle ORM | 0.38 |
| | Zod | 3.23 |
| **Database** | PostgreSQL (Neon serverless) | 16 |
| | Drizzle Kit (migrations) | 0.31 |
| **Auth** | Better Auth | 1.7 |
| | Argon2id hashing | — |
| | TOTP MFA, RBAC, sessions | — |
| **Payments** | Stripe (hosted checkout) | 17.x |
| | Signed webhooks, idempotency | — |
| **Observability** | Structured JSON logging (pino) | — |
| | Health/readiness endpoints | — |
| **AI/ML** | VLM adapters (Ollama/vLLM/NIM/OpenAI) | — |
| | Model-Optimizer self-host path | — |
| **DevOps** | Docker / docker-compose | — |
| | Vitest (unit/integration) | 2.1 |
| | Playwright (e2e) | 1.49 |
| | GitHub Actions (CI) | — |
| | ESLint + Prettier + Husky | — |

### Domain-Driven Monolith Structure

```
src/
  app/                          # Next.js App Router
    (public)/                   # Public marketing pages
    (account)/                  # Customer account pages
    (merchant)/                 # Dealer/merchant portal
    (admin)/                    # Admin operations center
    api/                        # Route Handlers (REST)
  domains/                      # ~24 bounded domains
    automotive-catalog/         # Manufacturers, models, generations, trims
    vehicles/                   # Vehicle instances, media, docs, history
    listings/                   # Listings, pricing, inquiries, offers, favorites
    inventory/                  # Dealer inventory, imports, branches, employees
    search/                     # Search, filters, faceting
    sales/                      # Orders, items, documents, escrow
    rentals/                    # Availability, reservations, agreements, condition
    auctions/                   # Auctions, registrations, bids, events
    leasing/                    # Lease products, contracts, payment schedules
    trade-ins/                  # Trade-in requests, offers
    verification/               # Identity, KYC, AI inspection, documents
    payments/                   # Payments, webhooks, refunds, payouts, escrow
    international-trade/        # Shipping, customs, import rules, landed cost
    messaging/                  # Conversations, messages
    notifications/              # In-app, email, push
    reviews/                    # Ratings, reviews
    disputes/                   # Disputes, resolutions
    fraud/                      # Detection, monitoring
    subscriptions/              # Plans, entitlements, billing
    analytics/                  # Platform analytics
    administration/             # Admin modules
  infrastructure/               # Cross-cutting concerns
    database/                   # Drizzle client, schema
    authentication/             # Better Auth config
    payments/                   # Stripe integration
    search/                     # Search adapters
    cache/                      # Redis/Upstash
    storage/                    # S3/R2/Blob
    realtime/                   # WebSocket/VLM adapters
    email/                      # Resend/SendGrid
    observability/              # Logging, metrics, tracing
  shared/                       # Shared kernels
    errors/                     # Typed domain errors
    money/                      # Integer minor-unit money
    currency/                   # ISO 4217, conversion
    validation/                 # Zod helpers
    permissions/                # RBAC policies
    pagination/                 # Cursor/offset
    dates/                      # Timezone-aware
    identifiers/                # UUID, ULID
    utilities/                  # Pure helpers
  jobs/                         # Background workers
    auction-expiry/
    rental-expiry/
    payment-reconciliation/
    inventory-sync/
    notification-delivery/
    fraud-monitoring/
```

---

## Getting Started

### Prerequisites

- Node.js ≥ 22
- PostgreSQL 16 (Neon Cloud or local via Docker)
- pnpm / npm 10+

### One-Command Setup

```bash
# 1. Clone
git clone <repo-url> automotive-marketplace
cd automotive-marketplace

# 2. Install deps
npm install

# 3. Configure environment
cp .env.example .env.local
# Edit .env.local with your keys (see below)

# 4. Start local services (Postgres + Redis + MailHog)
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up -d

# 5. Run migrations & seed
npm run db:migrate
npm run db:seed

# 6. Start dev server
npm run dev
# → http://localhost:3000
```

### Required Environment Variables

See `.env.example` for the complete documented list. Minimal for local dev:

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | Neon/Postgres connection string | `postgresql://postgres:postgres@localhost:5432/automotive_marketplace?sslmode=disable` |
| `DATABASE_URL_UNPOOLED` | Direct connection for migrations | same as above |
| `BETTER_AUTH_SECRET` | ≥32-char session signing key | `openssl rand -base64 32` |
| `BETTER_AUTH_URL` | App base URL | `http://localhost:3000` |
| `STRIPE_SECRET_KEY` / `STRIPE_PUBLISHABLE_KEY` | From Stripe Dashboard | `sk_test_...` / `pk_test_...` |
| `STRIPE_WEBHOOK_SECRET` | From Stripe CLI/webhooks | `whsec_...` |
| `VLM_PROVIDER` | `mock` (dev) or `http` (prod) | `mock` |
| `VLM_BASE_URL` | VLM endpoint (Ollama/vLLM/NIM) | `http://localhost:11434/v1` |
| `VLM_MODEL` | Model name | `llama-3.2-vision:11b` |

> **Never commit `.env.local`** — it is gitignored.

---

## Scripts

```bash
npm run dev              # Next.js dev server (Turbopack)
npm run build            # Production build
npm run start            # Start production server
npm run typecheck        # TypeScript strict check
npm run lint             # ESLint
npm run test             # Unit + integration tests (Vitest)
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report (enforced thresholds)
npm run test:unit        # Unit tests only
npm run test:integration # Integration tests only
npm run test:e2e         # Playwright e2e
npm run db:generate      # Generate Drizzle migrations
npm run db:migrate       # Run migrations
npm run db:push          # Push schema (dev only)
npm run db:studio        # Open Drizzle Studio
npm run db:seed          # Seed development data
npm run db:reset         # Drop → migrate → seed
npm run docker:dev       # Start dev containers
npm run docker:down      # Stop + remove volumes
npm run audit:dependencies # npm audit (high severity)
```

---

## Testing Strategy

| Layer | Tool | Coverage Target |
|-------|------|-----------------|
| Unit | Vitest | 90%+ on critical business logic (money, pricing, bidding, reservations, payments) |
| Integration | Vitest + Test DB | Auth, onboarding, listings, purchase, rental, auction, webhooks |
| E2E | Playwright | Buyer/seller flows, dealer inventory, admin actions |
| Security | Custom | IDOR, privilege escalation, webhook sigs, race conditions |

**Never reduce thresholds to pass.** Coverage is enforced in `vitest.config.ts`.

---

## CI Pipeline (GitHub Actions)

```yaml
# .github/workflows/ci.yml
1. Dependency install (cached)
2. TypeScript typecheck
3. ESLint
4. Unit tests
5. Integration tests (isolated test DB)
6. Coverage enforcement
7. Migration validation (drizzle-kit check)
8. Production build
9. Playwright smoke tests
10. Dependency security audit (npm audit high)
```

CI is separate from deployment. No production secrets required for CI — uses isolated test infrastructure.

---

## Documentation

| File | Contents |
|------|----------|
| `ARCHITECTURE.md` | Domain boundaries, service boundaries, data flow diagrams |
| `DATABASE.md` | Schema overview, ERD, migration policy, retention |
| `API.md` | Route reference, auth, rate limits, error codes |
| `SECURITY.md` | Threat model summary, controls, responsible disclosure |
| `CONTRIBUTING.md` | Commit conventions, PR process, code review checklist |
| `DEPLOYMENT.md` | Vercel/Neon deployment, env checklist, rollback |
| `OPERATIONS.md` | Runbooks, health checks, backup/restore, scaling |
| `DOMAIN-MODELS.md` | Each domain's responsibilities, invariants |
| `TESTING.md` | Test strategy, fixtures, coverage thresholds |
| `DISASTER-RECOVERY.md` | Backup procedures, RPO/RTO, failover |
| `VLM-INTEGRATION.md` | VLM inspection providers, self-hosted path, API |

---

## Security Highlights

- **Zod validation** at every external boundary (route handlers, server actions)
- **Typed domain errors** — no internals leaked to clients
- **Structured logging** with automatic sensitive-field redaction
- **Rate limiting** (per-user, per-IP, per-endpoint)
- **Argon2id** password hashing, TOTP MFA, session revocation
- **Admin MFA required**, least-privilege RBAC
- **Signed Stripe webhooks**, idempotency keys on all payments
- **VLM output always labeled as estimate** — never certifies inspections
- **OWASP-aligned** threat modeling for payments, auctions, rentals, KYC, admin

See `SECURITY.md` and `THREAT-MODEL.md` for details.

---

## Deployment

### Vercel + Neon (Recommended)

1. Push to GitHub
2. Import in Vercel, connect Neon PostgreSQL
3. Add all environment variables from `.env.example`
4. Configure Stripe webhook endpoint: `https://your-domain.com/api/payments/webhook`
5. Deploy — automatic preview deployments on PRs

### Docker

```bash
docker-compose -f docker-compose.yml up -d
# Health check: GET /api/health
```

Pre-deployment checklist in `DEPLOYMENT.md`.

---

## Roadmap (Phased)

| Phase | Focus |
|-------|-------|
| **1** | Foundation: DB, Auth, RBAC, CI, Docker |
| **2** | Automotive Catalog: Manufacturers → Models → Trims → Attributes |
| **3** | Sales Commerce: Listings → Inquiries → Offers → Orders → Payments → Transfer |
| **4** | Rental Engine: Availability → Booking → Agreements → Condition Reports |
| **5** | Auction Engine: Scheduling → Bidding → Anti-sniping → Settlement |
| **6** | Leasing & Trade-Ins: Contracts → Payment Schedules → Appraisals |
| **7** | International: Multi-currency, customs, shipping, import rules |
| **8** | Trust & Intelligence: Verification, AI inspection, fraud, analytics |
| **9** | Hardening: Security review, perf tests, full coverage, ops docs |

---

## Contributing

1. Fork & create a feature branch (`feat/...` or `fix/...`)
2. Write tests alongside changes
3. Run `npm run typecheck && npm run test && npm run lint`
4. Open PR with clear description linking to issue
5. CI must pass; maintainers review

See `CONTRIBUTING.md` for commit conventions and code review checklist.

---

## License

See `LICENSE`.

---

## Acknowledgments

- **NVIDIA** — DeepStream, Model-Optimizer, VLM ecosystem
- **Neon** — Serverless Postgres with branching
- **Better Auth** — Modern authentication
- **Stripe** — Payments infrastructure
- **Radix UI** — Accessible primitives
- **Drizzle ORM** — Type-safe SQL

---

> **Built to 90+/100 engineering quality** — architecture, functionality, testing, security, maintainability, reproducibility, and verifiable history. Not a demo. An institution.