# Saved Properties delivery plan

Status: topic 2 delivery plan. The shortlist already exists. This note does not build it again and does not merge.

## Where the work already is

- Repository: this existing PREIshare repo. Not a new app.
- Feature branch: feature/saved-properties
- What `git branch --show-current` printed: feature/saved-properties
- This branch is not what Production serves. Save, /saved, and More Like This are not live until a later merge to main.

## What I confirmed by reading (do not rebuild these)

| Doc I opened | One sentence I found | What it means for delivery |
| --- | --- | --- |
| docs/handoff/sprint7-topic1-saved-properties-handoff.md | Topic 1 built a private saved-properties shortlist on feature/saved-properties, and topic 2 must open the pull request, wait for the existing pr-ci check, get a human review, merge, then confirm Save, Remove, /saved, and More Like This on the existing Production URL. | Topic 2 delivers this branch. It does not merge from the handoff itself. |
| docs/saved-properties/feature-brief.md | A signed-in investor can save and remove listings, open a sign-in-only /saved page, and see More Like This by reusing match_properties, and topic 1 stops before the merge. | The investor shortlist is already specified. Do not recreate it. |
| docs/saved-properties/verification-checklist.md | Before review, confirm two investors cannot see or change each other's saves, /saved redirects unsigned visitors to login, listing cards and search results can save and remove, More Like This reuses the existing similarity search, and typecheck and test both exit 0. | Repo checks from topic 1 are done. This plan does not list them as missing. |
| docs/saved-properties/production-readiness.md | The shortlist stays off Production until topic 2 merges to main on the one Vercel Hobby project, and on 2026-12-09 that Production URL returned HTTP 200 with the title PREIshare Investor Dashboard. | The shortlist is not on Production until after merge. |
| docs/setup/vercel-hobby-setup.md | The course uses one free Hobby project that deploys Production from main at https://prei-share-org-repo-tau.vercel.app/, keeps secrets in the Vercel dashboard, and does not submit preview URLs. | One Hobby project already exists. Production deploys from main. |

## Delivery order (this topic, later steps)

1. Sponsor demo of the branch, before anyone claims the public site has the feature.
2. One pull request from feature/saved-properties into main. A pull request is a proposal, not a merge.
3. Wait until the existing pr-ci check is green. That check is .github/workflows/pr-ci.yml. It already runs install, typecheck, build, lint, and test. Do not add a second workflow and do not edit that file.
4. Human review using the checklists already in docs/ci (human-judgment checklist, AI review prompts, and branch-protection checklist). A green check is not a substitute for a person.
5. Merge to main only after the green pr-ci check and the human review are both done.
6. Production check on the same Production URL recorded in docs/setup/vercel-hobby-setup.md. Not localhost. Not a Preview URL. Not the host dashboard URL.

## Forbidden in this delivery

- Do not scaffold a new app.
- Do not create a new saved_properties table. Topic 1 already added it.
- Do not add a second continuous integration workflow.
- Do not create a new Vercel project or a new GitHub repository.
- Do not paste API keys, passwords, tokens, or .env values into this file.
- Do not treat a Preview URL, localhost, or a 404 as a successful ship.

## Same host only

- Host notes: docs/setup/vercel-hobby-setup.md
- Plan: Hobby (free). One project for the whole course.
- Production URL: see docs/setup/vercel-hobby-setup.md (do not invent a new project name here).
- What I saw on that URL today: app rendered. docs/saved-properties/production-readiness.md records HTTP 200 and the page title PREIshare Investor Dashboard on 2026-12-09. A working homepage does not mean /saved is live.

## How I will know Production is healthy (later, after merge)

- Healthy means the Production URL returns HTTP 200 and the app renders.
- A 404, including a 404 on every route, is a failure. “Status below 500” is not success.
- Deployment logs for the Production deployment of main are for the later check. A build log does not override a live 404.

## Risks a sponsor can read

- Until the merge, the public site will not show Saved Properties.
- Two investors must never see each other’s saves. The database rule from topic 1 is the protection, not a hidden button.
- If the saved_properties database change is not applied on the live database, Save can fail after the website updates. Confirm that with whoever manages Supabase. Do not put the key in git.

## What this plan does not do

This file does not open a pull request, does not merge, and does not create the later demo, review, or production notes. Those are the next steps.
