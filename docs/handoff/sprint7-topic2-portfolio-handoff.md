# Saved Properties portfolio handoff (Sprint 7, topic 2)

Who this is for: the PREIshare sponsor (plain language) and a future hiring manager (proof).

## What an investor can do on Monday

A signed-in investor can open Saved from the navigation already in the app and land on `/saved`, the page titled Saved properties.

They can save a property from a search result, and they can remove a property from that private shortlist from the search result.

On a saved property they can see More like this, which reuses the similarity helper that was already in the app.

The demo script also places Save on a property card. On this Production check, Your property listings had no cards, so the clicks on screen were on search results.

The stable Production URL is `https://prei-share-org-repo-tau.vercel.app/`, the same Vercel Hobby project recorded in `docs/setup/vercel-hobby-setup.md`.

A Preview URL, localhost, and a 404 are not this proof.

## Privacy a sponsor can repeat

Each investor can see and change only their own saves because the database returns only that person's rows, and hiding the Save button is not the protection.

In the local rehearsal, the Saved properties screen for preishare-demo-investor-b@example.com said "You have not saved any properties yet." and did not show the cropland row that was still on Investor A's shortlist.

On the Production URL, that same second account's Saved properties page showed the same empty sentence, and the cropland row was not there.

## What a sponsor should not take as the claim

This is the same PREIshare app and the same Hobby project. More like this is the similarity helper the app already had. The demo script is the talk track. The local rehearsal is the local screen. The live check is the Production URL above. Passwords and keys stay out of this note. The Monday proof does not include a Save click on a listing card, because that page had no cards.

## What changed since the topic 1 handoff

Topic 1's note is [docs/handoff/sprint7-topic1-saved-properties-handoff.md](./sprint7-topic1-saved-properties-handoff.md). It said the shortlist was on `feature/saved-properties` and was not on Production yet.

Topic 1's shortlist is done and live. This topic merged that same branch and verified the shortlist on the same Production URL, so that "not on Production yet" warning is outdated. There is no second feature branch.

## Delivery proof

- Demo script: [../saved-properties/demo-script.md](../saved-properties/demo-script.md)
- What the rehearsal showed: [../saved-properties/demo-rehearsal.md](../saved-properties/demo-rehearsal.md). Local server only, on 2026-12-10, at `http://127.0.0.1:3001`. Investor A had no listing cards. Save and remove were on search results. More like this was on Saved properties. Investor B's Saved page did not list Investor A's cropland row.
- Merge record: [../saved-properties/merge-record.md](../saved-properties/merge-record.md). Pull request #3 merged `feature/saved-properties` into `main` on 2026-12-10. The existing pr-ci check in `.github/workflows/pr-ci.yml` was green (`Install Dependancies`, success) on `7ff2e46e71833a87bdee51f966a47b2755364dda` before the merge commit `8784bb8b279f3aad8556b29c7da35014d0e703ef`. That workflow file was unchanged. Human reviewer Kory Anderson completed the review the same day. The written review gate was not a pass: product intent is fail (listing cards no longer save, and `/saved` has no remove control), and sign-in and privacy are needs-info. SkyTabSchool merged while that gate was not a pass. The updated receipt says that post-merge edit is not pushed.
- Environment-variable name check: [../saved-properties/env-var-verification.md](../saved-properties/env-var-verification.md). Names only. Values stay in the host dashboard, not in git. On the existing Production environment the names present are `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY`. The service-role name has no `VITE_` prefix. No new Vercel project and no new Supabase project.
- Production verification: [../saved-properties/production-verification.md](../saved-properties/production-verification.md). Result PASS, checked 2026-12-10 by Kory Anderson, on `https://prei-share-org-repo-tau.vercel.app/`. Home returned 200. Signed-out `/saved` landed on Sponsor sign in. Investor A saved and removed a search result, opened `/saved`, and saw More like this. Investor B did not see A's remaining row. An earlier visit the same evening showed "Search failed" and "Similar listings could not be loaded. Try again later." The later walk is the one recorded as PASS. Runtime Logs for that Production deployment were empty. No secret values were copied.

## What a hiring manager can check

I directed an agent to draft notes, then I judged them against the Saved Properties feature already in this app and against the Production verification. The live site in that check is `https://prei-share-org-repo-tau.vercel.app/`. A Preview link is a different address. I did not paste secrets. Topic 1 is done and live on that URL: save from search, `/saved`, More like this, remove from search, and a second account that does not see the first account's row.

## Honest next actions

- Sponsor question: Your property listings had no cards on the live site, so Save and Remove were used on search. Ask whether Monday's story should stay on search.
- Interview explanation: walk the Production URL with the two account labels in the production verification, keep that visit separate from the local rehearsal, and explain the merge receipt. pr-ci was green, a person reviewed, and the written review gate was not a pass when the merge happened. Privacy, in plain words, is that the database returns only that person's rows.
- Later small change on this same repo and this same Hobby project: `/saved` has no remove button, and the remove click was on the search result. A later change can put that control on the shortlist page the app already has.

## What we did not do

No new app. No recreated properties table. No second saved_properties table. No second embedding column. No second CI workflow. No new Vercel project. No secrets in this file.

## Notes this handoff is based on

- [docs/handoff/sprint7-topic1-saved-properties-handoff.md](./sprint7-topic1-saved-properties-handoff.md)
- [docs/saved-properties/demo-script.md](../saved-properties/demo-script.md)
- [docs/saved-properties/demo-rehearsal.md](../saved-properties/demo-rehearsal.md)
- [docs/saved-properties/merge-record.md](../saved-properties/merge-record.md)
- [docs/saved-properties/env-var-verification.md](../saved-properties/env-var-verification.md)
- [docs/saved-properties/production-verification.md](../saved-properties/production-verification.md)
