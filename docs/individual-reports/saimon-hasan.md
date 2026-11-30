# Individual Experience Report: Saimon Hasan

> **DRAFT.** The facts and links below come from the repository. Every section marked **✍️** must be written in your own words before submitting, and remove this note.

**Role:** Project lead; web storefront, MongoDB product API, mobile app, release process and KILO documentation.

## 1. My contribution (4)

- **Mobile app:** built the React Native / Expo app with five automated bag tests ([PR #1](https://github.com/saimon-hasan/app-caavon/pull/1), [capability 02](../capabilities/02-mobile-app.md)).
- **Fixed the broken storefront:** found that `products.json` had been cut to an invalid fragment, opened [Issue #4](https://github.com/saimon-hasan/app-caavon/issues/4), and restored a working store through [PR #5](https://github.com/saimon-hasan/app-caavon/pull/5) and release [PR #6](https://github.com/saimon-hasan/app-caavon/pull/6). The same change fixed a sign-in form that put passwords in the URL, resized images from 88 MB to 4.8 MB, and removed 616 committed `node_modules` files.
- **MongoDB product API:** Atlas cluster, seed script, `/api/products` endpoints and 8 API tests ([capability 01](../capabilities/01-mongodb-product-api.md)).
- **Process and docs:** JULIETT runbook ([PR #8](https://github.com/saimon-hasan/app-caavon/pull/8)), GitHub Actions CI, README dashboard, [KILO handoff](../kilo.md).
- Evidence: [my commits](https://github.com/saimon-hasan/app-caavon/commits?author=saimon-hasan) · [my PRs](https://github.com/saimon-hasan/app-caavon/pulls?q=is%3Apr+author%3Asaimon-hasan) · [my Issues](https://github.com/saimon-hasan/app-caavon/issues?q=author%3Asaimon-hasan)

✍️ Add anything not visible in GitHub (coordinating the team, presenting at JULIETT, decisions you made).

## 2. Independent learning (4)

Things I learned that weren't taught in class: MongoDB Atlas setup (clusters, database users, network access, connection strings), the MongoDB Node.js driver, React Native / Expo, GitHub Actions with a database service container, and Node's built-in test runner.

✍️ How did you learn them (docs, trial and error, AI)? Which was hardest, and what clicked?

## 3. Challenge + response (4)

Facts you can use:
- The store went blank after a teammate's edit broke `products.json`. Diagnosis: invalid JSON. Response: Issue → branch → PR → release instead of a quiet fix.
- Connecting to Atlas failed repeatedly: template placeholders left in the URI, then an empty password, then "URI malformed," then "authentication failed." Response: checked each failure message, verified the password length without printing it, and URL-encoded the password.
- The team had two repositories (`caavon` and `app-cavoon`); we consolidated into the one submitted at INDIA.

✍️ Pick one and explain what you tried, what failed, and what you'd do differently.

## 4. Decision + judgment (4)

Facts you can use:
- Chose MongoDB over PostgreSQL, Firebase and Cloudflare D1 ([capability 01](../capabilities/01-mongodb-product-api.md)).
- Kept a `products.json` fallback so the static preview never shows an empty store.
- Answered the instructor's "why not Shopify?" question at JULIETT: agreed it's cheaper for a real small store, and documented Shopify as a possible headless back end.
- Chose to document the unfinished GCP deployment honestly rather than hide it.

✍️ Explain one decision in your words: what you weighed and what you gave up.

## 5. Experience + reflection (4)

✍️ What went well as a team? What would you change about how you led it (for example, requiring reviews before merging, earlier deployment)? What will you take into your next project?

## AI use

✍️ Write this in your own words. Facts to include:
- **Used AI (Claude) for:** reviewing the codebase, finding bugs (sign-in password leak, broken catalog, missing Kids wiring), writing the MongoDB API code and tests, drafting the JULIETT runbook and KILO documentation, and step-by-step Terminal and Atlas help.
- **What was wrong or incomplete:** it first recommended deleting the GCP workflow before reading the course requirements; a copy command it gave missed the `.github` folder; it first told me the old site was still broken when my browser was showing a cached page; several password-setup commands failed before one worked.
- **How I checked it:** ran the 8 API tests and 5 mobile tests, tested the site in the browser, confirmed the site reads the database by changing a price only in MongoDB, and reviewed each PR's file list before merging.
- ✍️ **What I still needed to understand myself:** …

## Resume bullet

✍️ Example to adapt:
> Led a 3-person capstone team building Caavon, a fashion storefront and React Native app (Node.js, Express, MongoDB Atlas); built the product API with 8 automated tests and GitHub Actions CI, and ran issue-driven development through pull requests and staged releases.

## 30-second explanation

✍️ …

## My role (accurate)

✍️ …
