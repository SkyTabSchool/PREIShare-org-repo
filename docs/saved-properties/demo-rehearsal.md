# Saved Properties demo rehearsal

## Where I rehearsed

- Date: 2026-12-10
- Branch: feature/saved-properties
- Script followed: docs/saved-properties/demo-script.md
- Place: local development server only
- Local address I opened: http://127.0.0.1:3001
- This was not the Production URL and not a Preview URL.
- Investor A label (no password): preishare-demo-investor-a@example.com
- Investor B label (no password): preishare-demo-investor-b@example.com

## Steps I followed

### Script step: 1. Sign in as Investor A

- What the script told me to do: Click Sign in on the existing Sponsor sign in page. Expect the PREIshare sponsor dashboard, this account's email or the words Signed-in sponsor, and the nav that includes Saved.
- What I did: Opened the Sponsor sign in page. Entered Investor A. Clicked Sign in.
- What I saw (heading, button, list, or error text): Heading "Sponsor sign in", the line "Sign in to manage PREIshare properties you are allowed to see.", and the button "Sign in". The button then said "Signing in…". The dashboard said "PREIshare sponsor dashboard", showed preishare-demo-investor-a@example.com, and the nav included "Saved".
- Result: worked

### Script step: 2. Save a property from a card

- What the script told me to do: On Your property listings, click the button that says Save at the bottom of a card. Expect the label to change to Working, then Saved.
- What I did: Clicked Listings. The address was /dashboard/listings.
- What I saw (heading, button, list, or error text): Heading "Your property listings" and the line "No properties yet. Add your first listing to get started." There was an "Add listing" link. There was no listing card and no Save button.
- Result: failed

### Script step: 3. Show the same control on search results

- What the script told me to do: Click the Save button on one result on the page titled PREIshare property search. Expect the button to say Working, then Saved.
- What I did: Opened /search. Searched "irrigated cropland parcel". Clicked Save on "Rustic river cottage with kayak access and booking demand".
- What I saw (heading, button, list, or error text): Heading "PREIshare property search". The cropland result already said "Saved" and "Similarity: 0.718". The cottage button said "Save", then "Working", then "Saved". The other results stayed on "Save". No alert appeared.
- Result: worked

### Script step: 4. Open Saved

- What the script told me to do: Click the nav label Saved. Expect the address to end in /saved, the title Saved properties, the line "Properties you saved. This page loads your shortlist only.", and the property just saved. Do not expect a user id box.
- What I did: Returned to the dashboard and clicked the nav label Saved.
- What I saw (heading, button, list, or error text): The address ended in /saved. Heading "Saved properties" and the line "Properties you saved. This page loads your shortlist only." Two rows: "Rustic river cottage with kayak access and booking demand" with "Stillwater, MN", and "Irrigated cropland parcel with productive soils" with "Redwood Falls, MN". There was no box asking for a user id. There was no Save or Saved button on this page.
- Result: worked

### Script step: 5. Open More like this

- What the script told me to do: Point at the More like this block on a saved row. Expect the heading "More like this". If it is still loading, expect "Looking for similar listings…". If nothing matches, expect "No similar listings yet". If the lookup fails, expect "Similar listings could not be loaded. Try again later."
- What I did: Looked at the More like this block on each saved row.
- What I saw (heading, button, list, or error text): Each row had the heading "More like this". The cottage block listed "Secluded pine cabin on a quiet bay", "Turnkey duplex with strong cash-flow history", and "Irrigated cropland parcel with productive soils". The cropland block listed "Rustic river cottage with kayak access and booking demand", "Secluded pine cabin on a quiet bay", and "Turnkey duplex with strong cash-flow history". The loading, empty, and error sentences were not on screen. The lists had already loaded.
- Result: worked

### Script step: 6. Remove one

- What the script told me to do: Click the button labeled Saved. Expect that property to leave this account's shortlist. The button can say Working, then Save.
- What I did: Returned to PREIshare property search and searched again. Clicked Saved on the cottage result. Opened Saved again.
- What I saw (heading, button, list, or error text): The cottage button said "Saved", then "Working", then "Save". The cropland button stayed "Saved". Saved properties then showed only "Irrigated cropland parcel with productive soils" and "Redwood Falls, MN". The cottage row was gone. /saved still had no Saved button, so the remove click was on the search result.
- Result: worked

### Script step: 7. Second investor cannot see the first shortlist

- What the script told me to do: Click Sign out on the dashboard, sign in as Investor B on the same Sponsor sign in page, and open Saved. Expect Investor A's property to be absent.
- What I did: Clicked Sign out. Signed in as Investor B. Clicked Saved.
- What I saw (heading, button, list, or error text): Sign out landed on the page headed "Sponsor sign in" with the button "Sign in". Investor B's dashboard showed preishare-demo-investor-b@example.com and the nav label "Saved". Investor B's Saved page said "You have not saved any properties yet." and showed the link "Search properties". The cropland row was absent.
- Result: worked

### Signed-out visit to /saved

- What I did: After Investor A signed out, opened http://127.0.0.1:3001/saved in the same window.
- Where I landed: http://127.0.0.1:3001/login
- What I saw: Heading "Sponsor sign in", the line "Sign in to manage PREIshare properties you are allowed to see.", and the button "Sign in". The shortlist did not appear.
- Result: worked

## Mismatches with the script

- Script step 2: Investor A had no cards on Your property listings, so there was no Save button to click.
- Script step 3: The cropland result already said "Saved" before this rehearsal's save click. The click that went Save, Working, Saved was the cottage result.
- Script step 6: /saved has no button labeled Saved. Remove worked from the search result.
- Signed-out visit: I used the same window after Sign out. I did not open a second private window.

## Privacy note

- Second test account available: yes
- What I tried: Signed out Investor A, signed in Investor B, and opened Saved.
- What I saw: Investor B's Saved page did not list the cropland row that was still on Investor A's shortlist. This was the local development server, not the Production URL.

## What I will tell the sponsor

On the local development server, Investor A signed in, saved the cottage from PREIshare property search, opened Saved properties with the real titles and places, and saw More like this. Removing the cottage from the search result took it off that account's shortlist and left the cropland row. Investor B signed in on the same Sponsor sign in page and did not see the cropland row. Your property listings had no cards for Investor A, so the card Save click was not observed. This was not the Production URL.

## Honesty check

I wrote the facts from the screen first. These sentences match what I saw. No password, API key, or .env value is in this file.
