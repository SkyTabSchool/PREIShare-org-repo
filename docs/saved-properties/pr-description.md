# Pull request: Saved Properties shortlist

## Proposal identity

This document describes the open pull request that merges `feature/saved-properties` into `main` (`docs/saved-properties/delivery-plan.md`, `docs/saved-properties/demo-script.md`).
It is not a second copy of the PREIshare app, not a new repository, and not a new hosting project (`docs/saved-properties/demo-script.md`, `docs/saved-properties/delivery-plan.md`, `docs/saved-properties/feature-brief.md`).
It does not replace `docs/onboarding/pr-description.md`. That Sprint 1 file stays as it is.

Status: pull request #3 is open — https://github.com/SkyTabSchool/PREIShare-org-repo/pull/3. Not merged. Not verified on the Production URL (`docs/saved-properties/delivery-plan.md`, `docs/saved-properties/production-readiness.md`).
Head when this note was written: `9c6d4b319e4c4d9fa2a841fe3dfa5dc247e5467b`.
Merging waits until a human review passes. A green check is not permission to merge (`docs/saved-properties/delivery-plan.md`, `docs/saved-properties/human-review-record.md`).

## User-visible change

A signed-in investor can keep a private shortlist of catalog properties they chose to save.

- Save and remove one catalog row from the button labeled Save, Working, or Saved (`src/components/listings/SavePropertyButton.tsx`). That button is on search results (`src/components/search/SearchResults.tsx`). It is not on sponsor listing cards. `src/components/listings/ListingCard.tsx` does not render it. Save and remove run through `src/server/saved-properties.ts`.
- A later search shows Saved on a hit this account already saved. `src/routes/search.tsx` loads the shortlist after a successful search and passes those property ids to the results.
- Open `/saved`. Unsigned visitors are redirected to `/login` before saved rows load (`src/routes/saved.tsx`). A saved row shows the title, description, and place loaded from `public.properties` (`src/server/saved-properties.ts`). `/saved` has no Save or Saved button. Removing a row is the Saved button on a search result.
- See More like this on a saved row (`src/components/saved/MoreLikeThis.tsx`, rendered from `src/routes/saved.tsx`). That block reads title, description, and city from `public.properties`, then calls `searchPropertiesByText` (`src/lib/property-search.ts`), which uses the existing `match_properties` function (`supabase/migrations/20250315000001_match_properties_function.sql`).

The shortlist table is `public.saved_properties`. `supabase/migrations/20260415000000_saved_properties.sql` creates it. `supabase/migrations/20261210000000_saved_properties_reference_properties.sql` points `property_id` at `public.properties (id)`. Search and `match_properties` return those ids. `public.property_listings` stays the sponsor inventory. This change does not add a new app, a second embedding column, a second CI workflow, or a new Vercel project (`docs/saved-properties/feature-brief.md`, `docs/saved-properties/delivery-plan.md`).

## Privacy risk

One investor must not read or change another investor's saved rows. `public.saved_properties` has row level security, and the select, insert, update, and delete policies allow a row only when `user_id = auth.uid()` (`supabase/migrations/20260415000000_saved_properties.sql`). The server module says `user_id` comes from `auth.getUser()`, and the saved-properties policies still apply (`src/server/saved-properties.ts`). `src/routes/saved.tsx` redirects a visitor with no sponsor session to `/login`.

Rehearsal evidence: on the local development server, Investor B's Saved page did not list the cropland row that was still on Investor A's shortlist (`docs/saved-properties/demo-rehearsal.md`). That screen does not by itself show the database policies refusing the other account. A direct read, insert, update, and delete with two accounts was not run. `docs/saved-properties/human-review-record.md` marks privacy needs-info.

## How to demo

Follow `docs/saved-properties/demo-script.md`. The script's talk track says to open More like this before removing the only saved row, because removing the row takes that block with it. The script also has a search-results beat and an Investor B beat.

1. Sign in as Investor A on the existing Sponsor sign in page. Expect the PREIshare sponsor dashboard, this account's email or the words Signed-in sponsor, and the nav that includes Saved.
2. On PREIshare property search, click Save on one result. Expect the label to change to Working, then Saved. A result this account already saved shows Saved.
3. Open Saved. Expect the address to end in `/saved`, the title Saved properties, the line "Properties you saved. This page loads your shortlist only.", and the catalog title and place. Do not expect a user id box. Do not expect a Save or Saved button on this page.
4. Open More like this on a saved row. Expect the heading "More like this" and similar catalog titles. The saved row is not listed inside its own block.
5. Return to search and click the button labeled Saved. Expect that property to leave this account's shortlist. The button can say Working, then Save.

Your property listings does not offer this Save button. Sponsor listing cards are not the shortlist control.

Rehearsal result (from `docs/saved-properties/demo-rehearsal.md` only): not an overall pass. On http://127.0.0.1:3001, Investor A signed in (worked). Your property listings had no card and no Save button (failed). Search save of the cottage went Save, Working, Saved (worked). Saved properties showed the cottage and cropland titles and places (worked). More like this listed three titles on each row (worked). Remove worked from the search result, and the cottage left the shortlist (worked). Investor B's Saved page said "You have not saved any properties yet." and did not list the cropland row (worked). A signed-out visit to `/saved` landed on Sponsor sign in (worked). This was not the Production URL.

## Checks that must be green before merge

Source: `.github/workflows/pr-ci.yml`. Do not edit that file. Do not add a workflow.

The existing pr-ci check already runs these (`docs/saved-properties/delivery-plan.md`, `.github/workflows/pr-ci.yml`):

- install
- typecheck
- build
- lint
- test

On `9c6d4b319e4c4d9fa2a841fe3dfa5dc247e5467b`, the check named `Install Dependancies` completed success: https://github.com/SkyTabSchool/PREIShare-org-repo/actions/runs/48682320986/job/149636084391.

A green check means those automated steps passed. It is not human approval. It is not Production proof (`docs/saved-properties/delivery-plan.md`). `docs/saved-properties/human-review-record.md` still says ready for the later merge step: no.

## Limits

- An AI review may advise only. It must not approve, merge, or declare PREIshare safe (`docs/ci/ai-pr-review-prompts.md`).
- Do not paste EXAMPLE_ONLY lines from that file. They are a shape sample, not findings about this branch. `docs/ci/ai-pr-review-prompts.md` contains no EXAMPLE_ONLY lines, so this note pastes none.
- No passwords, service-role keys, or connection strings belong in this note (`docs/saved-properties/delivery-plan.md`, `docs/ci/ai-pr-review-prompts.md`).

## Claim check

| Claim | Evidence file already on this branch | Matches? |
| --- | --- | --- |
| Investor can open a signed-in /saved page | `src/routes/saved.tsx` | yes |
| Save and remove appear on search results | `src/components/search/SearchResults.tsx`, `src/components/listings/SavePropertyButton.tsx` | yes |
| Save and remove appear on listing cards | `src/components/listings/ListingCard.tsx` | no |
| Shortlist rows point at public.properties | `supabase/migrations/20261210000000_saved_properties_reference_properties.sql` | yes |
| Shortlist policies compare user_id to auth.uid() | `supabase/migrations/20260415000000_saved_properties.sql` | yes |
| Rehearsal result above | `docs/saved-properties/demo-rehearsal.md` | yes |
| Required checks are install, typecheck, build, lint, and test | `.github/workflows/pr-ci.yml` | yes |

The privacy row matches the migration policies. The two-investor screen was observed locally. A direct database test with two accounts was not run.

## Out of scope

This file does not merge the pull request and does not prove the Production URL (`docs/saved-properties/delivery-plan.md`).
