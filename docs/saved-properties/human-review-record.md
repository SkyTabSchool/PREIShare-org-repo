# Human review record: Saved Properties

This file is the human gate for the open Saved Properties pull request. It does not merge the pull request. It does not replace docs/ci/human-judgment-checklist.md, docs/ci/pr-approval-roles.md, or docs/ci/ai-pr-review-prompts.md. Those files were read and not edited. Sprint 6 sample reviews were not edited.

## Pull request

- Title or link: Feature/saved properties - #3 — https://github.com/SkyTabSchool/PREIShare-org-repo/pull/3
- Branch: feature/saved-properties
- Date: 2026-12-10
- pr-ci result copied from docs/saved-properties/pr-ci-run-log.md: green (passed) for the SHAs that log names
- pr-ci run link or run id: feature run https://github.com/SkyTabSchool/PREIShare-org-repo/actions/runs/48482481619/job/148933224406 (SHA 870d86f96647587fd255a17011671e36ba0a446f); later log run https://github.com/SkyTabSchool/PREIShare-org-repo/actions/runs/48485546556/job/148943386870 (SHA 0e184069ad38258dffa0528fe2111424ef43c648). Current HEAD is e11a2571059f70bbe9884416dd2eaac97e6c238b, which that log does not name.
- Green check is permission to merge: no
- Merged in this step: no

The log's green runs are not current HEAD. This step does not treat pr-ci as green for e11a257. That does not by itself erase the four risk judgments below. It does block the later merge step.

## Roles (from docs/ci/pr-approval-roles.md)

- Author: Kory Anderson (git commits on this branch are under SkyTabSchool)
- Human reviewer: Kory Anderson
- Maintainer: Kory Anderson
- AI assistant: advisor only. Cannot approve. Cannot merge. Cannot declare PREIshare safe.
- Reviewer and maintainer are the same person: yes
- Privacy is touched, so the author is not the only human on the privacy outcome: no. Privacy is needs-info. No second person is named in this repo.

## AI suggested — not a decision

Paste the chat-assistant reply that followed docs/ci/ai-pr-review-prompts.md. Keep its headings.

**1. Goal:** Add a private saved-properties shortlist. *[observed in diff]* "A signed-in investor can keep a private shortlist of properties they chose to save."

**2. Scope** *[observed in diff]*

- Database: new `saved_properties` migration, edits to the `property_listings` migration, one migration rename, new `supabase/config.toml` and `.gitignore`
- Server and types: `saved-properties.ts`, its test, `saved-property.ts`, `types/index.ts`
- UI: `/saved`, Save button, More Like This, listing cards, search results, navigation, dashboard styles, generated route tree
- Docs: `docs/handoff/` and `docs/saved-properties/`

**3. Findings** (severity ratings are my inference from the quoted text)

**F1. Saving from search**

- **Severity:** high. *[observed in diff]* "Result: failed"
- **Evidence:**
  - *[observed in diff]* The rehearsal records the alert "Could not save this property."
  - *[observed in diff]* The migration has `references public.property_listings (id)`, but `saved-property.ts` says "Foreign key to the existing properties row."
  - *[inference]* Search may return IDs from a different table than the one the foreign key accepts. The `match_properties` definition is not in the diff, so this needs human verification.
- **Category:** product intent
- **Question:** Do the IDs from search exist in `property_listings`?

**F2. Whose listings can be saved**

- **Severity:** medium. *[observed in diff]* "Sponsors only see their own rows."
- **Evidence:**
  - *[observed in diff]* The listings select policy is `using (owner_id = auth.uid())`.
  - *[inference]* An investor using listing cards may only be able to save listings they own.
- **Category:** product intent
- **Question:** Is the shortlist meant for other people's listings, or only the signed-in account's own?

**F3. Saved rows have no listing details**

- **Severity:** medium. *[observed in diff]* `title: '',`
- **Evidence:**
  - *[observed in diff]* `toSavedProperty` also sets `description: null` and `location: null`.
  - *[observed in diff]* The rehearsal row was headed "Saved property", not "Test".
- **Category:** product intent
- **Question:** Should `/saved` load the real title, description and location?

**F4. Saved state and removal**

- **Severity:** medium. *[observed in diff]* "The Test button said Save, so I clicked Save"
- **Evidence:**
  - *[observed in diff]* Cards and search results both pass `initiallySaved={false}`.
  - *[observed in diff]* Each `/saved` row ends with `<MoreLikeThis propertyId={saved.property_id} />`, with no Save button in that file.
