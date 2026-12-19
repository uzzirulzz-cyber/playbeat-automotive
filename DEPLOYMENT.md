# Deployment Guide

## Architecture Overview

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Vercel CDN    │────▶│  Next.js App    │────▶│  Neon Database  │
│  (Edge Cache)   │     │  (Server/Edge)  │     │  (Lakebase PG)  │
└─────────────────┘     └─────────────────┘     └─────────────────┘
                                │                         │
                                ▼                         ▼
                        ┌─────────────────┐     ┌─────────────────┐
                        │   Stripe API    │     │ Upstash (Opt)   │
                        │  (Payments)     │     │   Redis/QStash  │
                        └─────────────────┘     └─────────────────┘
```

## Recommended Stack

| Service | Provider | Purpose |
|---------|----------|---------|
| Frontend | Vercel | Edge network, automatic deployments |
| Database | Neon | Serverless PostgreSQL with branching |
| Payments | Stripe | Checkout, webhooks |
| Email | Resend | Transactional emails |
| Storage | Vercel Blob / AWS S3 | Vehicle images, documents |
| Cache | Upstash Redis | Session storage, rate limiting |
| Realtime | Upstash QStash | Webhooks, background jobs |

## Vercel Deployment

### Prerequisites

1. GitHub repository with code
2. Vercel account
3. Neon account with Postgres project
4. Stripe account with API keys

### Step 1: Create Neon Project

```bash
# Install Neon CLI
npm i -g neon@latest

# Create project (or use existing)
neon init -y \
  --org-id your-org-id \
  --project-id your-project-id \
  --branch production \
  --services postgres
```

### Step 2: Deploy to Vercel

```bash
# Method A: Vercel Dashboard
1. Go to vercel.com/new
2. Import your GitHub repository
3. Select "Next.js" as framework
4. Connect to your Neon database
5. Add environment variables (see below)
6. Deploy

# Method B: Vercel CLI
vercel login
vercel --prod
```

### Required Environment Variables

| Variable | Source | Required |
|----------|--------|----------|
| `DATABASE_URL` | Neon Console → Connection String | Yes |
| `DATABASE_URL_UNPOOLED` | Neon Console → Connection String | Yes |
| `BETTER_AUTH_SECRET` | `openssl rand -base64 32` | Yes |
| `BETTER_AUTH_URL` | Your Vercel domain | Yes |
| `STRIPE_SECRET_KEY` | Stripe Dashboard → Developers → API Keys | Yes |
| `STRIPE_PUBLISHABLE_KEY` | Stripe Dashboard | Yes |
| `STRIPE_WEBHOOK_SECRET` | Stripe CLI: `stripe listen --forward-to localhost:3000/api/payments/webhook` | Yes |

### Optional Environment Variables

| Variable | Purpose |
|----------|---------|
| `STRIPE_CONNECT_CLIENT_ID` | For marketplace payouts |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob for uploads |
| `AWS_*` | For S3/R2 storage |
| `UPSTASH_REDIS_REST_URL` | Session/rate limiting cache |
| `UPSTASH_REDIS_REST_TOKEN` | Redis token |
| `VLM_*` | Vision-Language Model for inspections |
| `RESEND_API_KEY` | Transactional email |
| `SENTRY_DSN` | Error tracking |

### Step 3: Stripe Webhook Configuration

1. In Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `https://your-domain.com/api/payments/webhook`
3. Select events:
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `refund.created`
   - `charge.refunded`
4. Copy webhook secret to `STRIPE_WEBHOOK_SECRET` env var

### Step 4: Run Database Migrations

```bash
# In Vercel, set up a post-deploy script or use:
# Neon dashboard → Branches → your-branch → Queries
# Run: npm run db:migrate

# Or deploy via GitHub Actions (see .github/workflows/ci.yml)
```

### Step 5: Verify Deployment

1. Visit: `https://your-domain.com/health` (should return 200)
2. Check database connectivity: `https://your-domain.com/api/health/database`
3. Verify auth works: Sign up a test user
4. Test payments: Create a test listing

