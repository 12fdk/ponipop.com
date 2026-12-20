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
| Client JS | **none** | FAQ uses `<details>`; the world strip is CSS scroll-snap |

## 2. Folder layout

```
site.config.mjs            SITE_URL: the one line that says where the site lives (§11)
astro.config.mjs           site/base from SITE_URL, sitemap
src/
  content.config.ts        content collections and their schemas (§6)
  content/copy/en.yaml     every word of the home page, nav, footer, 404 (one file per locale)
  content/pages/en/*.md    text pages: parents, privacy, support
  assets/media/            images, by slot name (§7)
  styles/tokens.css        design tokens from DESIGN.md (§4)
  styles/global.css        base styles, .sticker, .shelf, reduced motion
  layouts/Base.astro       <head> (meta, OG, canonical, JSON-LD), header, main, footer
  components/              HomePage, ContentPage, SiteHeader, SiteFooter, MediaSlot,
                           StickerButton, AppStoreBadge
  components/sections/     Hero, Play, Feature, World, Parents, Price, Faq
  lib/                     url.ts, i18n.ts, copy.ts, app.ts, seo.ts (+ *.test.ts)
  pages/                   index, parents/, privacy/, support/, 404, robots.txt.ts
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
| `/privacy/` | `content/pages/en/privacy.md` | Privacy policy of the app **and** the site. App Store Connect will point here: never move it |
| `/support/` | `content/pages/en/support.md` | Help, restore purchases, contact |
| `404.html` | `pages/404.astro` | Not in the sitemap, `noindex` |
| `/robots.txt`, `/sitemap-index.xml` | generated | |

Home page sections, in the order of `docs/content.md` §3 (each a component in
`components/sections/`):

| Section | Component | Job |
|---|---|---|
| Hero | `Hero` | What Ponipop is in one look: headline, three tags, App Store badge, link to /parents, the big picture |
| What your child does | `Play` | Four play tiles (feed, groom, dress, ride) standing on a wooden shelf |
| The horse is alive | `Feature` | Picture + text |
| Your own stories | `Feature` (`flip night`) | Picture + text on a Lavender evening band |
| A growing horse world | `World` | Places as a strip you pan through, like the wide scenes in the app; planned places carry a "Coming" sticker (`soon: true`) |
| Made for parents to trust | `Parents` | The promises, calm Ink Plum on Cream, link to /parents |
| Price, plainly | `Price` | Free, play coins, packs for parents; App Store badge |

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
   missing key) and `src/content/pages/da/{parents,privacy,support}.md`.
3. Add `src/pages/da/index.astro` (`<HomePage locale="da" />`) and
   `src/pages/da/<slug>/index.astro` (`<ContentPage locale="da" slug="<slug>" />`).
4. Add a language switch to `SiteHeader` and `hreflang` links in `Base.astro` (not built
   yet: one language does not need them).

All links go through `localeUrl(locale, path)`, so the base path and prefix are right.

## 6. Content model

Copy lives apart from layout, in Astro content collections (`src/content.config.ts`):

- **`copy`**: one YAML file per locale with the nav, footer, App Store badge label, every
  home page section (title, lead, items with an optional `media` slot name and `soon`
  flag), the FAQ and the 404 text. The schema checks title and description lengths (titles 10–60,
  descriptions 50–160 characters).
- **`pages`**: one Markdown file per text page and locale, front matter `title`,
  `description`, `heading`.

The copy in `en.yaml` is **placeholder**. The real words come from `docs/content.md`
(issue #2) and go into these files; no component needs to change.

## 7. Media

Images (issue #3) follow `DESIGN.md`: storybook gouache, made with ComfyUI from the app's
approved art; screenshots show the real game.

- **Where:** the masters are in `src/assets/media/` (list and sources: `docs/media.md`,
  issue #3). `src/lib/media.ts` maps a slot name to an imported file; `MediaSlot` renders
  the mapped image with `astro:assets` (`<Image>`, WebP, `srcset`, lazy except the hero).
  With no mapping it shows a labelled placeholder box of the same shape, so the layout is
  final before the art is chosen. Only imported files are copied into the build.
- **Slots now:**

  | Slot | Shape | Shown at (max) | Master size |
  |---|---|---|---|
  | `hero` | 4:3 | ~640 px wide | 1600 × 1200 |
  | `play-care`, `play-dress`, `play-pickup`, `play-ride` | 1:1 | ~260 px | 800 × 800 |
  | `alive`, `stories` | 4:3 | ~560 px | 1200 × 900 |
  | `world-stable`, `world-paddock`, `world-tackshop` | 16:10 | 460 px | 1200 × 750 |
  | share image (`src/assets/media/og-image.png`) | 1200 × 630 | | 1200 × 630 |
  | App Store badge | Apple's official SVG, `public/badges/` | | |

  A new slot is a new `media:` name in the copy plus an entry in `src/lib/media.ts`.
- **Alt text:** the copy file says what a picture shows; decorative pictures get `alt=""`.
- `public/` is only for files that must keep their URL (badges, favicon).
- The share image: `Base` takes an `image` prop; the follow-up imports `og-image.png` and
  passes its `.src` (already has the base path; `Base` makes it absolute).

## 8. Performance and accessibility

Targets: **Lighthouse ≥ 95** in every category (mobile), **WCAG 2.2 AA**.

- No client JS, one self-hosted font file, images through `astro:assets` with sizes.
- The hero image loads eagerly with `fetchpriority="high"`; every other image is lazy.
- Contrast (checked): Ink Plum on Cream 9.3:1, on Sky Blue 6.5:1, on Hay Gold 6.0:1; the footer is White Warm on Ink Plum 10:1 (not on Leaf Dark: 3.9:1 fails).
- Touch targets ≥ 48 px (buttons 56 px). Visible focus ring on everything.
- Skip link, landmarks, one `h1` per page, headings in order, `aria-labelledby` on
  sections, the world strip is a focusable, labelled scroll region.
- `prefers-reduced-motion`: all transitions and animations off (`global.css`).
- Layout checked at 390, 1024 and 1440 px wide; no sideways scroll.

## 9. SEO

- Every page: `<title>`, description, canonical, Open Graph, Twitter card (`Base.astro`).
- JSON-LD (`src/lib/seo.ts`): `MobileApplication` on the home page (iPadOS, game, free
  offer, publisher 12f ApS) and `FAQPage` on `/support/`.
- **App Store:** app ID `6849658986` (`src/lib/app.ts`). `APP_LIVE = false`: the badge is a
  placeholder with no link, and JSON-LD has no `downloadUrl`. When the app is live:
  set `APP_LIVE = true`, add Apple's official badge SVG to `public/badges/`, render it in
  `AppStoreBadge.astro`, and add the Smart App Banner meta to `Base.astro`.
- Sitemap from `@astrojs/sitemap` (404 left out); `robots.txt` names it.

## 10. Analytics: none

The site has **no analytics, no cookies, no third-party scripts**. The app collects no data
(`docs/kids-and-privacy.md` in the app repo), and the site keeps the same promise.

> **Open decision (owner):** keep **no analytics**, or add **cookieless Umami**
> (`umami.robert-jensen.dk`, as on the other 12f sites) to the parent site only:
> page views and App Store badge clicks, no cookies, no personal data, limited with
> `data-domains` to the real domain. Umami must never be in the app itself. If Umami is
> added, the privacy page must say so in the same change.

## 11. Deploy and the domain switch

- `.github/workflows/deploy.yml`: on push to `main` (and by hand), runs `pnpm test`
  (check, unit tests, build, link check), uploads `dist/` and deploys to GitHub Pages.
  A failed deploy opens or updates an issue labelled `deploy-failure`.
- Pages source is "GitHub Actions" (`build_type=workflow`).
- **Now:** the site lives at the temporary project URL
  **https://12fdk.github.io/ponipop.com/**. `site.config.mjs` holds that URL; Astro gets
  `site` and `base` (`/ponipop.com/`) from it, and every link goes through `url()` /
  `localeUrl()`, so nothing hard-codes the base.

**Switch to ponipop.com** (when DNS is ready):

1. In `site.config.mjs`: `export const SITE_URL = "https://ponipop.com/";` (the one line).
2. Add `public/CNAME` with `ponipop.com`.
3. DNS: apex `A`/`AAAA` records to GitHub Pages, `www` `CNAME` to `12fdk.github.io`.
4. Repo settings → Pages: custom domain `ponipop.com`, then "Enforce HTTPS".
5. `pnpm test`, merge; the link check confirms every link now starts with `/`.
6. In App Store Connect, set the privacy policy and support URLs to the new domain.

## 12. IndexNow

Every 12fdk site submits changed URLs to IndexNow (Bing, Yandex, Seznam, Naver, Yep) after
each deploy: `.github/workflows/indexnow.yml` (the shared 12fdk workflow) and the public key
file `public/b0b687723d7b1c12e407c2dfb52947d1.txt`.

**It skips while the site is on github.io:** the key file must be at the host root, and a
project URL (`/ponipop.com/`) cannot do that. The workflow exits early when the deployed
host ends with `.github.io`. After the domain switch (§11) it runs with no change.

## 13. Tests

One entry point: `pnpm test` (or `make test`). It runs, in order:

1. `pnpm check`: `astro check` (types in `.astro` and `.ts`).
2. `pnpm unit`: Vitest, `src/lib/*.test.ts` (base path, i18n paths, JSON-LD).
3. `pnpm build`: also validates the content schemas.
4. `pnpm links`: `scripts/check-links.mjs` walks `dist/` and fails on a link or asset that
   does not exist, or that misses the base path.

The deploy runs the same command, so a red test blocks the deploy.