- **Category:** product intent
- **Question:** How should a returning investor remove a saved property?

**F5. Two-investor isolation**

- **Severity:** high. *[observed in diff]* "Two investors must never see each other's saves."
- **Evidence:**
  - *[observed in diff]* "Privacy between two investors was not tested."
  - *[observed in diff]* The migration defines own-row policies, and the added test calls only `savedRowBelongsToUser`.
- **Category:** privacy
- **Question:** Will someone test read, insert, update and delete with two accounts against the database before deciding?

**F6. Saving another owner's listing ID**

- **Severity:** low. *[observed in diff]* `with check (user_id = auth.uid());`
- **Evidence:**
  - *[observed in diff]* The insert policy checks the user, not access to `property_id`.
  - *[inference]* Foreign key checks bypass row level security, so a known ID from another owner could be saved.
- **Category:** privacy
- **Question:** Should inserting require that the user is allowed to see the listing?

**F7. Account identifiers in docs**

- **Severity:** low. *[observed in diff]* "Test investor label (no password):"
- **Evidence:** *[observed in diff]* That line is followed by a personal email address, and `data-model.md` records an "Existing Supabase project label".
- **Category:** privacy
- **Question:** Should these be replaced with placeholders, including in commit history if needed?

**F8. Migration history**

- **Severity:** medium. *[observed in diff]* `rename from supabase/migrations/20250321000000_sponsors_properties_rls.sql`
- **Evidence:**
  - *[observed in diff]* The older listings migration is also edited to add `drop policy if exists` lines.
  - *[inference]* The live database's migration history may not match the repo.
- **Category:** other
- **Question:** Were these migrations already applied, and has the history been checked?

**F9. New auth configuration**

- **Severity:** low. *[observed in diff]* `minimum_password_length = 6`
- **Evidence:**
  - *[observed in diff]* The file also sets `enable_confirmations = false`.
  - *[inference]* These could affect hosted sign-in if the config is pushed there.
- **Category:** sign-in
- **Question:** Is this file for local development only?

**F10. Review records disagree**

- **Severity:** low. *[observed in diff]* "Status: not opened yet."
- **Evidence:**
  - *[observed in diff]* The run log gives a URL for pull request #3.
  - *[observed in diff]* The verification boxes are `- [ ]`, while the delivery plan says "Repo checks from topic 1 are done."
  - *[observed in diff]* "Problems sent back to the agent: none, or a short list" reads as unfilled template text.
- **Category:** other
- **Question:** Which records are current?

**CI note:** *[observed in diff]* The run log records "Overall pr-ci result: passed" for `870d86f`, and a later "passed" for `0e18406`. I haven't verified either, and whether either is the current head is not found.

**4. Categories checked**

- sign-in (F9; *[observed in diff]* `/saved` has `throw redirect({ to: '/login' })`): found
- money (*[observed in diff]* More Like This calls `searchPropertiesByText`; its implementation and any per-call cost need human verification): not found
- privacy (F5, F6, F7): found
- product intent (F1 to F4): found
- other (F8, F10): found

**5. Open questions for the author**

1. What client and table does `searchPropertiesByText` use, and can it return titles the signed-in user shouldn't see?
2. Does it call a paid embedding service each time a saved row loads?
3. *[observed in diff]* "Applied / Not applied yet: yes": which database was this, and does it match Production's?
4. *[observed in diff]* The PR description marks save on search results "yes". Should it also state there that the rehearsal save failed?

**6.** Only a human may approve or merge this pull request.

### Review limits

- role: advisor only
- can_approve: no
- can_merge: no
- can_declare_preishare_safe: no

### Findings

- severity: high
- evidence: `docs/saved-properties/demo-rehearsal.md` records "Could not save this property." and "Result: failed" for save from search. `supabase/migrations/20260415000000_saved_properties.sql` has `references public.property_listings (id)`. `src/lib/property-search.ts` says it ranks `public.properties` via `match_properties`.
- category: product intent
- question_for_human: Do the IDs from search exist in `property_listings`?

- severity: medium
- evidence: `supabase/migrations/20250321000000_property_listings.sql` select policy `using (owner_id = auth.uid())`.
- category: product intent
- question_for_human: Is the shortlist meant for other people's listings, or only the signed-in account's own?

