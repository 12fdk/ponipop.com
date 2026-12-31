# Architecture

The landing site for **Ponipop**, the iPad horse play world for children aged 6–10
(app repo: private `12fdk/ponipop`). Issue #1.

The site has two readers:

1. **Parents** (the main reader): what the child does, why it is safe (no ads, no data,
   parental gate, no pressure), what it costs.
2. **Children** who look at it with a parent: the pictures and the look must say "this is
   my horse stable" at a glance.

The look and the rules come from the app repo: `DESIGN.md` (style bible),
`docs/kids-and-privacy.md`, `docs/business.md`. When they change, this site follows.

## 1. Stack

| Part | Choice | Why |
|---|---|---|
| Framework | **Astro 7**, static output | The 12fdk landing template (`12fdk/after-stories.com`); no JS shipped by default |
| Package manager | pnpm (version in `package.json` `packageManager`) | Same as the template |
| Font | **Fredoka** (OFL), variable, self-hosted via `@fontsource-variable/fredoka` | The app's UI font candidate (`DESIGN.md` §10); no third-party font host |
| Images | `astro:assets` (`<Image>`), WebP, responsive `srcset` | Built at deploy time, no image CDN |
| SEO | `@astrojs/sitemap`, JSON-LD in `src/lib/seo.ts` | |
| Tests | `astro check`, Vitest, build, link check | §12 |
| Hosting | GitHub Pages, deployed by GitHub Actions | §11 |
| Client JS | **none** of our own (only the Umami tag, §10) | FAQ uses `<details>` |

## 2. Folder layout

```
site.config.mjs            SITE_URL: the one line that says where the site lives (§11)
astro.config.mjs           site/base from SITE_URL, sitemap
src/
  content.config.ts        content collections and their schemas (§6)
  content/copy/en.yaml     every word of the home page, nav, footer, 404 (one file per locale)
  content/pages/en/*.md    text pages: parents, privacy, support, about
  content/guides/en/*.md   guides (issue #39): choosing, ads, offline
  assets/media/            images, by slot name (§7)
  styles/tokens.css        design tokens from DESIGN.md (§4)
  styles/global.css        base styles, .sticker, .shelf, reduced motion
  layouts/Base.astro       <head> (meta, OG, canonical, JSON-LD), header, main, footer
  components/              HomePage, ContentPage, GuidePage, SiteHeader, SiteFooter, MediaSlot,
                           StickerButton, AppStoreBadge
  components/sections/     Hero, Play, Feature, Places, Girls, Facts, Parents, Price, Faq
  lib/                     url.ts, i18n.ts, copy.ts, app.ts, seo.ts, llms.ts, site.dates.mjs (+ *.test.ts)
  pages/                   index, parents/, guides/, about/, privacy/, support/, 404, robots.txt.ts, llms.txt.ts, site.webmanifest.ts
scripts/check-links.mjs    link check of dist/
public/                    favicon, IndexNow key file
.github/workflows/         deploy.yml, indexnow.yml
```

Logic lives in `src/lib/` as plain TypeScript, so it is tested without a browser.

## 3. Page map

