# Saved properties verification checklist

Use this list before review. Check a box only when you have evidence. Do not paste API keys, passwords, or `.env` lines into this file.

Sources: `docs/saved-properties/feature-brief.md`, `docs/saved-properties/data-model.md`.

## A. Two-investor thought experiment

Imagine two signed-in investors, A and B, and one listing that already exists. A saves it. B is a different account. Walk the cases below against the server function and the row policies. A hidden Save button is not isolation.

- [x] A's saved row is keyed to A's user id from the session (`auth.getUser()` in `src/server/saved-properties.ts`). The browser sends a property id only. `propertyIdFromBrowser` rejects a body that includes `userId` or `user_id`.
- [x] B's shortlist does not include A's row. `listSavedProperties` reads `user_id` equal to the session user, then keeps a row only when `savedRowBelongsToUser(rowUserId, sessionUserId)` is true. The 2026-12-10 rehearsal also showed Investor B's Saved page without Investor A's cropland row.
- [x] B cannot remove A's row. `removeSavedProperty` returns an error when the stored `user_id` is not the session user id. A can still remove A's own row. This box is the code path. A second account was not used to call remove against A's row.
- [x] Same id, different id, and missing id match the function. `savedRowBelongsToUser` returns true only when `rowUserId` and `sessionUserId` are the same non-empty string. A different id returns false. `null`, `undefined`, or `''` on either argument returns false.
      Evidence: `src/server/saved-properties.test.ts` asserts those three cases with no database call.
- [ ] The database refuses the other investor's rows. `supabase/migrations/20260415000000_saved_properties.sql` enables RLS and defines `saved_properties_select_own`, `saved_properties_insert_own`, `saved_properties_update_own`, and `saved_properties_delete_own`, each comparing `user_id` to `auth.uid()`. This module uses `createRequestSupabase` (anon key plus the sponsor session), so those policies still apply. A direct two-account database test was not run on 2026-12-10.

## B. `/saved` sign-in gate

- [x] A visitor who is not signed in cannot open the shortlist. `src/routes/saved.tsx` calls `readSponsorSession` in `beforeLoad` and redirects to `/login` before `listSavedProperties` runs. This is the same gate as `/dashboard`. The 2026-12-10 rehearsal opened `/saved` after sign-out and landed on Sponsor sign in.
- [x] A signed-in investor sees the Saved properties page. An empty shortlist links to `/search`. A failed load shows the alert "Your saved properties could not be loaded." Each saved row shows the listing title (or "Saved property"), location and description when present, and More Like This. Investor A saw the cropland title and "Redwood Falls, MN". Investor B saw "You have not saved any properties yet." and the Search properties link. The failed-load alert was not on screen.

## C. Save and remove on listing cards and search results

- [ ] Each listing card can save and remove. `src/components/listings/ListingCard.tsx` renders `SavePropertyButton` with that listing's id. The card is used on `src/routes/dashboard/listings/index.tsx`. Not true on 2026-12-10: `ListingCard.tsx` does not render `SavePropertyButton`. Investor A's Your property listings page had no card and no Save button.
- [x] Each search result can save and remove. `src/components/search/SearchResults.tsx` renders `SavePropertyButton` with that hit's id. Results render from `src/routes/search.tsx`. The rehearsal saved the cottage and later clicked Saved to remove it.
- [x] The button calls the existing server functions and sends `{ propertyId }` only. Unsaved label is Save and calls `saveProperty`. Saved label is Saved and calls `removeSavedProperty`. The in-flight label is Working. A failed call shows the server error and leaves the previous saved state. The rehearsal saw Save, Working, and Saved. A failed call was not on screen.

## D. More Like This reuse

- [x] A saved row reuses the existing similarity search. `src/routes/saved.tsx` renders `MoreLikeThis` with `saved.property_id`. `src/components/saved/MoreLikeThis.tsx` loads that listing's title, description, and city, then calls `searchPropertiesByText`. The text now comes from `public.properties`.
- [x] `searchPropertiesByText` in `src/lib/property-search.ts` ranks with the existing `match_properties` function. This feature does not add an embedding column or a new match function.
- [x] Similar titles exclude the saved listing and stop at three. The component shows "Looking for similar listings…", "Similar listings could not be loaded. Try again later.", or "No similar listings yet." when those states apply. The rehearsal saw three titles on each block and did not see the saved row inside its own block. The loading sentence was seen on a later visit. The empty and error sentences were not on screen.

## E. Existing typecheck and test scripts

Run these from the repository root. They are the scripts already named in `package.json` and already executed by `.github/workflows/pr-ci.yml` on pull requests. Do not add a second GitHub Actions workflow.

- [x] `npm run typecheck` (`tsc --noEmit -p tsconfig.typecheck.json`) exits 0.
- [x] `npm run test` (`vitest run`) exits 0, including `src/server/saved-properties.test.ts`. The green `Install Dependancies` run on `9c6d4b3` is https://github.com/SkyTabSchool/PREIShare-org-repo/actions/runs/48682320986/job/149636084391.

## F. Sign-off

- [x] I ran `npm run typecheck` and `npm run test` after the last change. Both exited 0 before commit `9c6d4b3`, and the pull request check on that commit is green.
- [x] No API keys, passwords, or environment-variable values are in this file.