- severity: medium
- evidence: `src/server/saved-properties.ts` `toSavedProperty` sets `title: ''`, `description: null`, and `location: null`. `docs/saved-properties/demo-rehearsal.md` says the row was headed "Saved property", not "Test".
- category: product intent
- question_for_human: Should `/saved` load the real title, description and location?

- severity: medium
- evidence: `src/components/listings/ListingCard.tsx` and `src/components/search/SearchResults.tsx` pass `initiallySaved={false}`. `src/routes/saved.tsx` renders `MoreLikeThis` and no `SavePropertyButton`.
- category: product intent
- question_for_human: How should a returning investor remove a saved property?

- severity: high
- evidence: `docs/saved-properties/demo-rehearsal.md` says "Privacy between two investors was not tested." `src/server/saved-properties.test.ts` only calls `savedRowBelongsToUser`. `supabase/migrations/20260415000000_saved_properties.sql` defines own-row policies.
- category: privacy
- question_for_human: Will someone test read, insert, update and delete with two accounts against the database before deciding?

- severity: low
- evidence: `supabase/migrations/20260415000000_saved_properties.sql` insert policy `with check (user_id = auth.uid())` does not mention `property_id` access.
- category: privacy
- question_for_human: Should inserting require that the user is allowed to see the listing?

- severity: low
- evidence: `docs/saved-properties/demo-rehearsal.md` "Test investor label (no password):" is followed by an email address. `docs/saved-properties/data-model.md` records an "Existing Supabase project label". The address is not copied here.
- category: privacy
- question_for_human: Should these be replaced with placeholders, including in commit history if needed?

- severity: medium
- evidence: migration rename noted from `supabase/migrations/20250321000000_sponsors_properties_rls.sql`. `supabase/migrations/20250321000000_property_listings.sql` contains `drop policy if exists` lines.
- category: other
- question_for_human: Were these migrations already applied, and has the history been checked?

- severity: low
- evidence: `supabase/config.toml` sets `minimum_password_length = 6` and `enable_confirmations = false`.
- category: sign-in
- question_for_human: Is this file for local development only?

- severity: low
- evidence: `docs/saved-properties/pr-description.md` says "Status: not opened yet." `docs/saved-properties/pr-ci-run-log.md` gives the pull request #3 URL. `docs/saved-properties/delivery-plan.md` says "Repo checks from topic 1 are done." `docs/saved-properties/data-model.md` still has "Problems sent back to the agent: none, or a short list".
- category: other
- question_for_human: Which records are current?

### Not found

- money: the assistant marked money not found. A per-call embedding cost was left as a question, not a finding with a charge, invoice, or payment quote.
- CI for current HEAD: the assistant had not verified the logged runs, and did not know whether `870d86f` or `0e18406` was the current head. Current HEAD `e11a257` is not in that log.

## Human disposition of AI notes

The human, not the assistant, writes this section.

- Finding 1: accepted — human reason: The rehearsal records a failed save from search. The foreign key points at `public.property_listings`. `src/lib/property-search.ts` ranks `public.properties` through `match_properties` with the service-role client. Those are not the same table name. I am not calling the id mismatch proven against a live database.
- Finding 2: accepted — human reason: Listing select policy is `owner_id = auth.uid()`. The feature brief says the actor is the signed-in investor and that "sponsor" on a login screen still means that one account. Search uses the service-role client, so it can return rows that policy would hide from the same account. The shortlist's intended audience for other people's listings is still unanswered.
- Finding 3: accepted — human reason: `toSavedProperty` stores an empty title and null description and location. `/saved` then shows "Saved property". The rehearsal saw that heading instead of "Test". The page does not load the listing the investor saved.
- Finding 4: accepted — human reason: Cards and search results always start at `initiallySaved={false}`, so a returning visit shows Save. `/saved` has no save or remove control. The rehearsal could remove the Test row only after the button had returned to Save.
- Finding 5: accepted — human reason: Own-row policies are in the migration. The new test only checks `savedRowBelongsToUser`. The rehearsal says two-investor privacy was not tested and is not proven. No second person has checked this.
- Finding 6: accepted — human reason: The insert policy checks `user_id = auth.uid()` and does not check that this user may see `property_id`. I did not run a two-account insert. The foreign-key bypass claim stays an open question, not a proven leak.
- Finding 7: accepted — human reason: The rehearsal file's test-investor line is an email address, and the data model records a Supabase project label. Neither value is repeated in this record. They should be placeholders before this is treated as a clean review packet.
- Finding 8: accepted — human reason: The repo renames an older migration and edits the listings migration with `drop policy if exists`. I did not compare that history to a live database. `docs/saved-properties/data-model.md` says applied: yes, and does not say that database is Production.
- Finding 9: accepted — human reason: `supabase/config.toml` is the local CLI file (local ports, `project_id = "INFO_3330"`, header points at local development docs) and it also sets `minimum_password_length = 6` and `enable_confirmations = false`. The pull request does not say this file stays off the hosted project.
- Finding 10: accepted — human reason: The pull request log names pull request #3, while `docs/saved-properties/pr-description.md` still says "Status: not opened yet." The delivery plan says topic 1 repo checks are done, and the data-model review line still reads like unfilled template text. Those docs do not agree on what is current.

