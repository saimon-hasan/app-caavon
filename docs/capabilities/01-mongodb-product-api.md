# Capability 01: MongoDB Product Catalog + API

**Lead:** Saimon Hasan
**Code:** [`server/db.js`](../../server/db.js) · [`server/app.js`](../../server/app.js) · [`server/seed.js`](../../server/seed.js) · [`server/tests/api.test.js`](../../server/tests/api.test.js) · [`public/app.js`](../../public/app.js) (`loadCatalog`)

## Problem / need

The catalog lived in `public/products.json`, a file edited by hand. In late October one edit cut that file down to an invalid 2 KB fragment, and the whole store showed no products until we restored it (Issue #4). Changing a price meant editing code and redeploying, and the website and mobile app each kept their own copy of the catalog. The course baseline also expects `browser ⇄ Express ⇄ MongoDB`, and we had no database.

**Goal:** one validated catalog in a real database, served by our Express server, without breaking the static preview.

## Options considered

| Option | Type | Free tier (Nov 2026, from vendor docs) | Fit for us |
|---|---|---|---|
| **MongoDB Atlas** | Document database | 512 MB, free indefinitely | Products are already JSON documents; official Node.js driver works with Express |
| PostgreSQL (Supabase / Neon) | SQL tables | ~500 MB; Supabase pauses idle projects after about a week | Would need sizes and colors split into separate tables |
| Firebase Firestore | Hosted document DB | 1 GB, 50K reads/day | Replaces much of the Express server and ties us to Google's SDK |
| Cloudflare D1 | SQL (SQLite-based) | 5 GB | Designed for Cloudflare Workers; would mean rewriting the server |
| Keep `products.json` | File | Free | No API, no single source of truth, no protection against bad edits |

We also discussed Shopify (~$30–40/month plus card fees) as a "buy instead of build" option. See [kilo.md](../kilo.md#important-decisions).

## Decision + tradeoffs

**Chose MongoDB Atlas with the official `mongodb` driver** (not Mongoose), because the existing JSON loads with no redesign, it fits our Express server, and the free cluster doesn't pause while in use.

**Gave up:**
- **No enforced schema.** MongoDB will store a bad product. We compensate by validating every product in `seed.js` (id, name, price, images, sizes, colors, care) before anything is written.
- **A cloud dependency.** The server needs `MONGODB_URI` and Atlas must allow its IP. We compensate with a fallback: if there's no database, `/api/products` answers 503 and the website loads `products.json`, so GitHub Pages and local development keep working.
- **`products.json` is still the source file for seeding**, so there are two copies until an admin API writes directly to the database.

## Implementation

- **`server/db.js`:** connects once with a 5-second timeout and reuses the connection.
- **`server/seed.js`:** validates the catalog, creates a unique index on `id`, upserts every product with a `position` field (keeps display order), and deletes products removed from the file. Safe to run repeatedly.
- **`server/app.js`:** three endpoints:
  - `GET /api/health`: pings the database (`connected`, `unreachable`, or `not configured`)
  - `GET /api/products`: filters `?gender=` (400 for unknown values; women/men include unisex, matching the website), `?sale=true`, `?category=`; hides internal `_id` and `position`
  - `GET /api/products/:id`: one product, or 404
- **`public/app.js`:** `loadCatalog()` tries `api/products` first, falls back to `products.json`, and logs which source it used.
- **Secrets:** `server/.env` is git-ignored; `server/.env.example` documents the variable names.
- **CI:** `.github/workflows/ci.yml` runs the API tests against a MongoDB service container on every pull request.

## Thread

`products.json` → `npm run seed` (validate → upsert by `id`) → Atlas `caavon.products` → browser requests `GET /api/products` → Express `requireDatabase` check → `find(filter).sort({ position: 1 })` → JSON without internal fields → `loadCatalog()` in `public/app.js` → product grid renders → bag and favorites re-validated against the loaded ids.

If the database is missing: `GET /api/products` → 503 → `loadCatalog()` falls back to `products.json` → the store still renders.

## Evaluation

**It worked.**
- 49 products seeded into Atlas: `Seeded 49 products into "caavon.products"`.
- **8/8 automated API tests pass**: health, full catalog in order, kids filter, unisex rule, sale filter, 400 on bad input, 404 on missing id, and re-seeding without duplicates. The tests use a separate `caavon_test` database.
- **Proof the site reads the database:** we changed one price only in MongoDB ($35 → $31) and the website showed $31. With no database, the same page loaded from `products.json` with no errors.

**What went wrong and what we learned**
- Connecting took several attempts. The `.env` first held Atlas's template (`<db_username>:<db_password>`), then an empty password, then text that wasn't the password ("URI malformed"). We fixed it by URL-encoding the password with `encodeURIComponent` and checking the clipboard length before writing the file. Lesson: verify secrets without printing them.
- The database password was shared during troubleshooting, so it must be rotated at KILO.
- The app user has `readWriteAnyDatabase`; a tighter role (read/write on `caavon` only) is better.

**Next:** write-side admin endpoints with real authentication, point search and the mobile app at the API, and deploy the server so the API is public.
