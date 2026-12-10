# Saved Properties sponsor demo script

Audience: a sponsor who does not write code.
Branch: feature/saved-properties
This file is the talk track only. It is not the rehearsal notes and not a pull request.

The shortlist is already built. This script clicks through that branch. It follows `docs/saved-properties/feature-brief.md` and `docs/saved-properties/delivery-plan.md`.

Screen words come from these files:

- `src/components/listings/SavePropertyButton.tsx`
- `src/components/listings/ListingCard.tsx`
- `src/components/search/SearchResults.tsx`
- `src/components/layout/navConfig.ts`
- `src/routes/saved.tsx`
- `src/components/saved/MoreLikeThis.tsx`

## Who this is for

We will click through the private Saved list in the PREIshare app you already have. We will not tour code.

## What not to claim

Say these limits out loud if the sponsor asks "is this a new site?"

- This is not a new website and not a new hosting project. It is the same PREIshare app.
- We did not add a second embedding column, and we did not add a new similarity function. More like this reuses the search this app already had.
- This script is not proof the change is merged, and it is not proof it is already on the public Production URL.
- We will not show passwords, keys, or .env values.
- Hiding the Save button is not what keeps the list private.

## People in the demo

- Investor A: the test account that saves a property. Do not write the password here.
- Investor B: a different test account you already have. Used only to show B cannot see A's shortlist. Do not create a new database.

## Click map

Every beat below must appear in this table. Paths must be files that already exist.

| Beat | What you click | Words on screen | File this click maps to | Why this shows the list is private |
| --- | --- | --- | --- | --- |
| Sign in as Investor A | The existing Sign in button on the page titled Sponsor sign in | Sponsor sign in. Sign in to manage PREIshare properties you are allowed to see. The button says Sign in, then Signing in… | src/routes/login.tsx is the existing sign-in page. src/routes/saved.tsx sends a visitor who is not signed in to that login page | The shortlist is not a public page |
| Save from a property card | The button labeled Save at the bottom of a card on Your property listings | The card shows the listing title, address, place, price, and Status. The button says Save, then Working, then Saved | src/components/listings/ListingCard.tsx and src/components/listings/SavePropertyButton.tsx | The save belongs to this signed-in account, not a shared company list |
| Same control on search | The same Save button under one search result | The page title is PREIshare property search. Each result shows a title, a short description, Similarity, and Save. The button then says Working, then Saved | src/components/search/SearchResults.tsx and src/components/listings/SavePropertyButton.tsx | Search listings are shared. Only the shortlist row is private |
| Open Saved | Nav label Saved | Path is /saved, not /saved-properties. The page title is Saved properties. The line under it says Properties you saved. This page loads your shortlist only. | src/components/layout/navConfig.ts and src/routes/saved.tsx | The page loads this account's rows. Do not type a user id in the address |
| More like this | The heading More like this on a saved row | While it loads, the sentence is Looking for similar listings…. If nothing matches, the sentence is No similar listings yet. If the lookup fails, the sentence is Similar listings could not be loaded. Try again later. | src/components/saved/MoreLikeThis.tsx | Suggestions are similar listings, not another investor's private saves. No new embedding column |
| Remove one | The button labeled Saved on that same account | Saved is the label on screen. The click takes the property off this shortlist. The button can say Working, then Save | src/components/listings/SavePropertyButton.tsx | This account removes its own row. The listing stays for everyone else |
| Investor B | Sign out, then Sign in as B, then open Saved | The existing button says Sign out. B's Saved page does not show A's property | src/routes/dashboard.tsx has the existing Sign out button. src/routes/saved.tsx is the shortlist B opens | Same app, different account. The database keeps each shortlist private |

## Talk track

Write full sentences you can say. Do not paste code. Suggested order keeps More like this on screen: sign in, save, open Saved, More like this, remove one, then Investor B. The search beat sits between the card save and Saved so the same Save button is visible on a shared result before you open the private list. If you only saved one property, open More like this before you remove it, so the heading is still on screen. Say that out loud: we look at similar listings first, because removing the row takes this block with it.

### 1. Sign in as Investor A

Say: This is the same PREIshare sign-in the app already has. The heading says Sponsor sign in, and that means this one account, not a shared company list.
Click: Sign in on the existing Sponsor sign in page. Do not open a new login page.
You should see: the PREIshare sponsor dashboard, this account's email or the words Signed-in sponsor, and the nav that includes Saved.
Privacy, in sponsor words: a person who is not signed in does not get this shortlist.

### 2. Save a property from a card

Say: On Your property listings, I will save the property whose title is printed on this card. I am not reading a password or a key.
Click: the button that says Save, at the bottom of that card.
You should see: the label change to Working, then to Saved.
Privacy, in sponsor words: this save is for Investor A only.

### 3. Show the same control on search results

Say: Search is the shared list of properties. Saving one still makes a private row on this investor's shortlist.
Click: the Save button on one result on the page titled PREIshare property search.
Privacy, in sponsor words: we did not make the listing private. We added it to this investor's shortlist.

### 4. Open Saved

Say: Saved is this account's private list. The address ends in /saved.
Click: the nav label Saved.
You should see: the page title Saved properties, the line Properties you saved. This page loads your shortlist only, and the property you saved. You should not see a box that asks for a user id.
Privacy, in sponsor words: this page is this account's list.

### 5. Open More like this

Say: These are similar listings, using the search this app already had. We did not add a new way to compare properties.
Click or point: the More like this block on a saved row.
You should see: the heading More like this. If it is still loading, say Looking for similar listings…. If the list is empty, say No similar listings yet. Do not invent results.
Privacy, in sponsor words: these suggestions are not another investor's saved list, and we did not add a second embedding column.

### 6. Remove one

Say: We are taking this property off Investor A's list. We are not deleting the listing for everyone else.
Click: the button labeled Saved.
You should see: that property leave A's shortlist.
Privacy, in sponsor words: only this account's row changes.

### 7. Second investor cannot see the first shortlist

Say: This is the same app and a different signed-in person. Investor B should not see the property Investor A saved.
Click: the Sign out button this app already shows on the dashboard. Do not invent a new logout page. Sign in as Investor B on the same Sponsor sign in page. Open Saved again.
You should see: Investor A's property is absent. B may have their own saves. Those are not A's.
Privacy, in sponsor words: this is the proof. Hiding a button would not be enough. Each shortlist belongs to the signed-in account.

## Read-aloud check

- I can say this without opening a code file.
- Every beat maps to a path in the click map.
- No password, key, or .env value is in this file.
- I did not claim a new website, a new hosting project, a second embedding column, or a finished Production deploy.
