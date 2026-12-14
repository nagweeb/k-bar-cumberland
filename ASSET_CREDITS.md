# Asset credits

## Photography

Every photo on the site shows K Bar's own food or building. There is no stock photography. The footer names the sources, and the gallery lightbox credits each photo.

**Permission is still needed before launch.** These photos were collected from public listings for this concept. The owners must approve their use, and the two Google Maps photos also need their contributors' permission (or should be replaced). See OWNER_CHECKLIST.md.

| File (`src/assets/photos/`) | Shows | Source |
|---|---|---|
| `bacon-swiss-mushroom.jpg` | Bacon Swiss mushroom burger (home hero) | K Bar's DoorDash menu |
| `bacon-cheeseburger.jpg` | Bacon cheeseburger | K Bar's DoorDash menu |
| `hamburger.jpg` | Hamburger | K Bar's DoorDash menu |
| `crab-cake-fries.jpg` | Homemade crab cake with fries | K Bar's DoorDash menu |
| `pile-up.jpg` | The Pile-Up | K Bar's DoorDash menu |
| `chef-salad.jpg` | Chef salad | K Bar's DoorDash menu |
| `house-salad.jpg` | House salad | K Bar's DoorDash menu |
| `wing-dings.jpg` | Wing dings | K Bar's DoorDash menu |
| `tuna-melt.jpg` | Tuna melt | K Bar's DoorDash menu |
| `chili-cup.jpg` | Homemade chili | K Bar's DoorDash menu |
| `vegetable-soup.jpg` | Vegetable soup | K Bar's DoorDash menu |
| `potato-soup.jpg` | Potato soup | K Bar's DoorDash menu |
| `mac-salad.jpg` | Macaroni salad | K Bar's DoorDash menu |
| `potato-salad.jpg` | Potato salad | K Bar's DoorDash menu |
| `apple-sauce.jpg` | Apple sauce | K Bar's DoorDash menu |
| `storefront.jpg` | The building at 1118 Virginia Avenue | Leigh Oates, via Google Maps |
| `fried-pickles.jpg` | Fried pickles to go | A customer, via Google Maps |

The DoorDash photos are the merchant's menu item images, saved at full size from DoorDash's image host. They were resized to 2000px wide and re-encoded. The images were not edited beyond that; the site crops them with CSS only.

## Fonts

All three are self-hosted through [Fontsource](https://fontsource.org) and licensed under the SIL Open Font License 1.1:

- **Fraunces** (Undercase Type)
- **Oswald** (Vernon Adams and contributors)
- **DM Sans** (Colophon Foundry, Jonny Pinhorn, Indian Type Foundry)

## Logo and graphics

- **Logo.** The K Bar mark is redrawn in SVG from the red-on-black sign in the shop windows, as seen in the storefront photo: a red "K" over "BAR". It is a tracing for this concept, not an official file. If the owners have the original artwork, it should replace the tracing (`src/components/Wordmark.astro`, and `scripts/make-icons.mjs` for the favicons).
- **Drawn for this site:** the stamp, the hand-drawn doodles, the line icons, and the checker and sunburst patterns.
- **Social share image** (`public/og-image.jpg`): rendered from the site's own home hero.

## Data sources

The business facts were supplied in the project brief and checked against the public Google and DoorDash listings in December 2026:

- address, phone and hours
- ratings and review counts
- the DoorDash store link
- the full DoorDash menu with its prices

The site doesn't reproduce any review text. The review "themes" are paraphrased summaries.
