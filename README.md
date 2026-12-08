# Store: Next.js + shadcn/ui on Cloudflare

Storefront, minimal admin dashboard and order tracking. Cash on delivery, orders sent over WhatsApp.

**Stack:** Next.js 16 (App Router, TypeScript) · shadcn/ui (radix-nova) · Tailwind CSS 4 · Cloudflare Workers via OpenNext · D1 (database, Drizzle ORM) · R2 (product photos)

## Folder structure

```
src/
  app/
    (store)/        Public site: home, shop, products/[slug], checkout, about, contact, policies
    admin/          /admin/login and the (dashboard) group: overview, products, orders
    api/            images/[...key] (serves R2 photos), admin/upload (admin-only upload)
  actions/          Server Actions: auth, products, orders
  components/
    ui/             shadcn/ui components
    layout/ home/ products/ checkout/ admin/
  db/               schema.ts (Drizzle), queries.ts (reads), index.ts (D1/R2 bindings)
  lib/              config, auth, validation (zod), order and product helpers
  hooks/            use-cart (localStorage cart)
  data/             categories, navigation
drizzle/            SQL migrations
scripts/            seed-products.ts + generator for scripts/seed.sql
public/             brand assets and the original product photos
```

## Run locally

```bash
npm install
cp .dev.vars.example .dev.vars        # admin password + signing secret (local only)
npm run db:migrate:local              # create tables in the local D1 emulator
npm run db:seed:local                 # load your 7 existing products
npm run dev                           # http://localhost:3000, admin at /admin
```

`.env.local` holds the public settings (brand, WhatsApp number, delivery fee). See `.env.example`.

## Deploy to Cloudflare

1. `npx wrangler login`
2. `npx wrangler d1 create store-db`, then paste the printed `database_id` into `wrangler.jsonc`.
3. `npx wrangler r2 bucket create store-images`
4. `npm run db:migrate:remote` then `npm run db:seed:remote`
5. Set secrets (use a long passphrase; `openssl rand -base64 48` makes a good secret):
   `npx wrangler secret put ADMIN_PASSWORD` and `npx wrangler secret put AUTH_SECRET`
6. Put your production values in `.env.production` (same keys as `.env.example`, with `NEXT_PUBLIC_SITE_URL=https://your-domain.live`). They are baked in at build time.
7. `npm run deploy`

**Custom domain:** add your `.live` domain to Cloudflare (Add a site), change the nameservers at name.com to the two Cloudflare gives you, then in Workers & Pages → your worker → Settings → Domains & Routes → add the domain.

## Using the admin

Sign in at `/admin`. Add or edit products (photos are resized to WebP in your browser, then stored in R2), toggle stock and "featured" from the products table, and track orders under Orders. New products default to "Coming soon" and cannot go live without a price and a photo.

Every order is saved when the customer presses "Review and send order", so you may see an order whose WhatsApp message was never sent. Message the customer to confirm.

## Notes

- Categories live in `src/data/categories.ts`. Add one there and it appears in the shop filter and the admin form.
- Protect the login from guessing: in Cloudflare, add a rate-limiting rule for `/admin/login`.
- shadcn components in `src/components/ui` were generated from the official shadcn source for the current `radix-nova` style. To add more later, run `npx shadcn@latest add <component>`.
