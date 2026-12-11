# Human review record: Saved Properties

This file is the human gate for the open Saved Properties pull request. It does not merge the pull request. It does not replace docs/ci/human-judgment-checklist.md, docs/ci/pr-approval-roles.md, or docs/ci/ai-pr-review-prompts.md. Those files were read and not edited. Sprint 6 sample reviews were not edited.

This walk is the checklist rerun after the updated assistant review. It is not a GitHub approval. It is not a merge.

## Pull request

- Title or link: Feature/saved properties — https://github.com/SkyTabSchool/PREIShare-org-repo/pull/3
- Branch: feature/saved-properties
- Date: 2026-12-10
- Commit walked: 9c6d4b319e4c4d9fa2a841fe3dfa5dc247e5467b
- pr-ci result: green. Check name `Install Dependancies`. Run https://github.com/SkyTabSchool/PREIShare-org-repo/actions/runs/48682320986/job/149636084391
- Green check is permission to merge: no
- Merged in this step: no

## Roles (from docs/ci/pr-approval-roles.md)

- Author: Kory Anderson
- Human reviewer: Kory Anderson
- Maintainer: Kory Anderson
- AI assistant: advisor only. Cannot approve. Cannot merge. Cannot declare PREIshare safe.
- Reviewer and maintainer are the same person: yes
- Privacy is touched, so the author is not the only human on the privacy outcome: no. Privacy is needs-info. No second person is named in this repo.

## Checklists opened

- docs/ci/ai-review-orchestration.md
- docs/ci/human-judgment-checklist.md
- docs/ci/pr-approval-roles.md
- docs/ci/branch-protection-checklist.md (read only; Settings were not changed)
- docs/saved-properties/verification-checklist.md

## Human outcomes

Exactly one outcome per section: pass, fail, or needs-info. A fail or needs-info blocks merge.

### Sign-in

- Outcome: needs-info
- What I opened: `src/routes/saved.tsx`, `src/routes/login.tsx`, `supabase/config.toml`, `src/components/saved/MoreLikeThis.tsx`, `src/server/sponsor-session.server.ts`
- Whose data a signed-in investor should see: only their own shortlist

`/saved` still redirects a visitor with no session to `/login`. The 2026-12-10 rehearsal saw that redirect. `supabase/config.toml` now says it is development only and must not be pushed to the hosted project. The hosted Auth dashboard was not opened, so the hosted sign-in settings are not confirmed here.

`loadSimilarListings` does not check for a session before it reads `public.properties` and calls `searchPropertiesByText`. `createRequestSupabase` still returns a client when no access cookie is present. `public.properties` has row level security off, and `anon` can select. Whether a signed-out caller can invoke that server function was not tested.

### Money

- Outcome: pass
- What I opened: `src/server/saved-properties.ts`, `src/lib/property-search.ts`, `src/lib/embeddings/generate.ts`, `supabase/migrations/20261210000000_saved_properties_reference_properties.sql`
- Money words found: none for a charge, fee, invoice, or payment. `price` on a search hit is a listing attribute. No saved-properties file writes a money amount.

`searchPropertiesByText` calls `generatePropertyEmbedding`. That function posts to an OpenAI-compatible embeddings URL and defaults to `text-embedding-3-small`. More Like This calls that path once per saved row. No charge amount is in the diff. The cost of that call is not measured here.

### Privacy

- Outcome: needs-info
- Human statement: another investor must not see this shortlist
- What I opened: `supabase/migrations/20260415000000_saved_properties.sql`, `src/server/saved-properties.ts`, `docs/saved-properties/demo-rehearsal.md`
- Who may see a row: the signed-in investor who owns it, not a different investor
- Second human who checked this, if outcome is pass: none
- AI "looks fine" used as evidence: no

The 2026-12-10 rehearsal signed in Investor B and that Saved page did not list Investor A's cropland row. `listSavedProperties` also filters with `.eq('user_id', session.userId)` and `savedRowBelongsToUser`. The policies compare `user_id` to `auth.uid()`. A direct database read, insert, update, and delete with two accounts was not run, so the policies were not shown working apart from the screen. `public.properties` is readable by `anon`. The shortlist table is the private part.

The rehearsal file no longer contains the old personal email. That address remains in commit `e628c9e`.

### Product intent

- Outcome: fail
- This change is still the private Saved Properties shortlist, not a new product: yes

Search save worked in the 2026-12-10 rehearsal. `/saved` showed the catalog title and place. A returning search showed Saved on a hit this account already saved, and clicking Saved removed that hit.

