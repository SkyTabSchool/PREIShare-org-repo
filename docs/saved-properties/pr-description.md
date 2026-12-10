# Pull request proposal: Saved Properties shortlist

## Proposal identity

This document is a proposal to merge the branch `feature/saved-properties` into `main` (`docs/saved-properties/delivery-plan.md`, `docs/saved-properties/demo-script.md`).
It is not a second copy of the PREIshare app, not a new repository, and not a new hosting project (`docs/saved-properties/demo-script.md`, `docs/saved-properties/delivery-plan.md`, `docs/saved-properties/feature-brief.md`).
It does not replace `docs/onboarding/pr-description.md`. That Sprint 1 file stays as it is.

Status: not opened yet. Not merged. Not verified on the Production URL (`docs/saved-properties/delivery-plan.md`, `docs/saved-properties/production-readiness.md`).
Opening the pull request is the next step. Merging waits until the existing checks are green and a human has reviewed (`docs/saved-properties/delivery-plan.md`).

## User-visible change

A signed-in investor can:

- Save and remove listings, open a sign-in-only `/saved` page, and see More Like This by reusing `match_properties` (`docs/saved-properties/delivery-plan.md`, quoting `docs/saved-properties/feature-brief.md`).
- Save and remove one listing from the button labeled Save, Working, or Saved (`src/components/listings/SavePropertyButton.tsx`). That button is on listing cards (`src/components/listings/ListingCard.tsx`) and on search results (`src/components/search/SearchResults.tsx`). Save and remove run through `src/server/saved-properties.ts`.
- Open `/saved`. Unsigned visitors are redirected to `/login` before saved rows load (`src/routes/saved.tsx`).
- See More like this on a saved row (`src/components/saved/MoreLikeThis.tsx`, rendered from `src/routes/saved.tsx`). That block calls `searchPropertiesByText` (`src/lib/property-search.ts`), which uses the existing `match_properties` function (`supabase/migrations/20250315000001_match_properties_function.sql`).

This proposal does not add a new app, a second listings table, a second embedding column, a second CI workflow, or a new Vercel project (`docs/saved-properties/feature-brief.md`, `docs/saved-properties/delivery-plan.md`). The shortlist table is `public.saved_properties`. The migration says it does not create or alter the listings table (`supabase/migrations/20260415000000_saved_properties.sql`).

## Privacy risk

One investor must not read or change another investor's saved rows. `public.saved_properties` has row level security, and the select, insert, update, and delete policies allow a row only when `user_id = auth.uid()` (`supabase/migrations/20260415000000_saved_properties.sql`). The server module says `user_id` comes from `auth.getUser()`, and the saved-properties policies still apply (`src/server/saved-properties.ts`). `src/routes/saved.tsx` redirects a visitor with no sponsor session to `/login`.

Rehearsal evidence: not observed. `docs/saved-properties/demo-rehearsal.md` records script step 7 as failed: sign-out landed on "Sponsor sign in", Investor B was not signed in, and Investor B's Saved page was not observed. Its privacy note says a second test account was not available, the check was not run, and "Privacy between two investors was not tested. I am not calling it proven."

## How to demo

Follow `docs/saved-properties/demo-script.md`. The script's talk track says to open More like this before removing the only saved row, because removing the row takes that block with it. The script also has a search-results beat and an Investor B beat. Those are in that file. They are not extra steps invented here.

1. Sign in as Investor A. Click Sign in on the existing Sponsor sign in page. Expect the PREIshare sponsor dashboard, this account's email or the words Signed-in sponsor, and the nav that includes Saved (`docs/saved-properties/demo-script.md`).
2. Save a property from a card. On Your property listings, click the button that says Save. Expect the label to change to Working, then Saved (`docs/saved-properties/demo-script.md`).
3. Open Saved. Click the nav label Saved. Expect the address to end in `/saved`, the title Saved properties, the line "Properties you saved. This page loads your shortlist only.", and the property just saved. Do not expect a user id box (`docs/saved-properties/demo-script.md`).
4. Open More like this. Point at the More like this block on a saved row. Expect the heading "More like this". If it is still loading, expect "Looking for similar listings…". If nothing matches, expect "No similar listings yet". If the lookup fails, expect "Similar listings could not be loaded. Try again later." (`docs/saved-properties/demo-script.md`).
5. Remove one. Click the button labeled Saved. Expect that property to leave this account's shortlist. The button can say Working, then Save (`docs/saved-properties/demo-script.md`).

Rehearsal result (from `docs/saved-properties/demo-rehearsal.md` only): not an overall pass. On the local development server, the signed-in account saved the Test listing from Your property listings (worked), opened Saved properties (worked; the row heading was "Saved property", not "Test"), and saw More like this with three listings (worked). Remove was recorded as worked only after the Test button had returned to Save and was clicked again; the shortlist then said "You have not saved any properties yet." Saving from PREIshare property search failed: the button returned to Save and the alert said "Could not save this property." A signed-out visit to `/saved` was sent to Sponsor sign in (worked). The second-investor check was not observed. This was not the Production URL.

## Checks that must be green before merge

Source: `.github/workflows/pr-ci.yml`. Do not edit that file. Do not add a workflow.

Job name copied from that file: Install Dependancies

The job id in that file is `ci`. The workflow name is PR CI. These existing step names must pass, spelled as that file spells them:

- Install dependencies
- Typecheck
- Build
- Lint
- Test

A green check means those automated steps passed. It is not human approval. It is not Production proof (`docs/saved-properties/delivery-plan.md`).

## Limits

- An AI review may advise only. It must not approve, merge, or declare PREIshare safe (`docs/ci/ai-pr-review-prompts.md`).
- Do not paste EXAMPLE_ONLY lines from that file. They are a shape sample, not findings about this branch. `docs/ci/ai-pr-review-prompts.md` contains no EXAMPLE_ONLY lines, so this note pastes none.
- No passwords, service-role keys, or connection strings belong in this note (`docs/saved-properties/delivery-plan.md`, `docs/ci/ai-pr-review-prompts.md`).

## Claim check

| Claim | Evidence file already on this branch | Matches? |
| --- | --- | --- |
| Investor can open a signed-in /saved page | `src/routes/saved.tsx` | yes |
| Save and remove appear on cards and search results | `src/components/listings/ListingCard.tsx`, `src/components/search/SearchResults.tsx`, `src/components/listings/SavePropertyButton.tsx` | yes |
| Shortlist is private to the signed-in investor | `supabase/migrations/20260415000000_saved_properties.sql` | yes |
| Rehearsal result above | `docs/saved-properties/demo-rehearsal.md` | yes |
| Required checks are the steps Install dependencies, Typecheck, Build, Lint, and Test | `.github/workflows/pr-ci.yml` | yes |

The two-investor rehearsal is not in the "yes" on the privacy row. That row matches the migration policies. `docs/saved-properties/demo-rehearsal.md` says that check was not observed.

## Out of scope

This file does not open the pull request, merge it, or prove the Production URL (`docs/saved-properties/delivery-plan.md`).
