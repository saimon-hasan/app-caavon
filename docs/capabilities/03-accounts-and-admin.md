# Capability 03: Customer Accounts + Admin Product Editor

**Lead:** Anthony Guerrero
**Code:** [`public/app.js`](../../public/app.js) (`#account`, `#account/create` routes) · [`public/index.html`](../../public/index.html) (admin bar and product editor)
**Commits:** [sign up page](https://github.com/saimon-hasan/app-caavon/commit/ae0f5d19fae0949e106b87b9c423c4af1df431ac) · [add admin login](https://github.com/saimon-hasan/app-caavon/commit/7e8491239fed6eac34bc1488b6d47ecbacc6d69f)

> **[UPDATE]** Anthony: review this, correct anything that doesn't match your intent, and add your own options and lessons in your words.

## Problem / need

At JULIETT, the account page only said "not available yet." Our INDIA plan listed accounts as a next feature, and a store owner needs a way to update product names, prices and descriptions without editing code.

## Options considered

| Option | Pros | Cons |
|---|---|---|
| **Client-side demo** (browser only) | Fast to build; shows the full user flow for the demo | Not secure; data stays in one browser |
| Express sessions + MongoDB `users` collection + bcrypt | Real accounts; passwords hashed; admin checked on the server | More work: password hashing, sessions, protected API routes |
| Hosted auth (Firebase Auth, Auth0, Clerk) | Secure, handles password resets | Another service and account to manage; integration time |
| Passport.js | Common Express library; many login strategies | Still needs sessions and a user store |

## Decision + tradeoffs

**Chose a client-side demo first** to get the sign-up and admin flows working and testable in the interface before KILO, and to leave the server-side design as the documented next step.

**Gave up:** real security. This version is a prototype of the user experience, not authentication.

## Implementation

- **Create account (`#account/create`):** name, email, password and confirmation (minimum 8 characters, browser-validated). Mismatched passwords show an error and focus the confirmation field. On success it says account creation isn't available yet, so nothing is sent or stored.
- **Admin sign-in (`#account`):** checks the email and password against a demo admin account defined in `public/app.js` (credentials are shown on the page for graders). On success it sets an admin flag in `localStorage` and shows an admin bar.
- **Product editor:** the admin picks a product and edits its name, price or description. Edits are validated (price must be a non-negative number), saved to `localStorage`, and applied to the catalog immediately through a `caavon-products-updated` event, so the shop, product pages and bag show the new values.
- Sign-out removes the admin flag.

## Thread

Sign in → `submit` handler compares email/password with the demo admin → `localStorage['caavon-admin-session'] = 'true'` → admin bar appears → editor form → validated edit saved to `localStorage['caavon-product-edits']` → `caavon-products-updated` event → `public/app.js` applies the edit to the loaded catalog → `render()` → updated price shows in the shop and bag.

## Evaluation

**What works:** the full flow is usable in the browser: validation messages, sign in and sign out, and edits that appear across the site immediately and survive a refresh.

**Diagnosed limitations (why this isn't real authentication)**
1. **Credentials are in the website code**, which every visitor downloads, so they aren't secret.
2. **Admin mode is a browser flag.** Anyone can type `localStorage.setItem('caavon-admin-session','true')` in the developer console and become "admin."
3. **Edits are local.** They change only that one browser and never reach MongoDB, so customers don't see them.
4. **Sign-up stores nothing.**

**How to make it real (next steps)**
1. `users` collection in MongoDB with passwords hashed using bcrypt; `POST /api/signup` and `POST /api/login`.
2. Server-side sessions (`express-session` with a MongoDB store) or signed tokens; an `isAdmin` check on the server.
3. Admin-only `PUT /api/products/:id` that writes to MongoDB, so edits reach every customer.
4. Remove the demo credentials from the client before any public launch.

**Lesson:** a working interface is not the same as a secure feature. Authentication has to be enforced on the server, because anything in the browser can be changed by the user.