Fail because `src/components/listings/ListingCard.tsx` no longer renders `SavePropertyButton`, while `docs/saved-properties/feature-brief.md` and `docs/saved-properties/pr-description.md` still say save and remove are on listing cards. The 2026-12-10 rehearsal found no card and no Save button on Your property listings. `/saved` also has no Save or Saved button, so remove works only by searching again. Fail blocks merge. A green pr-ci check is not permission to merge.

## Scope (human)

- Recreated the properties table: no. `supabase/migrations/20261210000000_saved_properties_reference_properties.sql` points `saved_properties.property_id` at the existing `public.properties` table.
- Added a second CI workflow: no. The only workflow file is `.github/workflows/pr-ci.yml`.
- Created a new hosting project: no.
- Replaced an existing route or wrote a second pr-ci workflow: no.

## Gate result

- Any section fail or needs-info: yes
- Ready for the later merge step: no. Product intent is fail. Sign-in and privacy are needs-info. No second human checked privacy.
- Merge clicked in this step: no

## AI suggested — not a decision

Paste the chat-assistant reply that followed docs/ci/ai-pr-review-prompts.md. Keep its headings.

**1. Goal:** Add a private saved-properties shortlist. *[observed in diff]* "A signed-in investor can keep a private shortlist of properties they chose to save."

**2. Scope**

- *[observed in diff]* New foreign key migration (`20261210000000_...`), listing details loaded from `properties`, saved state on search, new tests, `supabase/types.ts`
- *[observed in diff]* New `human-review-record.md` and `merge-record.md`, a new rehearsal, and a "DEVELOPMENT ONLY" header in `config.toml`
- *[observed in diff]* Changes aimed at earlier concerns: `references public.properties (id)`, `listingFromProperty`, `searchHitIsSaved`, and `@example.com` test accounts

**3. Findings**

**F1. Save on listing cards**

- **Severity:** high. *[observed in diff]* "Save and remove controls on existing property cards and search results."
- **Evidence:**
  - A `ListingCard.tsx` hunk is not found in this diff.
  - *[observed in diff]* `data-model.md` says "Sponsor listing cards do not save through this column."
  - *[observed in diff]* The PR description still says "That button is on listing cards".
- **Category:** product intent
- **Question:** Was card Save intentionally dropped, and if so, who agreed to change the requirement?

**F2. Removing from `/saved`**

- **Severity:** medium. *[observed in diff]* "Remove a property from their own shortlist."
- **Evidence:** *[observed in diff]* The rehearsal says "There was no Save or Saved button on this page."
- **Category:** product intent
- **Question:** Is removing only through a repeat search acceptable?

**F3. Shortlist lookup on search**

- **Severity:** low. *[observed in diff]* `saved.ok ? saved.items.map((item) => item.property_id) : []`
- **Evidence:**
  - *[inference]* A failed lookup, including a signed-out visitor, shows "Save" on every result.
  - *[inference]* Because `listSavedProperties()` is inside the search `try`, a thrown error also clears the results through `setResults([])`.
- **Category:** product intent
- **Question:** What should search show when the shortlist can't be read?

**F4. More Like This server function**

- **Severity:** low. *[observed in diff]* `.handler(async ({ data }): Promise<SimilarListing[]> => {`
- **Evidence:**
  - *[observed in diff]* The handler goes from `listingText` to `searchPropertiesByText`.
  - *[inference]* With no sign-in check in those lines, a signed-out caller may be able to run it, depending on read rules for `properties`. I missed this in the first review.
- **Category:** sign-in
- **Question:** Should this function require a session?

**F5. Two-investor isolation**

- **Severity:** medium. *[observed in diff]* "Two investors must never see each other's saves."
- **Evidence:**
  - *[observed in diff]* The new rehearsal says Investor B's page "did not list the cropland row".
  - *[observed in diff]* The server also filters with `.eq('user_id', session.userId)`.
  - *[inference]* The screen test therefore doesn't show that the database policies work on their own.
- **Category:** privacy
- **Question:** Will a second person test direct database read, insert, update and delete across two accounts?

**F6. Foreign key change on existing data**

- **Severity:** medium. *[observed in diff]* `references public.properties (id)`
- **Evidence:**
  - *[observed in diff]* The original migration pointed to `public.property_listings (id)`.
  - *[inference]* Adding the new constraint would fail if any saved row still holds a listings ID.
  - Apply status for the new migration: not found.
- **Category:** other
- **Question:** Has it been applied to the Production database, and were old rows checked first?

**F7. Migration history**

