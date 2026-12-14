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

- [ ] **Historical dishes.** 59 dishes from earlier K Bar menus are listed. They have no prices and are marked with a hollow circle and "call to check today". Please mark each one as still served or not (`available: false` hides it). Add any dishes that are missing.
- [ ] **Four extra appetizers** were added from older listings: Cheese Sticks, Onion Rings, Fried Mushrooms and Fried Zucchini.
- [ ] **DoorDash prices.** Eight items show their DoorDash price, labelled as an online ordering price. These were checked against the live DoorDash store in December 2026, and the store's own prices change.
- [ ] **In-store prices.** Should we show them? If yes, provide a current price list. The site supports them (`inStorePrice` plus `showInStorePrices = true`).
- [ ] **Item descriptions** are short and generic, written so they don't invent anything. They include no ingredients beyond what DoorDash shows. Corrections are welcome.
- [ ] **Allergens and dietary options.** The site only says "please ask". If the kitchen wants to state anything specific (for example, the fryer is shared), provide the exact wording.
- [ ] **Beer or bar service.** The name "K Bar" and some listings suggest drinks, but nothing was verified, so the site doesn't mention alcohol. Please confirm.
- [ ] **Soup of the day and daily specials.** Is there a regular schedule we could show?

## 4. Words written for the owners to approve

- [ ] **Our Story page**: all the copy is proposed, and the page says so while the concept flag is on.
- [ ] **"What hasn't changed" values**: Early mornings, Cooked the familiar way, A seat for everyone
- [ ] **Home headline**: "Good food. Good people. Three generations."
- [ ] **Review themes**: six paraphrased themes, such as fresh-cut fries and friendly service, summarised from public reviews. No reviews are quoted.
- [ ] **Ratings**: Google 4.6 (shown as "180+ reviews"; Google showed 189 in December 2026) and DoorDash 4.7 (200+ ratings). These need updating occasionally.
- [ ] **Longevity.** Restaurantji mentions "45 years". We did **not** use it. If the family can confirm a figure, it would make a strong line.
- [ ] **FAQ**: eight answers, in `src/config/restaurant.ts`.

## 5. Photos (`src/config/photos.ts`)

- [ ] **All photos are stock**, captioned as representative. Real photos of K Bar's food, counter, booths and storefront would improve the site more than anything else.
  - The most important ones to replace are the hero burger and the six favorites.
  - Phone photos taken in good daylight are fine.
- [ ] **Interior look.** Sources disagree about the décor: one describes a classic diner, another a plain bar-and-grill room. The stock photos lean "classic diner". Please confirm they don't misrepresent the place.

## 6. Branding

- [ ] **Logo.** The red "K" disc and wordmark were drawn for this concept. If K Bar has its own logo or sign lettering, we will use that instead.
- [ ] **Colors.** Cherry red, cream and burgundy, with a checker pattern. Please approve.
- [ ] **Social accounts.** Is there an official Facebook or Instagram page? None are linked, because none were verified (`social` in `restaurant.ts`).
- [ ] **Footer credit.** "Website by OneMalachite Studios" can stay, change, or be hidden (`project.credit.show = false`).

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