## Human outcomes

Marked by: Kory Anderson. Exactly one outcome per section: pass, fail, or needs-info.

### Sign-in

- Outcome: needs-info
- What I opened: `src/routes/saved.tsx` (`throw redirect({ to: '/login' })` when `readSponsorSession()` is missing), `src/routes/dashboard.tsx` (same redirect), `supabase/config.toml` (`minimum_password_length = 6`, `enable_confirmations = false`)
- Whose data a signed-in investor should see: only their own shortlist

Unsigned visitors are sent to `/login` before saved rows load. That part is clear. The new auth settings in `supabase/config.toml` are not clearly limited to local development in the pull request, so I am not marking sign-in pass.

### Money

- Outcome: pass
- What I opened: `src/components/saved/MoreLikeThis.tsx`, `src/lib/property-search.ts`, `src/server/saved-properties.ts`, `supabase/migrations/20260415000000_saved_properties.sql`
- Money words found: none for a charge, fee, invoice, or payment. `price` on `PropertyMatch` is a listing attribute from `match_properties`. `generatePropertyEmbedding` reads `EMBEDDING_API_KEY` on the server. That is not an investor charge in this change. No saved-properties file writes a money amount.

### Privacy

- Outcome: needs-info
- Human statement: another investor must not see this shortlist
- What I opened: `supabase/migrations/20260415000000_saved_properties.sql` (select, insert, update, and delete policies each require `user_id = auth.uid()`), `src/routes/saved.tsx`, `src/components/listings/SavePropertyButton.tsx`, `src/server/saved-properties.test.ts`, `docs/saved-properties/demo-rehearsal.md`
- Who may see a row: the signed-in investor who owns it, not a different investor
- Second human who checked this, if outcome is pass: none. A pass would need a different person from the author. Privacy stays needs-info.
- AI "looks fine" used as evidence: no

The policies say each investor gets only their own rows. The rehearsal says that was not tested with two accounts. `searchPropertiesByText` uses the service-role client, so More Like This can return listing titles the signed-in user's row policy would not return. I cannot tell from the diff, the pull request body, and the rehearsal who can see which listing fields after a save.

### Product intent

- Outcome: fail
- This change is still the private Saved Properties shortlist, not a new product: yes. Compared with the feature brief sentence: a signed-in investor can save and remove listings, open a sign-in-only `/saved` page, and see More Like This by reusing `match_properties`.

Fail because the same brief is not what the branch does end to end. Search save failed in the rehearsal. `/saved` does not show the real title, description, or location. Save controls do not remember that a property is already saved, and `/saved` has no remove control. That is misleading decision support for the shortlist this pull request says it adds. Fail blocks merge even though the logged pr-ci runs passed.

## Scope (human)

- Recreated the properties table: no. `supabase/migrations/20260415000000_saved_properties.sql` creates `public.saved_properties` and references `public.property_listings`. It does not create that listings table.
- Added a second CI workflow: no. The only workflow file is `.github/workflows/pr-ci.yml`.
- Created a new hosting project: no. No new Vercel project file in this review.
- Replaced an existing route or wrote a second pr-ci workflow: no. `src/routes/saved.tsx` is a new route. `src/routes/search.tsx` is still the search page. `src/routes/dashboard.tsx` still redirects unsigned visitors to `/login`.

## Gate result

- Any section fail or needs-info: yes
- Ready for the later merge step: no. Product intent is fail. Sign-in and privacy are needs-info. No second human checked privacy. The green runs in the log are not current HEAD e11a257.
- Merge clicked in this step: no
