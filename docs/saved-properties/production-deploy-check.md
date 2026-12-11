# Production deploy check — merge reached the existing Hobby project

Date: 2026-12-10
Checked after the merge to main: yes

## Files I read

- docs/setup/vercel-hobby-setup.md
- docs/saved-properties/production-readiness.md
- docs/saved-properties/merge-record.md

## Same project

- Host: the existing Vercel Hobby project from docs/setup/vercel-hobby-setup.md
- Plan: Hobby (free). No new Vercel project. No new GitHub repository.
- Production branch for this project: main
- Created a second hosting project for this check: no

## Stable Production URL

- Production URL: `https://prei-share-org-repo-tau.vercel.app/`
- Copied from docs/setup/vercel-hobby-setup.md: yes
- This address has no branch name and no long git hash: yes
- Used localhost as proof: no
- Used a Vercel dashboard URL as the site address: no

## URLs I did not accept

- Preview or git-hash URL I saw (or "none shown"): `https://prei-share-org-repo-nlq75le75-sky-tab.vercel.app` (Preview). Also saw the Production deployment host `https://prei-share-org-repo-ltesroxqm-sky-tab.vercel.app`.
- Accepted a Preview URL as proof: no
- Accepted a git-hash deployment URL as proof: no
- Why: only the stable Production URL is the sponsor's site.

## Deployment from the merge

- Merge commit from docs/saved-properties/merge-record.md: `8784bb8b279f3aad8556b29c7da35014d0e703ef`
- Production deployment id or name: `HhXWa3uowE5iKiwHrukRDkHP3LVZ` (Vercel). GitHub deployment id 8458702044, environment Production.
- Deployment git commit: `8784bb8b279f3aad8556b29c7da35014d0e703ef`
- Merge commit and deployment commit match: yes
- Deployment target: Production
- Source branch: main
- This deployment is a Preview deployment: no

## Live check

- Final HTTP status on the stable Production URL, after following redirects only on this same host: 200
- Wrote "below 500" or "not a 5xx" as success: no
- What rendered in the browser: page title PREIshare Investor Dashboard. Heading PREIshare, the line "Investor dashboard shell — starter home route.", and a link "Open the investor dashboard".
- Saw the PREIshare app (not a host 404 / NOT_FOUND page): yes
- 404 or NOT_FOUND on the first check: no
- If a 404 happened: I investigated the existing project, including the TanStack Start server adapter (Nitro in vite.config.ts, or the equivalent adapter this app already uses). I did not create a new Vercel project. I did not set outputDirectory to dist. Status after that fix: 200.
- If no 404 happened: not applicable. First check was HTTP 200 and the app rendered. I did not create a new project and did not set outputDirectory to dist.
- A build log that says Ready does not override a live 404: acknowledged

## Secrets

- This file has no API keys, service-role keys, tokens, cookies, or .env values.

## Not claimed here

- Environment-variable names are not checked in this note.
- Saved Properties behavior on /saved is not checked in this note.
- This note only shows that the merge commit is the Production deployment on the existing Hobby project and that the stable URL returns HTTP 200 and renders the app.