## Docker Deployment

### Using docker-compose

```bash
# Start local services
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up -d

# The compose file includes:
# - PostgreSQL 15
# - Redis 7
# - MailHog (email testing)
# - Local deployment of the app
```

### Production Docker

```bash
# Build and push
docker build -t automotive-marketplace:latest .
docker push registry.example.com/automotive-marketplace:latest

# Deploy to your container platform
# See docker-compose.yml for required ports and volumes
```

## Environment-Specific Configuration

### Development (.env.local)

```bash
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
VLM_PROVIDER=mock
```

### Production (Vercel Environment Variables)

```bash
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://your-domain.com
VLM_PROVIDER=http  # or your self-hosted endpoint
```

## Database Management

### Schema Changes

```bash
# Generate migration
npm run db:generate

# Apply migration (local)
npm run db:migrate

# Apply migration (Neon branch)
neon execute --branch production --sql-file ./migrations/latest.sql
```

### Seeding

```bash
# Development seed
npm run db:seed

# Production seed (CAUTION - removes test data)
export $(grep -v '^#' .env.local | xargs)
npm run db:seed -- --env production
```

## Rollback Procedures

### Vercel Rollback

```bash
# Rollback via Vercel dashboard
# Or CLI:
vercel --prod --rollback
```

### Database Rollback

```bash
# Neon web UI: Restore from snapshot
# Or via CLI:
neon branch create --parent <previous-branch-id> --name rollback-from-failure
```

## Monitoring & Alerting

### Health Check Endpoints

- `GET /health` - Overall system health
- `GET /health/database` - Database connectivity
- `GET /health/redis` - Cache connectivity (if using)
- `GET /api/vlm/health` - VLM service health

### Logs

Vercel automatically captures logs. For better observability:

1. Add Sentry DSN to environment variables
2. Configure Logtail/Better Stack
3. Set up Neon query logs: `neon logs query`

## Performance Optimization

### CDN Configuration

Vercel automatically:
- Caches static assets
- Optimizes images
- Routes requests to nearest edge

### Database Connection Pooling

Neon handles connection pooling automatically. The `DATABASE_URL` uses a pooled connection.

### Image Optimization

Vehicle images are optimized via:
- Next.js Image component (automatic)
- Vercel Image Optimization (edge)
- External image domains configured in `next.config.js`

## Security Checklist

Before deploying to production:

- [ ] `BETTER_AUTH_SECRET` is at least 32 characters
- [ ] All secrets are in environment variables (not committed)
- [ ] HTTPS enforced (Vercel does this automatically)
- [ ] CORS origins configured for production domain
- [ ] Rate limiting enabled
- [ ] CSP headers configured
- [ ] Database migrations applied
- [ ] Health check returns 200
- [ ] Stripe webhook verified
- [ ] Email sending verified (Resend/SendGrid)

## CI/CD Pipeline

The `.github/workflows/ci.yml` handles:

1. Dependency installation (cached)
2. TypeScript typecheck
3. ESLint
4. Unit tests
5. Integration tests
6. Coverage enforcement
7. Production build
8. Dependency security audit

## Troubleshooting

### Common Issues

**Build fails with BETTER_AUTH_SECRET error**
```bash
# Generate secret:
openssl rand -base64 32
```

**Database connection fails**
- Check `DATABASE_URL` format
- Verify SSL mode: `?sslmode=require`
- Check Neon IP allowlist

**Stripe webhook fails**
- Verify webhook endpoint URL
- Check webhook secret matches
- Ensure `/api/payments/webhook` route exists

**Auth sessions not persisting**
- Verify `BETTER_AUTH_URL` matches production URL
- Check cookie settings in auth config

### Getting Help

1. Check Vercel logs: `vercel logs your-deployment`
2. Check Neon logs: Neon dashboard → Logs
3. Run health check: `curl https://your-domain.com/health`
4. Database query test: `neon connect production`