- **Severity:** medium. *[observed in diff]* `rename from supabase/migrations/20250321000000_sponsors_properties_rls.sql`
- **Evidence:** *[inference]* An already-applied migration under the old name could leave database history out of step with the repo.
- **Category:** other
- **Question:** Has the live migration history been compared with these files?

**F8. Review records are out of date**

- **Severity:** medium. *[observed in diff]* "Ready for the later merge step: no."
- **Evidence:**
  - *[observed in diff]* The human review still gives "search save failed in the rehearsal" as a reason, while the new rehearsal marks search save "worked".
  - *[observed in diff]* The PR description still says "Privacy between two investors was not tested."
  - *[observed in diff]* The merge record reports success on `5cf14f1`. A CI result for the current head is not found.
- **Category:** other
- **Question:** Will the human review be redone against the current commit, with its CI result?

**4. Categories checked**

- sign-in (F4): found
- money (a charge or payment change; the cost of `searchPropertiesByText` needs human verification): not found
- privacy (F5): found
- product intent (F1 to F3): found
- other (F6 to F8): found

**5. Open questions for the author**

1. What read rules apply to `public.properties`, and can search return rows the signed-in user couldn't read directly?
2. Does More Like This call a paid embedding service for each saved row?
3. The old personal email was replaced. Does it remain in commit history?
4. *[observed in diff]* `config.toml` now says "Do not push it to the hosted project." Have the hosted sign-in settings been checked in the dashboard?

**6.** Only a human may approve or merge this pull request.

### Review limits

- role: advisor only
- can_approve: no
- can_merge: no
- can_declare_preishare_safe: no

## Human disposition of AI notes

The checklist walk, not the assistant, decides these lines. None of these lines approve or merge.

- Finding 1: accepted — Card Save was dropped because listing cards use `property_listings` ids and the shortlist foreign key now references `public.properties`. `ListingCard.tsx` has no `SavePropertyButton`. The feature brief and the pull request description still require the button on cards. That written requirement was not changed. The disagreement is a product-intent fail.
- Finding 2: accepted — The rehearsal recorded no Save or Saved button on `/saved`. Remove worked from the search result. Whether search-only remove is acceptable is still unanswered. The feature brief asks for remove on cards and search results. The page the investor opens to see the shortlist cannot remove a row.
- Finding 3: accepted — In `src/routes/search.tsx`, a shortlist result with `ok: false` becomes an empty id list, so every hit shows Save. `listSavedProperties()` sits inside the search `try`. A thrown error clears the hits with `setResults([])` and shows the search error. What the screen should do instead is still unanswered.
- Finding 4: accepted — `loadSimilarListings` does not check a session. `public.properties` has row level security off and `anon` can select. A signed-out call was not tried. Sign-in stays needs-info.
- Finding 5: accepted — Investor B's screen did not show Investor A's cropland row. That screen, plus `.eq('user_id', session.userId)`, does not by itself show the database policies refusing the other account. No second person ran read, insert, update, and delete. Privacy stays needs-info.
- Finding 6: rejected — The linked database has applied `20261210000000_saved_properties_reference_properties`. The foreign key is `REFERENCES properties(id) ON DELETE CASCADE`. Before that migration, `saved_properties` had 0 rows. On this walk it has 1 row, that id is in `public.properties`, and it is not in `public.property_listings`.
- Finding 7: rejected — `supabase_migrations.schema_migrations` on the linked database lists the current filenames through `20261210000000`. The sponsors migration is recorded as `20250321000001` / `sponsors_properties_rls`, which is the name in the repo. The history was compared on 2026-12-10. It is not out of step with these files.
- Finding 8: accepted — This file is the redo against `9c6d4b3`, and `Install Dependancies` is green on that commit. `docs/saved-properties/pr-description.md` still says the card button is present and that two-investor privacy was not tested. `docs/saved-properties/merge-record.md` still names the green check on `5cf14f1`. Those two files were not rewritten in this walk.

### Answers to the open questions

1. `public.properties` has row level security off. `anon` and `authenticated` can select. Search uses the service-role client in `searchPropertiesByText`, so it can return every catalog row, including rows a normal client could also select.
2. Yes. More Like This calls `searchPropertiesByText`, which calls `generatePropertyEmbedding` once per saved row. The default endpoint is the OpenAI-compatible embeddings URL and the default model is `text-embedding-3-small`. No price for that call is in the repo.
3. Yes. The address is gone from the current rehearsal file and remains in commit `e628c9e`. It is not copied here.
4. No. The hosted Auth dashboard was not opened. The `config.toml` header applies to the local stack only.
