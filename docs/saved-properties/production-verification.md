# Saved Properties production verification

Live proof on the existing Production site. Topic 1's local checklist is already completed. This file does not rebuild the feature.

## Result

- Result: PASS
- Checked at: 2026-12-10, 6:21 PM–7:50 PM MST (UTC-7)
- Checker: Kory Anderson

## Production URL

- Copied from: docs/saved-properties/production-deploy-check.md
- URL used: `https://prei-share-org-repo-tau.vercel.app/`
- Same existing Hobby project as Sprint 1: yes
- This address is a Preview URL, localhost, or the host dashboard: no

## HTTP status and screen

- How you checked: browser on the stable Production URL. Home status came from a fetch of `/` in that browser while the home page was open.
- Home status code: 200
- Home screen: page title PREIshare Investor Dashboard. Heading PREIshare. The line "Investor dashboard shell — starter home route." A link "Open the investor dashboard".
- Host 404 or NOT_FOUND seen: no
- Signed-out /saved: opening `/saved` after Sign out landed on `/login`. Heading "Sponsor sign in". Line "Sign in to manage PREIshare properties you are allowed to see." Button "Sign in". The shortlist did not appear.
- Signed-in /saved: saved list for Investor A. After the pine cabin was removed, the cropland row was still there. Investor B's signed-in `/saved` was the empty sentence, recorded below. The in-app alert "Your saved properties could not be loaded." was seen earlier the same evening on another account, before this walk. It was not on Investor A's or Investor B's screens in this check.

## Investor A walkthrough

- Account label: preishare-demo-investor-a@example.com
- Saved a property from: a search result, not a listing card. Your property listings said "No properties yet. Add your first listing to get started." There was no card and no Save button. Search for "quiet cabin near water" then showed results. Save on "Secluded pine cabin on a quiet bay" (Similarity 0.633) changed to "Working", then "Saved". "Irrigated cropland parcel with productive soils" was already "Saved". The other results stayed "Save".
- /saved after save: heading "Saved properties". Line "Properties you saved. This page loads your shortlist only." Two rows. "Secluded pine cabin on a quiet bay", Grand Marais, MN, and the cedar-and-pine cabin description about a private dock, a wood stove, and vacation-rental upside. "Irrigated cropland parcel with productive soils", Redwood Falls, MN, and the irrigated-farmland description. The list was not empty.
- More Like This: each row first said "Looking for similar listings…". The cabin block then said "More like this" and listed "Rustic river cottage with kayak access and booking demand", "Spacious four-bedroom home near top-rated schools", and "Irrigated cropland parcel with productive soils". The cabin title was not in its own block. The cropland block listed "Rustic river cottage with kayak access and booking demand", "Secluded pine cabin on a quiet bay", and "Turnkey duplex with strong cash-flow history".
- Removed one saved property: `/saved` has no Saved button. On search, the pine cabin button said "Saved". That click showed "Working", then "Save". The cropland button stayed "Saved". `/saved` then showed only "Irrigated cropland parcel with productive soils", Redwood Falls, MN, and the farmland description. "More like this" listed the cottage, the pine cabin, and "Turnkey duplex with strong cash-flow history". The pine cabin row was gone. The list did not become empty.

## Investor B privacy check

- Second account label: preishare-demo-investor-b@example.com
- Could B see A's saved property: no
- B's /saved screen: heading "Saved properties". Line "Properties you saved. This page loads your shortlist only." The line "You have not saved any properties yet." and the link "Search properties". "Irrigated cropland parcel with productive soils" and "Redwood Falls, MN" were not on the page.

## Deployment logs

- Project: existing Hobby project, not a new project
- Deployment: Production deployment named in the deploy-check doc, `HhXWa3uowE5iKiwHrukRDkHP3LVZ`
- Log view label: Runtime Logs
- Time window: not observed
- What the logs showed: no logs. The Runtime Logs view was empty.
- Secret values pasted: no

## Comparison

- Local checklist docs/saved-properties/verification-checklist.md: already completed; this file does not reopen it as unfinished work
- Mismatches with that checklist: the live site also had no listing card and no Save button on Your property listings. Save and remove happened on search results. An earlier visit the same evening, before the walk above, showed the alert "Search failed" and, on A's `/saved`, "Similar listings could not be loaded. Try again later." The later visit showed search results and three similar titles. The local checklist is left as completed local proof.
- Mismatches with docs/saved-properties/demo-script.md: the script's card save on Your property listings was not on the live site, because that page had no cards. The Saved click that removed the pine cabin was on the search result. `/saved` had no button labeled Saved.
- Env name check docs/saved-properties/env-var-verification.md: already done; no secret values copied here

## Fail rules applied

- Proof address was Preview, localhost, or a dashboard URL: no
- A 404 was treated as success: no
- Overall Result matches the evidence above: yes

## Out of scope

- No new hosting project
- No application code changes in this check
- No second properties table, embedding column, or CI workflow

## Raw notes

Browser on `https://prei-share-org-repo-tau.vercel.app/`. Home title PREIshare Investor Dashboard. Heading PREIshare. Line "Investor dashboard shell — starter home route." Link "Open the investor dashboard". Fetch of `/` returned 200. No host 404.

Signed out, then opened `/saved`. The address became `/login`. Heading "Sponsor sign in". Line "Sign in to manage PREIshare properties you are allowed to see." Button "Sign in".

Investor A, preishare-demo-investor-a@example.com, signed in on that login page. The button said "Signing in…". The dashboard showed that email and the nav label Saved.

Your property listings: "No properties yet. Add your first listing to get started." No card. No Save button.

Earlier the same evening, search showed "Searching…" and then the alert "Search failed" for "quiet cabin near water with rental upside", "cropland", "irrigated cropland parcel", and "quiet cabin near water". A's `/saved` at that time showed the cropland row and "Looking for similar listings…", then "Similar listings could not be loaded. Try again later."

Later search for "quiet cabin near water" showed five results. "Secluded pine cabin on a quiet bay", Similarity 0.633, Save. "Rustic river cottage with kayak access and booking demand", Similarity 0.509, Save. "Irrigated cropland parcel with productive soils", Similarity 0.382, Saved. "Spacious four-bedroom home near top-rated schools", Similarity 0.321, Save. "Corner condo above bars and late-night venues", Similarity 0.312, Save.

Save on the pine cabin: Working, then Saved. `/saved` had both the pine cabin (Grand Marais, MN) and the cropland (Redwood Falls, MN), with their descriptions. More like this on the cabin: the cottage, the four-bedroom home, and the cropland. More like this on the cropland: the cottage, the pine cabin, and "Turnkey duplex with strong cash-flow history".

Clicked Saved on the pine cabin in search. Working, then Save. Cropland stayed Saved. `/saved` then had only the cropland row and its More like this titles. The list was not empty.

Signed out. Signed in as preishare-demo-investor-b@example.com. Button "Signing in…". Dashboard showed that email. `/saved` said "You have not saved any properties yet." and "Search properties". The cropland title was not there.

Runtime Logs for the Production deployment `HhXWa3uowE5iKiwHrukRDkHP3LVZ`: no logs. The time window was not observed. No secret values are in this file.
