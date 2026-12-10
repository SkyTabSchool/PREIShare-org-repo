# Saved Properties demo rehearsal

## Where I rehearsed

- Date: 2026-12-09
- Branch: feature/saved-properties
- Script followed: docs/saved-properties/demo-script.md
- Place: local development server only
- Local address I opened: http://localhost:3001
- This was not the Production URL and not a Preview URL.
- Test investor label (no password): korya4096@gmail.com

## Steps I followed

### Script step: 1. Sign in as Investor A

- What the script told me to do: Click Sign in on the existing Sponsor sign in page. Expect the PREIshare sponsor dashboard, this account's email or the words Signed-in sponsor, and the nav that includes Saved.
- What I did: Opened the existing Sponsor sign in page. The dashboard was already signed in, so I did not click Sign in.
- What I saw (heading, button, list, or error text): Heading "Sponsor sign in", the line "Sign in to manage PREIshare properties you are allowed to see.", and the button "Sign in". On the dashboard I saw "PREIshare sponsor dashboard", korya4096@gmail.com, and the nav label "Saved". I did not see "Signing in…".
- Result: worked

### Script step: 2. Save a property from a card

- What the script told me to do: On Your property listings, click the button that says Save at the bottom of a card. Expect the label to change to Working, then Saved.
- What I did: Clicked Save on the card titled Test.
- What I saw (heading, button, list, or error text): Heading "Your property listings". The card showed Test, Test, Test, $150,000.00, and "Status: draft". The button changed from "Save" to "Working", then "Saved".
- Result: worked

### Script step: 3. Show the same control on search results

- What the script told me to do: Click the Save button on one result on the page titled PREIshare property search. Expect the button to say Working, then Saved.
- What I did: On PREIshare property search, clicked Save on the result "Irrigated cropland parcel with productive soils".
- What I saw (heading, button, list, or error text): Heading "PREIshare property search". That result showed "Similarity: 0.316". The button said "Working", then returned to "Save". The alert said "Could not save this property."
- Result: failed

### Script step: 4. Open Saved

- What the script told me to do: Click the nav label Saved. Expect the address to end in /saved, the title Saved properties, the line "Properties you saved. This page loads your shortlist only.", and the property just saved. Do not expect a user id box.
- What I did: Clicked the nav label Saved.
- What I saw (heading, button, list, or error text): The address ended in /saved. Heading "Saved properties" and the line "Properties you saved. This page loads your shortlist only." One row was headed "Saved property", not "Test". There was no box asking for a user id.
- Result: worked

### Script step: 5. Open More like this

- What the script told me to do: Point at the More like this block on a saved row. Expect the heading "More like this". If it is still loading, expect "Looking for similar listings…". If nothing matches, expect "No similar listings yet". If the lookup fails, expect "Similar listings could not be loaded. Try again later."
- What I did: Looked at the More like this block on the saved row.
- What I saw (heading, button, list, or error text): Heading "More like this", then "Turnkey duplex with strong cash-flow history", "Walkable downtown condo near restaurants and shops", and "Irrigated cropland parcel with productive soils". "Looking for similar listings…" was not observed. "No similar listings yet." was not observed. "Similar listings could not be loaded. Try again later." was not observed.
- Result: worked

### Script step: 6. Remove one

- What the script told me to do: Click the button labeled Saved. Expect that property to leave this account's shortlist. The button can say Working, then Save.
- What I did: Returned to Your property listings. The Test button said Save, so I clicked Save, then clicked Saved. I opened Saved again.
- What I saw (heading, button, list, or error text): The button went "Working", then "Saved", then after the second click "Working", then "Save". Saved properties then said "You have not saved any properties yet." and showed the link "Search properties".
- Result: worked

### Script step: 7. Second investor cannot see the first shortlist

- What the script told me to do: Click Sign out on the dashboard, sign in as Investor B on the same Sponsor sign in page, and open Saved. Expect Investor A's property to be absent.
- What I did: Clicked Sign out on the dashboard. I did not sign in as Investor B and I did not open Saved as Investor B.
- What I saw (heading, button, list, or error text): After Sign out I landed on the page headed "Sponsor sign in" with the button "Sign in". Investor B's Saved page was not observed.
- Result: failed

### Signed-out visit to /saved

- What I did: Opened http://localhost:3001/saved in a Chrome incognito window that did not share the first window's sign-in.
- Where I landed: http://localhost:3001/login
- What I saw: Heading "Sponsor sign in", the line "Sign in to manage PREIshare properties you are allowed to see.", and the button "Sign in". The shortlist did not appear.
- Result: worked

## Mismatches with the script

- Script step 1: I did not click Sign in, and I did not see "Signing in…". The dashboard was already signed in as korya4096@gmail.com, with "PREIshare sponsor dashboard" and the nav label "Saved".
- Script step 3: The search Save button did not stay on "Saved". It returned to "Save" and the screen said "Could not save this property."
- Script step 4: The saved row heading was "Saved property", not the card title "Test".
- Script step 6: After leaving the listings page, the Test button said "Save" again, not "Saved". I clicked Save before I could click Saved. After that, the shortlist said "You have not saved any properties yet."
- Script step 7: I signed out to "Sponsor sign in" and stopped. I did not sign in as a second investor.

## Privacy note

- Second test account available: no
- What I tried: Not run. I do not have a second test investor account.
- What I saw: not observed. Privacy between two investors was not tested. I am not calling it proven.

## What I will tell the sponsor

On the local development server, the signed-in account saved the Test listing from Your property listings, opened Saved properties, and saw More like this with three listings. Saving from PREIshare property search failed with "Could not save this property." A signed-out visit to /saved was sent to Sponsor sign in, and privacy between two investors was not tested. This was not the Production URL.

## Honesty check

I wrote the facts from the screen first. These sentences match what I saw. I removed any sentence an agent added that I did not observe. No password, API key, or .env value is in this file.
