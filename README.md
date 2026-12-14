# K Bar · Cumberland, MD

A five-page website concept for **K Bar**, the family-owned American diner at 1118 Virginia Avenue, Cumberland, Maryland. It is an unofficial concept for the owners to review.

> **Status: concept, not yet approved.** Search indexing is off (`noindex` on every page and `Disallow: /` in robots.txt), and the footer says the site is an unofficial design concept. Before going live, work through [OWNER_CHECKLIST.md](OWNER_CHECKLIST.md).

- Live preview: https://nagweeb.github.io/k-bar-cumberland/
- Pages: Home, Menu, Our Story, Gallery, Visit Us, plus a 404 page

## Stack

- [Astro](https://astro.build) 7, static output, TypeScript in strict mode
- Hand-written CSS. There's no framework; design tokens are in `src/styles/global.css`
- Self-hosted variable fonts: Fraunces (display), Oswald (labels) and DM Sans (body)
- `astro:assets` builds responsive AVIF and WebP versions of every photo
- No client framework. A few small inline scripts run:
  - the live open/closed status
  - the mobile menu
  - menu search
  - the gallery lightbox

## Run it locally

Requires Node 22.23 or newer. The deploy workflow uses Node 24.

```bash
npm install
npm run dev          # http://localhost:4321/k-bar-cumberland/
npm run build        # type-check + static build into dist/
npm run preview      # serve dist/
npm run test:hours   # 17 checks for the opening-hours logic
```

## Where to edit things

| What | File |
|---|---|
| Name, address, phone, links, ratings, FAQ, concept notice, footer credit | `src/config/restaurant.ts` |
| Weekly hours and holiday overrides | `src/config/hours.ts` |
| Menu items, prices, the "listed on earlier menus" flag | `src/config/menu.ts` |
| Photos, alt text, credits, gallery order and filters | `src/config/photos.ts` |
| Colors, type scale, buttons, checker pattern | `src/styles/global.css` |

### Hours

Change `weeklyHours` in `src/config/hours.ts`. For a holiday or a one-off closure, add an entry to `holidayHours`:

```ts
{ date: '2026-12-25', closed: true, label: 'Christmas Day' }
{ date: '2026-12-24', open: '08:00', close: '13:00', label: 'Christmas Eve' }
```

The status line in the header ("Open now · Closes at 5 PM") always uses America/New_York time, whatever time zone the visitor is in. The hours tables highlight today's row. After editing, run `npm run test:hours`.

### Menu

Each item is one of two kinds:

- **DoorDash items**, created with `dd(name, price, note?)`. These show the online ordering price. The menu carries the full DoorDash store (64 items, December 2026).
- **Historical items**, created with `h(name, note?)`. These are dishes from earlier K Bar menus that are not on DoorDash, such as breakfast and desserts (18 items). They have no price. A section made up only of these gets one "Call to confirm" tag; a single one inside a DoorDash section gets a hollow circle. Screen readers hear "(call to confirm)" on each. Each one has `available: true`; set it to `false` to hide a dish.

DoorDash prices are labelled as online ordering prices in the legend at the top of the menu. In-store prices are supported through `inStorePrice` on each item, but they stay hidden until you set `showInStorePrices = true`. The 35¢ dressings and sauces are in `sauces`.

### Photos

Every photo is K Bar's own: menu photos from its DoorDash store, plus the storefront and fried pickles from Google Maps contributors. Sources and permissions are in [ASSET_CREDITS.md](ASSET_CREDITS.md). To add or replace a photo:

1. Drop the file into `src/assets/photos/` (2000px wide is plenty).
2. Add the import and the `alt` and `credit` fields in `src/config/photos.ts`. Use `focus` (a CSS `object-position`) if the crop needs moving.
3. Add it to `gallery` in the same file to show it in the gallery.

The logo and favicons are drawn in `src/components/Wordmark.astro` and `scripts/make-icons.mjs` (`node scripts/make-icons.mjs` regenerates the PNG icons).

### Social share image

The share image is `public/og-image.jpg` (1200 × 630). It was rendered from the live hero. If you change the hero, replace it.

## Going live

Deployment is handled by `.github/workflows/deploy.yml`. It runs on every push to `main`:

1. Runs the hours tests.
2. Builds the site.
3. Publishes it to GitHub Pages.

The workflow's environment variables control the build:

| Variable | Default | Meaning |
|---|---|---|
| `SITE_URL` | `https://nagweeb.github.io` | Origin used for canonical URLs, Open Graph and the sitemap |
| `BASE_PATH` | `/k-bar-cumberland` | Sub-path. Use `/` on a custom domain |
| `INDEXABLE` | `false` | Set to `true` once the owner approves. This removes `noindex` and opens robots.txt |

**Moving to a custom domain** (for example `kbarcumberland.com`):

1. Set `SITE_URL=https://kbarcumberland.com`.
2. Set `BASE_PATH=/`.
3. Add the domain under the repo's Settings → Pages.
4. Point the domain's DNS at GitHub Pages.

**Removing the concept framing** after approval:

- In `src/config/restaurant.ts`, set `project.isConcept = false`. This removes the concept notice in the footer. The designer credit (`project.credit`) stays unless you remove it. Keep a short photo credit in the footer if the photo permissions require one.

## Quality checks run on this build

- `astro check`: 0 errors and 0 warnings.
- Hours logic: 17 of 17 checks pass.
- Automated layout sweep:
  - Covers 6 pages × 9 widths (320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920).
  - Found no horizontal overflow, broken images or console errors.
  - Tap targets are at least 44px on phones.
  - Every internal link and anchor resolves.
- Lighthouse, local preview:

  | Category | Score |
  |---|---|
  | Accessibility | 100 on all five pages |
  | Best Practices | 100 |
  | Performance | 88 to 100 (mobile simulation, gallery lowest) |
  | SEO | 66, because `noindex` is deliberate until approval |

- Tested by hand in a browser:
  - mobile menu: focus trap, Escape, scroll lock
  - menu search and category strip
  - gallery filters and lightbox: arrow keys, swipe, Escape, focus return
  - map embed
