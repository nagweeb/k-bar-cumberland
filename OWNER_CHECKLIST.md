# Owner confirmation checklist

Please confirm or correct each item with the K Bar family before the site launches. The site is built so that each answer is a small edit in one config file, as noted next to each item.

## 1. Basics

- [ ] **Business name** shown as "K Bar". Is that the preferred styling? DoorDash lists it as "K BAR".
- [ ] **Address**: 1118 Virginia Avenue, Cumberland, Maryland 21502
- [ ] **Phone**: (301) 777-9748
- [ ] **"Family-owned" and "three generations"** are both used in the headline, story and stamp. Please confirm they are accurate.
- [ ] Is there a **founding year**, or are there **family names** the owners would like to share? None are shown, because none were verified.
- [ ] **Payment methods.** Two third-party listings (Restaurant Guru and Restaurantji) describe K Bar as **cash only**. The site says nothing about payment. Please confirm, and we can add a line to the FAQ and the Visit page if it's true.

## 2. Hours (`src/config/hours.ts`)

- [ ] Mon 8–5, Tue 8–7, Wed 8–5, Thu 8–5, Fri 8–7, Sat 7–12, Sun closed
- [ ] Is **breakfast served all day**, or only until a set time? The menu currently says "Call to check breakfast hours".
- [ ] **Holiday closures** for the coming months, entered in `holidayHours`

## 3. Menu (`src/config/menu.ts`)

- [ ] **DoorDash menu.** The menu now carries all 64 items from the DoorDash store, with their DoorDash prices labelled as online ordering prices. They were copied from the live store in December 2026, and the store's own prices change.
- [ ] **Historical dishes.** 18 dishes from earlier K Bar menus that are not on DoorDash are listed without prices: the breakfast and dessert sections, plus a BLT and a crab cake sandwich. They are marked "Call to confirm". Please mark each one as still served or not (`available: false` hides it). Add any dishes that are missing.
- [ ] **In-store prices.** Should we show them? If yes, provide a current price list. The site supports them (`inStorePrice` plus `showInStorePrices = true`).
- [ ] **Item descriptions** are short and generic, written so they don't invent anything. They include no ingredients beyond what DoorDash shows. Corrections are welcome.
- [ ] **Allergens and dietary options.** The site only says "please ask". If the kitchen wants to state anything specific (for example, the fryer is shared), provide the exact wording.
- [ ] **Beer or bar service.** The name "K Bar" and some listings suggest drinks, but nothing was verified, so the site doesn't mention alcohol. Please confirm.
- [ ] **Soup of the day and daily specials.** Is there a regular schedule we could show?

## 4. Words written for the owners to approve

- [ ] **Our Story page**: all the copy is proposed for the family to approve or correct. The neighborhood map is a simple not-to-scale illustration.
- [ ] **"What hasn't changed" values**: Early mornings, Cooked the familiar way, A seat for everyone
- [ ] **Home headline**: "Good food. Good people. Three generations."
- [ ] **Review themes**: six paraphrased themes, such as fresh-cut fries and friendly service, summarised from public reviews. No reviews are quoted.
- [ ] **Ratings**: Google 4.6 (shown as "180+ reviews"; Google showed 189 in December 2026) and DoorDash 4.7 (200+ ratings). These need updating occasionally.
- [ ] **Longevity.** Restaurantji mentions "45 years". We did **not** use it. If the family can confirm a figure, it would make a strong line.
- [ ] **FAQ**: eight answers, in `src/config/restaurant.ts`.

## 5. Photos (`src/config/photos.ts`)

- [ ] **Permission to use the photos.** All 17 photos show K Bar's own food or building (list in ASSET_CREDITS.md):
  - 15 are K Bar's menu photos from its DoorDash store. Please confirm the site may use them.
  - The storefront photo (by Leigh Oates) and the fried pickles photo (by a customer) come from Google Maps. These need the contributors' permission, or replacing with the owners' own shots.
- [ ] **More photos.** There are no photos of the dining room, the counter, breakfast or the family. A few phone photos taken in daylight would round out the gallery and Our Story.

## 6. Branding

- [ ] **Logo.** The mark is traced from the red "K BAR" sign in the shop windows. If the owners have the original artwork, we will swap it in for an exact match.
- [ ] **Colors.** Cherry red, cream and burgundy, with a checker pattern. Please approve.
- [ ] **Footer credit.** "Website by OneMalachite Studios" appears in the footer (project.credit in estaurant.ts).
- [ ] **Social accounts.** Is there an official Facebook or Instagram page? None are linked, because none were verified (`social` in `restaurant.ts`).

## 7. Launch settings

- [ ] **Domain.** Keep `nagweeb.github.io/k-bar-cumberland/`, or move to a domain the owners control. Moving needs:
  - `SITE_URL` set to the domain;
  - `BASE_PATH` set to `/`;
  - DNS records pointing at GitHub Pages.
- [ ] **Search indexing.** Turn it on only after approval: set `INDEXABLE: 'true'` in `.github/workflows/deploy.yml`.
- [ ] **Concept notice.** Remove it after approval: `project.isConcept = false`.
- [ ] **Google Business Profile.** Add the website link once it is live.
- [ ] **DoorDash link.** Confirm this is the store the owners want customers sent to: https://www.doordash.com/en/store/k-bar-33196973/

## Not on the site on purpose

None of the following was verified or requested, so the site leaves it out:

- reservations;
- catering;
- delivery areas or fees;
- policies;
- email address;
- awards;
- testimonials and review quotes;
- an online checkout.

Each can be added if the owners want it and can confirm the details.
