# Caavon.com

> A simple online store for Perspective clothing: browse the collection, choose a size and color, and keep a bag you can come back to, on the web or on your phone.

[🛍️ Live preview](https://saimon-hasan.github.io/app-caavon/) · [📱 Mobile app](mobile/README.md) · [🎤 Demo runbook](docs/juliett.md) · [📦 KILO handoff](docs/kilo.md) · [🐛 Report a bug](https://github.com/saimon-hasan/app-caavon/issues/new)

![CI](https://github.com/saimon-hasan/app-caavon/actions/workflows/ci.yml/badge.svg)

## What is it?

Caavon.com is a storefront for Perspective clothing built as a website and an iPhone/Android app. Customers browse Women, Men, Kids and Sale collections, search the catalog, save favorites, and build a shopping bag that is still there when they return. Products are served from a MongoDB database through an Express API.

## Quick start

**Shop:** open the [live preview](https://saimon-hasan.github.io/app-caavon/). The preview is static, so it loads the catalog from `products.json` instead of the API.

**Run the full stack locally** (Node.js 18+):

```bash
git clone https://github.com/saimon-hasan/app-caavon.git
cd app-caavon
cp server/.env.example server/.env      # add your MongoDB Atlas connection string
npm install --prefix server
npm run seed --prefix server            # loads the 49 products into MongoDB
npm start --prefix server               # http://localhost:3000
```

Without a `server/.env`, the server still starts and the site falls back to `public/products.json`.

**Mobile app:** see [mobile/README.md](mobile/README.md) (`cd mobile && npm ci && npm start`).

**Tests:** `MONGODB_URI_TEST="<connection string>" npm test --prefix server` (8 API tests) and `npm test --prefix mobile` (5 bag tests). Both run automatically in GitHub Actions on every pull request.

## Stack

`HTML/CSS/JS` → `Node.js / Express` → `MongoDB Atlas` · `React Native / Expo` (mobile) · `GitHub Actions` (CI) · `GitHub Pages` (preview)

| API endpoint | Returns |
|---|---|
| `GET /api/health` | Server and database status |
| `GET /api/products` | All products (filters: `?gender=women\|men\|kids\|unisex`, `?sale=true`, `?category=`) |
| `GET /api/products/:id` | One product, or 404 |

## Project

[INDIA proposal](docs/india.md) · [JULIETT runbook](docs/juliett.md) · [KILO handoff](docs/kilo.md) · [Capabilities](docs/capabilities/) · [Individual reports](docs/individual-reports/)

## Team

Saimon Hasan ([@saimon-hasan](https://github.com/saimon-hasan)) · Anthony Guerrero ([@ajguerrero39-hub](https://github.com/ajguerrero39-hub)) · Sean Clary ([@sclary2001](https://github.com/sclary2001))

CIS 486 Capstone · University of North Alabama · Fall 2026