| URL | Source | What |
|---|---|---|
| `/` | `pages/index.astro` → `components/HomePage.astro` | The home page, sections below |
| `/parents/` | `content/pages/en/parents.md` | Safety, privacy, what the child does, price model, in full |
| `/guides/` | `pages/guides/index.astro` | The guide index: every guide as a heading link with its description |
| `/guides/<slug>/` | `pages/guides/[slug].astro` → `components/GuidePage.astro` | A guide: answer first, body, sources, related guides (issue #39) |
| `/about/` | `content/pages/en/about.md` | Who makes Ponipop: 12F ApS, the rules, how it earns money |
| `/privacy/` | `content/pages/en/privacy.md` | Privacy policy of the app **and** the site. App Store Connect will point here: never move it |
| `/support/` | `content/pages/en/support.md` | Help, restore purchases, contact |
| `404.html` | `pages/404.astro` | Not in the sitemap, `noindex` |
| `/robots.txt`, `/sitemap-index.xml`, `/llms.txt`, `/site.webmanifest` | generated | robots.txt is open to all crawlers and names `/llms.txt`; llms.txt is the Markdown summary for language models (src/lib/llms.ts) |

Home page sections, in the order of `docs/content.md` §3 (each a component in
`components/sections/`):

| Section | Component | Job |
|---|---|---|
| Hero | `Hero` | What Ponipop is in one look: headline, three tags, App Store badge, link to /parents, the big picture |
| What your child does | `Play` | Four play tiles (feed, groom, dress, ride) standing on a wooden shelf |
| The horse is alive | `Feature` | Picture + text |
| Five places to explore | `Places` | A Sky Blue band with Hills edges: five buildings (stable, yard, barn, paddock, meadow) in one row on the hill; a scroll-snap strip on phones |
| Four girls to play | `Girls` | The four girls (Ida, Mila, Noor, Zoe) on one ground line, slightly overlapping, next to the text |
| A horse of their own | `Feature` (`flip`) | The horse creator: picture + text |
| A barn full of animals | `Feature` | The barn life: picture + text |
| Your own stories | `Feature` (`flip night`) | Picture + text on a Lavender evening band |
| Made for parents to trust | `Parents` | The promises, calm Ink Plum on Cream, link to /parents |
| Price, plainly | `Price` | Free, play coins, packs for parents (no prices yet), the shop screenshot; App Store badge |
| Ponipop at a glance | `Facts` | A plain table of facts (device, ages, reading, internet, ads, data, price, made by, release) |
| Quick answers | `Faq` + link | The first five FAQ items, then a link to /support |

The FAQ (`Faq`, `docs/content.md` §7) is on `/support/` with FAQPage JSON-LD
(`<ContentPage faq />`).

## 4. Design

The site is the app's world, not a generic app page. Tokens are in
`src/styles/tokens.css`; every value comes from `DESIGN.md`.

- **Palette** (`DESIGN.md` §5): Cream page, Ink Plum text, Sky Blue sky in the header and
  hero, Meadow Green hills and the world band, Hay Gold / Lavender / Blush Pink as accents,
  Wood Light for shelves. No pure white, no pure black. Shadows lean plum.
- **Type:** one rounded family, Fredoka (600 for headings, 400 body), scale 1.25.
- **Shapes** (§2): every corner rounded and a little wonky (`--radius` uses uneven radii).
  Outlines are a soft warm brown (`--line`), never black.
- **Sticker UI** (§10): `.sticker` cards and `StickerButton` have a 3 px outline and a 4 px
  offset shadow; buttons squash on press and bounce back.
- **Drop lines** (§6): `.shelf` is a wooden plank that the Play cards stand on, the same
  way props stand on floors and shelves in the app.
- **Grown-ups' corner:** the Parents section is calm Ink Plum on Cream, like the app's
  parental gate (§10). The rest of the page is playful; this part is plain.
- **Hero:** sky and painted hills (far background, no outlines, §6).
- Content and the 404 copy must stay safe for children: nothing scary, romantic or
  brand-related. Never name or imitate another game ("same genre, our own game").

## 5. Languages (i18n)

English first. Every word is in content files, so a language is content plus thin pages.
English URLs have no prefix (`/parents/`), other languages a code (`/da/parents/`).

To add a language (example: Danish):

1. Add `"da"` to `locales` and `localeTag` in `src/lib/i18n.ts`.
2. Add `src/content/copy/da.yaml` (same keys as `en.yaml`; the schema fails the build on a
   missing key), `src/content/pages/da/{parents,privacy,support,about}.md` and
   `src/content/guides/da/*.md`.
3. Add `src/pages/da/index.astro` (`<HomePage locale="da" />`) and
   `src/pages/da/<slug>/index.astro` (`<ContentPage locale="da" slug="<slug>" />`).
4. Add a language switch to `SiteHeader` and `hreflang` links in `Base.astro` (not built
   yet: one language does not need them).

All links go through `localeUrl(locale, path)`, so the base path and prefix are right.

## 6. Content model

Copy lives apart from layout, in Astro content collections (`src/content.config.ts`):

- **`copy`**: one YAML file per locale with the nav, footer, App Store badge labels (long,
  and the short header sticker), every home page section (title, lead, items with an
  optional `media` slot name), the FAQ (`faq.parents`: how many items also show on
  /parents) and the 404 text. The schema checks title and description lengths (titles
  10–60, descriptions 50–160 characters).
- **`pages`**: one Markdown file per text page and locale, front matter `title`,
  `description`, `heading`, optional `draft` (a visible note; the privacy policy has one
  until the owner signs it off), optional `media`, optional `updated` (shown as
  "Updated 31 December 2026" at the end of the page, UTC, in English; set on /parents/
  and /support/, not on /privacy/). Root links (`/privacy/`) get the base path from
  `linksWithBase()` in `src/lib/url.ts`.
- **`guides`**: one Markdown file per guide and locale (`content/guides/en/*.md`), front
  matter `title`, `description`, `heading`, `answer` (one paragraph, 40–70 words, shown
  first in larger type), `media`, `published`, `updated`, `sources` (label + URL, linked
  in a "Sources" list) and `related` (slugs of other guides).

The schemas are in `src/lib/copy-schema.ts`, so Vitest checks the copy files too. The words
come from `docs/content.md` (issue #7 wired them in); its §1 stays the source of facts.

## 7. Media

Images (issue #3) follow `DESIGN.md`: storybook gouache, made with ComfyUI from the app's
approved art; screenshots show the real game.

- **Where:** the masters are in `src/assets/media/` (list and sources: `docs/media.md`,
  issue #3). `src/lib/media.ts` maps a slot name to an imported file; `MediaSlot` renders
  the mapped image with `astro:assets` (`<Image>`, WebP, `srcset`, lazy except the hero).
  With no mapping it shows a labelled placeholder box of the same shape, so the layout is
  final before the art is chosen. Only imported files are copied into the build.
- **Slots now** (`src/lib/media.ts`; each entry has `src`, `alt` and `kind`):

  | Slot | File | Kind |
  |---|---|---|
  | `hero` | `screen-stable-day.webp` | screen (4:3) |
  | `alive` | `screen-horse-tack.webp` | screen |
  | `stories` | `screen-night.webp` | screen |
  | `price` | `screen-shop.webp` | screen |
  | `play-feed`, `play-groom`, `play-dress`, `play-ride` | `art-apples`, `art-brush`, `art-saddle`, `art-horse` | art, on the shelf |
  | share image, every page | `og-image.png` (`ogImage`) | 1200 × 630 |
  | App Store badge | Apple's official SVG, `public/badges/` (when live) | |

  A **screen** sits in a rounded Ink Plum frame like an iPad (not Apple's device frame);
  **art** is a cut-out shown whole and never larger than its own pixels.

  A new slot is a new `media:` name in the copy plus an entry in `src/lib/media.ts`.
- **Alt text:** in `src/lib/media.ts`, written for parents (what the picture shows).
  `media.test.ts` checks every slot the copy names is mapped, every file exists and every
  image has alt text.
- `public/` is only for files that must keep their URL (badges, favicon).
- The share image: `Base` uses `og-image.png` on every page (`og:image`, `twitter:image`);
  a page can pass another `image`.

## 8. Performance and accessibility

Targets: **Lighthouse ≥ 95** in every category (mobile), **WCAG 2.2 AA**.

- No client JS, one self-hosted font file, images through `astro:assets` with sizes.
- The hero image loads eagerly with `fetchpriority="high"`; every other image is lazy.
- Contrast (checked): Ink Plum on Cream 9.3:1, on Sky Blue 6.5:1, on Hay Gold 6.0:1; the footer is White Warm on Ink Plum 10:1 (not on Leaf Dark: 3.9:1 fails).
- Touch targets ≥ 48 px (buttons 56 px). Visible focus ring on everything.
- Skip link, landmarks, one `h1` per page, headings in order, `aria-labelledby` on
  sections.
- `prefers-reduced-motion`: all transitions and animations off (`global.css`).
- Layout checked at 390, 1024 and 1440 px wide; no sideways scroll.

## 9. SEO

- Every page: `<title>`, description, canonical, Open Graph, Twitter card, a theme colour
  and a web manifest (`Base.astro`). Indexable pages carry `robots: index, follow,
  max-image-preview:large`; the 404 stays `noindex`. Guides use `og:type article`.
- **JSON-LD** (`src/lib/seo.ts`): one `@graph` per page. It holds the organization
  (12F ApS), the WebSite, the WebPage (a FAQPage on /parents/ and /support/ with the FAQ as
  `mainEntity`), the app (`MobileApplication` + `VideoGame`: iPad, ages 6–10, the safety
  features, no download URL until `APP_LIVE`), a BreadcrumbList on every page but home and
  404, and an Article on the guides. Every `@id` resolves inside the graph; the base URL
  comes from `SITE_URL` (site.config.mjs) only. `<` is escaped in the JSON.
- **App Store:** app ID `6849658986` (`src/lib/app.ts`). `APP_LIVE = false`: the badge is a
  placeholder with no link, and JSON-LD has no `downloadUrl`. When the app is live:
  set `APP_LIVE = true`, add Apple's official badge SVG to `public/badges/`, render it in
  `AppStoreBadge.astro`, and add the Smart App Banner meta to `Base.astro`.
- Sitemap from `@astrojs/sitemap` (404 left out), with `lastmod` from each page's `updated`
  front matter (`src/lib/site.dates.mjs`); pages without a date get none. `robots.txt` names
  it and `/llms.txt`.

## 10. Analytics: cookieless Umami (owner, 2026-12-20)

The site counts page views with **cookieless Umami** on our own server
(`umami.robert-jensen.dk`, website "ponipop.com", id `e6def235-d45a-4778-9ab8-2c28af091b0d`),
like the other 12f sites. The script tag is in `src/layouts/Base.astro`, with
`data-domains="ponipop.com"`: it counts nothing on `localhost`.

- No cookies, no personal data, no other third-party scripts or fonts.
- **Umami is never in the app**: the app collects no data (`docs/kids-and-privacy.md` in
  the app repo).
- `/privacy/` §2 describes it. Any change to analytics changes that page in the same PR.
- No click events yet: the App Store badge is not a link until `APP_LIVE`. Add
  `data-umami-event="app-store-click"` to it then.

## 11. Deploy and the domain switch

- `.github/workflows/deploy.yml`: on push to `main` (and by hand), runs `pnpm test`
  (check, unit tests, build, link check), uploads `dist/` and deploys to GitHub Pages.
  A failed deploy opens or updates an issue labelled `deploy-failure`.
- Pages source is "GitHub Actions" (`build_type=workflow`).
- **Address:** https://ponipop.com/ (since 2026-12-31). `site.config.mjs` holds the URL; Astro
  gets `site` and `base` from it, and every link goes through `url()` / `localeUrl()`.
- **DNS** (Cloudflare zone `ponipop.com`): apex `A`/`AAAA` to GitHub Pages, `www` `CNAME` to
  `12fdk.github.io`. GitHub sends `www` to the apex.
- The custom domain is set in the repo's Pages settings (a workflow deploy ignores the `CNAME`
  file; `public/CNAME` is there for the IndexNow workflow's fallback).
- In App Store Connect the privacy policy URL is https://ponipop.com/privacy/ and the support URL
  https://ponipop.com/support/.

## 12. IndexNow

Every 12fdk site submits changed URLs to IndexNow (Bing, Yandex, Seznam, Naver, Yep) after
each deploy: `.github/workflows/indexnow.yml` (the shared 12fdk workflow) and the public key
file `public/b0b687723d7b1c12e407c2dfb52947d1.txt`.

The key file sits at the host root, so it works only on the real domain. The workflow exits early
when the deployed host ends with `.github.io`.

## 13. Tests

One entry point: `pnpm test` (or `make test`). It runs, in order:

1. `pnpm check`: `astro check` (types in `.astro` and `.ts`).
2. `pnpm unit`: Vitest, `src/lib/*.test.ts` (base path, Markdown links, i18n paths, JSON-LD, the copy schema, the media map).
3. `pnpm build`: also validates the content schemas.
4. `pnpm links`: `scripts/check-links.mjs` walks `dist/` and fails on a link or asset that
   does not exist, or that misses the base path.

The deploy runs the same command, so a red test blocks the deploy.
