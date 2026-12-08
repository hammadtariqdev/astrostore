# Astro Living

**Astro Living** is a curated online store focused on practical home essentials, organizers, kitchen utilities, and home decor.

The storefront supports product discovery, shopping cart management, and Cash on Delivery (COD) orders. Customers submit their order details through checkout, with final delivery charges confirmed separately through WhatsApp.

Our approach is straightforward: honest product descriptions, transparent communication, and careful product selection.

## Technology Stack

- **Framework:** Next.js 16 — App Router
- **Language:** TypeScript
- **UI:** React 19, shadcn/ui
- **Styling:** Tailwind CSS 4
- **Runtime / Package Manager:** Bun
- **Deployment:** Cloudflare Workers
- **Next.js Adapter:** OpenNext for Cloudflare
- **Database:** Cloudflare D1 (SQLite)
- **ORM:** Drizzle ORM
- **Image Storage:** Cloudflare R2
- **Validation:** Zod

## Project Structure

```text
src/
├── actions/          Server Actions for authentication, products and orders
├── app/
│   ├── (store)/      Public storefront pages
│   ├── admin/        Admin login and dashboard
│   └── api/          Image serving and admin upload endpoints
├── components/
│   ├── ui/           Reusable UI components
│   ├── layout/
│   ├── home/
│   ├── products/
│   ├── checkout/
│   └── admin/
├── data/             Categories and navigation data
├── db/               Drizzle schema, queries and database connections
├── hooks/            Reusable React hooks
├── lib/              Authentication, validation and application utilities
└── types/            Shared TypeScript types

drizzle/              Database migrations
scripts/              Database seed-generation scripts
public/               Static assets and brand resources

.env.example          Public environment-variable template
.dev.vars.example     Local Cloudflare secrets template
wrangler.jsonc        Cloudflare Worker and resource configuration
open-next.config.ts   OpenNext Cloudflare configuration
drizzle.config.ts     Drizzle Kit configuration
next.config.ts        Next.js configuration
```

## Getting Started

### Requirements

- [Bun](https://bun.sh/)
- [Git](https://git-scm.com/)
- A Cloudflare account for remote deployment

### 1. Clone the repository

```bash
git clone https://github.com/hammadtariqdev/astrostore.git
cd astrostore
```

### 2. Install dependencies

```bash
bun install
```

### 3. Configure environment variables

Create the local public environment file:

```powershell
Copy-Item .env.example .env.local
```

Create the local Cloudflare secrets file:

```powershell
Copy-Item .dev.vars.example .dev.vars
```

Update the placeholder values in `.dev.vars` with local development credentials.

Never commit `.env.local` or `.dev.vars`.

### 4. Initialize the local database

```bash
bun run db:migrate:local
```

To load the project's seed data:

```bash
bun run db:seed:local
```

### 5. Start development

```bash
bun run dev
```

The development server is available at:

`http://localhost:3000`

The admin interface is available at:

`http://localhost:3000/admin`

## Available Scripts

| Command | Purpose |
|---|---|
| `bun run dev` | Start the Next.js development server |
| `bun run build` | Build the Next.js application |
| `bun run start` | Start the production Next.js server |
| `bun run lint` | Run ESLint |
| `bun run typecheck` | Run TypeScript checks |
| `bun run test` | Run the project's tests |
| `bun run preview` | Build and preview using OpenNext locally |
| `bun run deploy` | Build and deploy to Cloudflare Workers |
| `bun run cf-typegen` | Generate Cloudflare environment types |
| `bun run db:generate` | Generate Drizzle migrations |
| `bun run db:migrate:local` | Apply migrations to local D1 |
| `bun run db:migrate:remote` | Apply migrations to remote D1 |
| `bun run db:seed:generate` | Generate SQL seed data |
| `bun run db:seed:local` | Seed local D1 |
| `bun run db:seed:remote` | Seed remote D1 |

**Important:** Remote database migrations and seeding are deliberate operations. Review the migration or seed changes and confirm the target environment before running them.

## Environment Variables

Public configuration is defined in `.env.example`.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public website URL |
| `NEXT_PUBLIC_BRAND_NAME` | Store brand name |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Customer support WhatsApp number |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Support email address |
| `NEXT_PUBLIC_DELIVERY_ESTIMATE` | Optional delivery estimate |
| `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | Optional contact form endpoint |

Local and production secrets:

| Variable | Purpose |
|---|---|
| `ADMIN_PASSWORD` | Admin authentication password |
| `AUTH_SECRET` | Authentication/session signing secret |

Production secrets are configured through Cloudflare Wrangler. Never put their actual values in this repository.

## Cloudflare Configuration

The production application currently uses:

| Resource | Name / Binding |
|---|---|
| Worker | `store` |
| D1 database | `store-db` |
| D1 binding | `DB` |
| R2 bucket | `store-images` |
| R2 binding | `PRODUCT_IMAGES` |
| Static assets binding | `ASSETS` |

The Cloudflare configuration is maintained in `wrangler.jsonc`.

Production deployment:

```bash
bun run deploy
```

This runs the OpenNext Cloudflare build followed by Worker deployment.

Production secrets can be configured with:

```bash
bunx wrangler secret put ADMIN_PASSWORD
bunx wrangler secret put AUTH_SECRET
```

Do not run production migrations or seed scripts automatically as part of deployment.

## Branching and Deployment Strategy

The intended Git workflow is:

- **`main`** — Production-ready code.
- **`testing`** — Staging and integration branch.
- **`feature/*`** — New features, created from `testing`.
- **`fix/*`** — Regular fixes, created from `testing`.
- **Hotfix branches** — Urgent production fixes, created from `main` and merged back into `testing`.

### Planned workflow

1. Create a feature or fix branch from the latest `testing`.
2. Implement and test the change locally.
3. Open a Pull Request into `testing`.
4. Run automated checks and review the changes.
5. Deploy to the isolated staging environment and verify functionality.
6. Merge approved changes into `testing`.
7. Open a Pull Request from `testing` to `main`.
8. Review and approve the production release.
9. Deploy `main` to production after checks pass.

Staging must use separate Cloudflare resources and secrets. Feature preview URLs must not automatically receive production database or storage access.

**Note:** This workflow is the intended CI/CD architecture; staging infrastructure and automated GitHub Actions deployment are still being configured.

## Store Functionality

### Public storefront

- Homepage and product discovery
- Shop and category filtering
- Individual product pages
- Shopping cart
- Checkout
- About and contact pages
- Store policies

### Administration

- Admin authentication
- Dashboard
- Product management
- Product image uploads
- Stock and featured-product controls
- Order management
- Manual delivery-fee management

### Order and delivery process

Orders are submitted using Cash on Delivery.

The order subtotal is calculated during checkout. Delivery charges and the final payable amount remain pending until confirmed with the customer through WhatsApp.

The admin can subsequently record the delivery fee:

- Blank — Delivery fee pending.
- `0` — Free delivery.
- Positive amount — Delivery fee added.

An order being saved does not necessarily mean its WhatsApp message was successfully sent. Orders should be reviewed and confirmed with customers.

## Development Guidelines

- Use Bun rather than npm for project commands.
- Keep secrets and local environment files out of Git.
- Use Drizzle migrations for database schema changes.
- Keep production and staging resources isolated.
- Validate changes with linting, typechecking, tests and builds.
- Review database migrations before applying them remotely.
- Do not deploy unreviewed changes directly to production.
- Keep product descriptions and customer-facing claims accurate.

## Repository

GitHub: https://github.com/hammadtariqdev/astrostore

Production website: https://astroliving.live
