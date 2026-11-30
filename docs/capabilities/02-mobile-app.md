# Capability 02: Mobile Shopping App (React Native + Expo)

**Lead:** Saimon Hasan · **Merged and released by:** Anthony Guerrero (PRs #2, #3)
**Code:** [`mobile/`](../../mobile/) · [Architecture notes](../../mobile/docs/architecture.md) · [Verification log](../../mobile/docs/verification.md) · [Tests](../../mobile/tests/bag.test.ts)

## Problem / need

Our INDIA user story is a customer shopping "on a phone or computer" who can "return when I'm ready to continue." The website works in a phone browser, but a native app lets customers keep their bag on the device and shop with phone-native navigation. A small brand would normally pay for an app builder on top of its store platform. This was also something not covered in class.

## Options considered

| Option | Pros | Cons |
|---|---|---|
| Separate Swift (iOS) and Kotlin (Android) apps | Best native performance | Two codebases and two languages; not realistic for our team in one semester |
| Mobile-friendly website only | Already exists | No app presence; bag storage depends on browser storage |
| **React Native + Expo (TypeScript)** | One codebase for iPhone and Android; JavaScript skills transfer; browser preview for development | Native builds still need testing on each platform; extra dependency chain |
| Flutter | Strong cross-platform UI | New language (Dart); no reuse of our JavaScript |

## Decision + tradeoffs

**Chose React Native with Expo and TypeScript.**

Three design decisions inside the app:

| Decision | Chose | Tradeoff |
|---|---|---|
| Data source | Bundle the catalog in the app | Works with no server or credentials, but prices don't update remotely |
| Bag storage | AsyncStorage on the device | No accounts needed, but no syncing across devices; uninstalling erases it |
| Money | Integer cents | No floating-point rounding errors in totals |

## Implementation

- **Screens (Expo Router):** Discover, catalog with search, audience/category filters and price sort, product details with photo, size and color selection, favorites, bag with quantity controls and subtotal, review screen, not-found screen.
- **State:** `src/state/model.ts` holds pure functions for bag updates, validation and totals; `src/state/ShopProvider.tsx` shares state and saves to the device.
- **Safety rules:** a size and color are required before adding; identical variants merge; quantities are capped at 10; stored data is versioned and re-checked against the catalog on startup, so deleted products or invalid sizes are dropped; storage failures show a banner instead of silently losing the bag.
- **Accessibility:** screen-reader labels and safe-area-aware layouts.

## Thread

Product page → choose size and color → **Add to bag** → `ShopProvider` validates the variant against the catalog → pure bag update in `model.ts` → saved to AsyncStorage → bag screen reads shared state → subtotal computed in cents from catalog prices → app restarts → stored bag is loaded, validated and restored.

## Evaluation

**It worked.**
- **5/5 automated bag tests pass**: variant merging, quantity caps and removal, dropping stale or invalid stored data, handling unexpected storage formats, and a full save/restore round trip. They now run in GitHub Actions on every pull request.
- TypeScript checking and Expo lint passed, and Expo exported iOS, Android and web bundles (Oct 27 verification log).
- Demonstrated live at JULIETT: the size-required validation, quantity 2 → $130.00 subtotal, and the bag restored after reload.

**Limitations (honest)**
- Not verified on physical iPhone or Android devices, only the browser preview and bundle export.
- Uses its own 13-product bundled catalog, not the MongoDB API (`/api/products`), so it doesn't share the website's 49 products yet.
- `npm audit` reports a Zod advisory inside Expo's CLI; the suggested automatic fix would downgrade Expo, so it wasn't applied.
- Using Expo Go during the demo requires a matching SDK version and the same Wi-Fi network.

**Next:** load products from `/api/products` with loading and error states, test on real devices, and decide whether bags should sync to accounts.
