# Individual Experience Report: Saimon Hasan

**Role:** Project lead. I built the mobile app and the MongoDB product API, repaired the web storefront, set up our pull request and release process, and wrote the JULIETT and KILO documentation.

**Evidence:** [my commits](https://github.com/saimon-hasan/app-caavon/commits?author=saimon-hasan) · [my pull requests](https://github.com/saimon-hasan/app-caavon/pulls?q=is%3Apr+author%3Asaimon-hasan) · [my Issues](https://github.com/saimon-hasan/app-caavon/issues?q=author%3Asaimon-hasan) · [Capability 01](../capabilities/01-mongodb-product-api.md) · [Capability 02](../capabilities/02-mobile-app.md) · [KILO handoff](../kilo.md)

## 1. My contribution

- **Mobile app.** I built the React Native / Expo app for iPhone and Android: catalog, search and filters, product details, favorites, and a bag that is validated and saved on the device, with five automated tests ([PR #1](https://github.com/saimon-hasan/app-caavon/pull/1)).
- **Fixing the broken store.** In early November the website showed no products because `products.json` had been cut down to an invalid fragment. I opened [Issue #4](https://github.com/saimon-hasan/app-caavon/issues/4), fixed it on its own branch, merged it into `Dev-test` with [PR #5](https://github.com/saimon-hasan/app-caavon/pull/5), and released it to `main` with [PR #6](https://github.com/saimon-hasan/app-caavon/pull/6). The same change fixed a sign-in form that put passwords in the URL, cut our images from 88 MB to 4.8 MB, and removed 616 library files that should never have been committed.
- **MongoDB product API.** I set up our MongoDB Atlas database, wrote the seed script and the `/api/products` endpoints, made the website load products from the API with a safe fallback, and wrote 8 automated API tests.
- **Process and documentation.** I wrote the JULIETT demo runbook ([PR #8](https://github.com/saimon-hasan/app-caavon/pull/8)), added GitHub Actions so our tests run on every pull request, merged everyone's work for the final release ([PR #9](https://github.com/saimon-hasan/app-caavon/pull/9), [PR #10](https://github.com/saimon-hasan/app-caavon/pull/10)), and wrote the KILO handoff, capability docs and README.
- **Leading.** I presented at JULIETT, kept the team pointed at one repository, and organized the work for KILO.

## 2. Independent learning

Most of what I used on this project was not taught in class. I learned **MongoDB Atlas** from the setup screens and documentation: clusters, database users, network access, and connection strings. I learned the **MongoDB Node.js driver** by building the seed script and API, and **React Native with Expo** by building the mobile app. I also learned **GitHub Actions**, including running tests against a temporary MongoDB, and Node's built-in test runner.

Connection strings taught me the most, because I learned them by failing. I didn't know a password has to be URL-encoded inside a connection string, or that "authentication failed" and "URI malformed" point to completely different problems. Reading the error message carefully each time was faster than guessing.

## 3. Challenge + response

The hardest moment was connecting our app to MongoDB Atlas. My cluster had been paused, my IP wasn't allowed, and then the connection failed again and again: first because Atlas's template text `<db_username>:<db_password>` was still in the file, then because the password was empty, then "URI malformed," then "authentication failed." Each fix uncovered the next problem.

What worked was slowing down and treating each error as information. I checked the password's length without printing it on screen, made sure the database user existed, URL-encoded the password, and finally saw `Seeded 49 products`. Then I proved the site really reads the database by changing one price only in MongoDB and watching the website change.

The lesson I'm keeping: when something fails repeatedly, check one assumption at a time instead of retyping the same command. I'd also keep secrets out of screenshots and chat from the start. Because I shared the database password while troubleshooting, it had to be rotated at KILO.

## 4. Decision + judgment

The decision I'm most confident about is **choosing MongoDB, and keeping a fallback.** I compared MongoDB Atlas, PostgreSQL, Firebase and Cloudflare D1. MongoDB fit best because our products were already JSON and it works directly with our Express server. But GitHub Pages can't run a server, so I made the website try the API first and fall back to `products.json`. That way the store never shows up empty, even if the database is down. The tradeoff is that the catalog lives in two places until we add admin features that write to the database.

At JULIETT, our instructor asked why anyone would use our store when Shopify costs about $50 a month. I agreed that Shopify is the better choice for a real small store that only needs to sell. Our value is the custom experience and native app, and a realistic next step is using Shopify as the back end for checkout. Answering honestly was better than defending the project at any cost.

I also chose to report our unfinished GCP deployment honestly in the KILO handoff rather than present the project as more finished than it is.

## 5. Experience + reflection

What went well: the team built real features. Sean added the Kids collection, Anthony built the sign-up page and admin product editor, and our Issue → branch → pull request → release flow worked when we used it.

What I would change as the leader: I would **turn on branch protection from the first week**, so every change needs a teammate's review before merging. Twice, work went straight to `main` without review, and one unreviewed edit broke the whole store. I would also assign clear owners for each task in GitHub earlier, hold a short weekly meeting, and start deployment early instead of leaving it for the end, since that was the part we didn't finish.

Biggest takeaway: a feature that works on my screen is not finished. It needs tests, review, documentation and a plan for secrets before someone else can take it over. I'll bring that into my next job and into my research.

## AI use

I used AI (Claude) heavily on this project, and I want to be clear about how.

- **What I used it for:** reviewing our codebase and finding bugs (the password-in-URL sign-in form, the broken catalog, the half-finished Kids section); writing the MongoDB API code, seed script and tests; writing the GitHub Actions workflow; step-by-step help with Terminal, Git and MongoDB Atlas; and drafting our JULIETT runbook, KILO handoff, capability docs and this report from our project history. I reviewed and edited them.
- **What it did well:** it read the whole project quickly, explained errors in plain language, and tested code before giving it to me.
- **What was wrong or incomplete:** it first told me to delete our GCP deploy workflow before it had read the course requirements. One copy command it gave me missed the `.github` folder. It first thought our old site was still broken when my browser was showing a cached page. Several of its password-setup commands failed before one worked.
- **How I checked it:** I ran the 8 API tests and 5 mobile tests myself, tested the site in my browser, confirmed the website reads the database by changing a price only in MongoDB, watched GitHub Actions run the tests, and checked each pull request's file list before merging.
- **What I still had to understand myself:** how the pieces connect (website → API → database), why the fallback matters for GitHub Pages, what each Atlas setting does, and how to explain every decision in this report and in our capability docs.

## Resume bullet

> Led a 3-person capstone team building Caavon, a fashion storefront and React Native mobile app (Node.js, Express, MongoDB Atlas); built the product API with 8 automated tests and GitHub Actions CI, and ran issue-driven development through pull requests and staged releases.

## 30-second explanation

"Caavon is an online store for a clothing brand, with a website and a mobile app. I led a team of three. I built the mobile app in React Native and moved our product catalog into MongoDB behind an Express API, with automated tests that run on every pull request. The most useful thing I learned was process: our store broke once from a single unreviewed edit, so I set up an Issue, branch, review and release workflow, and I documented everything so another developer could take it over."

## My role (accurate)

Project lead on a three-person team. I built the mobile app, the MongoDB product API and tests, and the CI workflow; repaired the web storefront; ran our pull requests and releases; and wrote the JULIETT and KILO documentation. Anthony Guerrero built the sign-up page and admin product editor and wrote much of our INDIA proposal. Sean Clary added the Kids collection. AI assisted with code and documentation, as described above.
