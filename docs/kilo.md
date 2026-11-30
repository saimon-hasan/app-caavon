# KILO: Final Delivery + Handoff

**Project:** Caavon.com, an online store for Perspective clothing
**Team:** Saimon Hasan (project lead) · Anthony Guerrero · Sean Clary
**Course:** CIS 486 Capstone, Fall 2026 · **Submitted:** December 1, 2026

> **Before submitting:** update every line marked **[UPDATE]**, then delete this note.

## Links

| What | Link |
|---|---|
| Production app | **[UPDATE]** Not deployed to GCP yet (see [Deployment](#deployment)). Replace with the production URL if deployed. |
| Live preview (static) | https://saimon-hasan.github.io/app-caavon/ |
| Repository | https://github.com/saimon-hasan/app-caavon |
| Final release | [`v1.0-capstone`](https://github.com/saimon-hasan/app-caavon/releases/tag/v1.0-capstone) |
| Automated tests (CI) | [GitHub Actions](https://github.com/saimon-hasan/app-caavon/actions/workflows/ci.yml) |
| Capabilities | [01 MongoDB catalog API](capabilities/01-mongodb-product-api.md) · [02 Mobile app](capabilities/02-mobile-app.md) · [03 Accounts + admin](capabilities/03-accounts-and-admin.md) |
| Milestones | [INDIA proposal](india.md) · [JULIETT runbook](juliett.md) |
| Individual reports | [docs/individual-reports/](individual-reports/) |

## What it does and who it's for

**Users:** Perspective clothing customers shopping on a phone or computer, plus a store admin who updates product details.

**What works today**

- **Website:** Women, Men, Kids and Sale collections (49 products, 13 categories), search, product pages with size and color selection, favorites, and a shopping bag with a subtotal. Bag and favorites survive a page refresh.
- **Product API:** Express serves the catalog from MongoDB Atlas (`/api/products`, `/api/products/:id`, `/api/health`). The website loads from the API and falls back to `products.json` when no server is available.
- **Mobile app:** React Native / Expo app for iPhone and Android with search, filters, favorites, a validated bag with quantities, and on-device persistence.
- **Accounts (demo):** create-account form with password confirmation, and a demo admin sign-in that unlocks a product editor (name, price, description).
- **Automated tests:** 8 API tests and 5 mobile bag tests, run by GitHub Actions on every pull request.

**Not built:** checkout, payments, orders, real customer accounts (see [Known issues](#known-issues)).

## Architecture

```mermaid
flowchart LR
  W[Website<br/>public/] -->|GET /api/products| S[Express server<br/>server/app.js]
  W -. fallback .-> J[products.json]
  S --> D[(MongoDB Atlas<br/>caavon.products)]
  M[Mobile app<br/>mobile/] --> B[Bundled catalog]
  SEED[server/seed.js] -->|loads 49 products| D
  CI[GitHub Actions] -->|runs tests on every PR| S
```

| Part | Folder | Notes |
|---|---|---|
| Website | `public/` | Vanilla HTML/CSS/JS, hash routes (`#shop/kids`, `#product/k2`, `#bag`, `#account`) |
| Server + API | `server/` | Express 4, MongoDB Node.js driver 6, `dotenv` |
| Database | MongoDB Atlas | Free tier cluster, database `caavon`, collection `products` |
| Mobile | `mobile/` | Expo SDK 58, React Native, TypeScript, AsyncStorage |
| CI | `.github/workflows/ci.yml` | Server tests against a MongoDB service container; mobile bag tests |

## Important decisions

| Decision | Chose | Over | Why | Details |
|---|---|---|---|---|
| Database | MongoDB Atlas | PostgreSQL, Firebase, Cloudflare D1 | Catalog was already JSON; fits Express; free tier doesn't pause while in use | [Capability 01](capabilities/01-mongodb-product-api.md) |
| Static fallback | Keep `products.json` | API only | GitHub Pages can't run a server; the site must never show an empty store | [Capability 01](capabilities/01-mongodb-product-api.md) |
| Mobile | React Native + Expo | Separate Swift/Kotlin apps, web only | One codebase for iPhone and Android | [Capability 02](capabilities/02-mobile-app.md) |
| Accounts | Client-side demo first | Real server auth | Show the flow at JULIETT/KILO; real auth needs server sessions and hashing | [Capability 03](capabilities/03-accounts-and-admin.md) |
| Build vs. buy | Custom build | Shopify (~$30–40/month + fees) | Capstone learning goal; own native app and data. Shopify headless is a valid future path | [Below](#what-changed-after-juliett) |
| Workflow | Issue → branch → PR → `Dev-test` → `main` | Pushing to `main` | Reviewable, reversible changes | [Process](#project-management) |

## What changed after JULIETT

JULIETT demo: November 10, 2026.

| Feedback | Type | What we did |
|---|---|---|
| "Why not use Shopify for ~$50/month?" (instructor) | 💡 consider | Documented the build-vs-buy decision above. Next step listed: Shopify as a headless back end for checkout. |
| Reality check: no database yet | 🔧 improve | Added MongoDB Atlas + `/api/products` with 8 automated tests |
| Reality check: accounts not built | 🔧 improve | Added a create-account page and demo admin product editor |
| **[UPDATE]** Add any other feedback from classmates | | |

Other changes since JULIETT: GitHub Actions CI, README dashboard, repository renamed from `app-cavoon` to `app-caavon`, committed `.DS_Store` files removed.

## Known issues

Honest list of what is incomplete or limited:

1. **No production deployment to GCP.** **[UPDATE if deployed]** The site runs on GitHub Pages (static only), so the live preview uses `products.json`, not the API. The full stack runs locally. See [Deployment](#deployment).
2. **Admin login is a client-side demo.** The demo credentials are written in `public/app.js` and shown on the sign-in page. The admin flag and product edits are stored in the browser's `localStorage`, so edits affect only that browser and anyone can enable admin mode from the developer console. Not safe for real use.
3. **Create account doesn't save accounts.** It validates the form and then says account creation isn't available.
4. **No checkout, payments or orders.**
5. **Search uses a copy of the catalog** embedded in `public/index.html`, so database changes don't appear in search results until that copy is updated.
6. **Mobile app uses its own bundled catalog** (`mobile/src/data/`), not the API.
7. **Some product photos are placeholders** from Unsplash and may not match the product name.
8. **Mobile dependency advisory:** `npm audit` reports a Zod advisory through Expo CLI ([details](../mobile/docs/verification.md)).
9. **Some pull requests were merged without a teammate review**, and two commits went straight to `main` (Nov 17).

## Next steps

1. Deploy `server/` to GCP (or Render) with `MONGODB_URI` set on the server, triggered from `main` by GitHub Actions.
2. Real authentication: `users` collection in MongoDB, hashed passwords (bcrypt), server-side sessions, and admin-only `PUT /api/products/:id`.
3. Point search and the mobile app at `/api/products`.
4. Checkout, possibly by using Shopify as a headless back end.
5. Real Perspective product photography.
6. Turn on branch protection requiring one approving review on `main` and `Dev-test`.

## Handoff: how to take over this project

### Local setup

Requirements: Node.js 18+ (server), Node.js 24 (mobile), a MongoDB Atlas account.

```bash
git clone https://github.com/saimon-hasan/app-caavon.git
cd app-caavon
cp server/.env.example server/.env      # then fill in the values
npm install --prefix server
npm run seed --prefix server
npm start --prefix server               # http://localhost:3000
```

### Environment variables (names only, never commit values)

| Name | Where | Purpose |
|---|---|---|
| `MONGODB_URI` | `server/.env` | Atlas connection string for the app's database user |
| `MONGODB_DB` | `server/.env` | Database name (default `caavon`) |
| `PORT` | `server/.env` | Server port (default `3000`) |
| `MONGODB_URI_TEST` | shell, only when running tests | Database used by the API tests (they write to `caavon_test`) |

`server/.env` is git-ignored. A template is in `server/.env.example`.

### Database and data

- Atlas cluster: free tier, one AWS region. Database `caavon`, collection `products`, unique index on `id`.
- The source of truth for the catalog is `public/products.json`. `npm run seed` copies it into MongoDB; it is safe to run again (it replaces products by `id` and removes deleted ones).
- In Atlas, **Network Access** must include the IP of any machine that connects (your computer, the production server).

### Deployment

| Environment | Status | How |
|---|---|---|
| GitHub Pages (preview) | Live | Settings → Pages → `main`, root. Root `index.html` redirects to `public/`. Static only. |
| Production (GCP) | **[UPDATE]** Not completed | An earlier workflow targeted a VM folder from a previous course project and had no repository secrets, so it never ran. To finish: on the VM, clone the repo, create `server/.env`, run `npm ci --prefix server && npm run seed --prefix server`, start with a process manager (`pm2 start server/app.js`), add the VM's IP to Atlas Network Access, then add a GitHub Actions deploy job that SSHes in and runs `git pull && npm ci --prefix server && pm2 restart all`. |

### Integrations and major dependencies

- **MongoDB Atlas** (database), **GitHub Actions** (CI), **GitHub Pages** (preview), **Unsplash** image URLs (placeholder photos), **Google Fonts**.
- Server: `express`, `mongodb`, `dotenv`. Mobile: `expo`, `react-native`, `expo-router`, `@react-native-async-storage/async-storage`.

## Project management

| Evidence | Link |
|---|---|
| Issues | [All issues](https://github.com/saimon-hasan/app-caavon/issues?q=is%3Aissue) (e.g. #4 broken storefront) |
| Pull requests | [All PRs](https://github.com/saimon-hasan/app-caavon/pulls?q=is%3Apr) (#1–#3 mobile app, #5 storefront fix, #6 release to `main`, #8 JULIETT runbook) |
| Branches | `feature/*` and `docs/*` branches merged into `Dev-test`, then released to `main` |
| CI | [GitHub Actions runs](https://github.com/saimon-hasan/app-caavon/actions) |

**Example thread:** `public/products.json` was cut to an invalid fragment and the store showed no products → Issue #4 → branch `feature/fix-web-storefront` → PR #5 into `Dev-test` → release PR #6 into `main` → Issue #4 closed automatically.

**What we'd do differently:** require one approving review on `main` and `Dev-test` from the start, hold a short weekly release meeting, and avoid pushing directly to `main`.

## Ownership and lifecycle

| Resource | Owner | After the course |
|---|---|---|
| GitHub repository | Saimon Hasan | Keep (portfolio) |
| caavon.com domain | Saimon Hasan | **[UPDATE]** Keep or let expire; renewal date: ___ |
| MongoDB Atlas cluster | Saimon Hasan | **[UPDATE]** Keep or delete |
| Atlas database user `caavon-app` | Saimon Hasan | Rotate password at KILO; delete if the cluster is deleted |
| GCP VM | **[UPDATE]** | **[UPDATE]** |
| Render | Not used | — |
| API keys | None used | — |
| Demo admin account | Hardcoded demo in `public/app.js` | Demo only; remove before any real launch |

## Final cleanup checklist

- [ ] Final release `v1.0-capstone` created on `main`
- [ ] Atlas `caavon-app` password rotated (it was shared during development)
- [ ] Unused branches deleted (`caavon-storefront`, `feature/fix-web-storefront`, `docs/juliett-runbook`, `feature/kids-clothing-section`, `feature/mongodb-products`)
- [ ] Unused collaborators removed
- [x] No secrets in the repository (`.env` is git-ignored)
- [x] Committed `.DS_Store` files removed
- [ ] Demo video / screenshots added (optional)
- [ ] Every team member's individual report linked below

## Individual reports

| Team member | Report |
|---|---|
| Saimon Hasan | [saimon-hasan.md](individual-reports/saimon-hasan.md) |
| Anthony Guerrero | [anthony-guerrero.md](individual-reports/anthony-guerrero.md) |
| Sean Clary | [sean-clary.md](individual-reports/sean-clary.md) |
