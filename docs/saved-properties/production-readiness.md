# Saved Properties production-readiness notes

Status: notes only. The shortlist is not live on Production until topic 2 merges.

Read these before changing anything else:

- `docs/saved-properties/feature-brief.md`
- `docs/saved-properties/verification-checklist.md`
- `docs/setup/vercel-hobby-setup.md`

## Same Hobby project

- Host: the existing Vercel Hobby project recorded in `docs/setup/vercel-hobby-setup.md`.
- Do not create a new Vercel project, a new GitHub repo, or a second CI workflow.
- Production deploys from `main` on that one project. This course stays on the free Hobby plan: no cron jobs, no Fluid Compute, no long maxDuration, no paid add-ons.

## Stable Production URL

- Production URL: `https://prei-share-org-repo-tau.vercel.app/`
- Use this stable Production URL for later checks. Do not use localhost, a Vercel dashboard URL, or a Preview URL (an address that includes a branch name or a long git hash).
- What I saw when I opened that URL today (2026-12-09): app rendered. The response was HTTP 200 and the page title was PREIshare Investor Dashboard.

## What “healthy Production” means

- Healthy means the Production URL returns HTTP 200 and the existing app renders.
- A 404 (NOT_FOUND), including a 404 on every route, is a failure. “Status below 500” is not success.
- Deployment logs for the Production deployment of `main` are where a later check confirms the publish. Logs that say the build succeeded do not override a live 404.

## Server adapter reminder

TanStack Start on Vercel needs the Nitro server adapter. In `vite.config.ts`, expect `import { nitro } from 'nitro/vite'` and `nitro()` in the plugins array immediately after `tanstackStart()`. The package is installed with `npm install nitro`.

If that adapter is missing, the build can still succeed and every route can 404. Do not “fix” this by setting `outputDirectory` to `dist` (that treats the app as a static export and can hide the real problem).

## Feature branch is not the live shortlist

- Feature name: Saved Properties shortlist (see `docs/saved-properties/feature-brief.md`).
- Repo checks already recorded: `docs/saved-properties/verification-checklist.md`.
- Current branch: `feature/saved-properties`.
- This branch is not what Production serves. Topic 2 must open a pull request, wait for a green `pr-ci` check, and get a human review before anyone merges to `main`.
- A healthy Production URL today does **not** mean `/saved` is live.

## Secrets stay out of git

- Supabase and other environment variables stay in the Vercel project dashboard and in CI secrets, the same places Sprint 1 and Sprint 4 already used.
- This file must not contain API keys, service-role keys, tokens, or `.env` values.
- Do not add a new env var to git to “make Saved Properties work.”

## Out of scope for this note

- Do not recreate `properties`, pgvector, or `match_properties`.
- Do not edit `.github/workflows/pr-ci.yml`.
- Do not merge this branch from this document.
