# ponipop.com

The landing site for **Ponipop**, the iPad horse play world for children aged 6–10.
App repo: private `12fdk/ponipop` (its `CLAUDE.md`, `DESIGN.md`, `docs/`). This repo is the
website only; the app's code and art stay in the app repo.

Readers: **parents first** (what the child does, safety, privacy, price), and children who
look at it with a parent.

## Documents

| File | What |
|---|---|
| `docs/architecture.md` | Stack, folders, pages, design tokens, content model, media, SEO, analytics decision, deploy, domain switch, IndexNow, tests |
| `docs/content.md` | The site copy, word for word (issue #2) |

## Rules (from the app repo, they apply here too)

- **Look:** match the app's `DESIGN.md` (palette, rounded wonky shapes, soft warm-brown
  outlines, sticker buttons, Fredoka). Tokens: `src/styles/tokens.css`. Change a colour in
  `DESIGN.md` first.
- **Same genre, our own game:** never name, show or imitate another game.
- **Child safety:** nothing scary, violent, romantic or brand-related, in words or pictures.
- **Analytics:** only cookieless Umami on our own server (owner, 2026-12-20,
  `docs/architecture.md` §10). No cookies, no other third-party hosts (fonts, scripts).
  Any change updates `/privacy/`. Never analytics in the app.
- **Facts must match the app repo:** prices and packs (`docs/business.md`), privacy
  (`docs/kids-and-privacy.md`). The app is not on the App Store yet: no App Store link
  until `APP_LIVE` in `src/lib/app.ts` is true.
- **`/privacy/` and `/support/` never move:** App Store Connect will point at them.
- Every internal link goes through `url()` / `localeUrl()` (`src/lib/`), never a
  hard-coded `/path`: the site runs under `/ponipop.com/` until the domain is live.
- Copy goes in `src/content/`, never in components. Logic goes in `src/lib/` with tests.

## Commands

```
pnpm install
pnpm dev       # local dev server: http://localhost:4321/ponipop.com/
pnpm preview   # serve the built dist/
pnpm test      # astro check + vitest + build + link check (= make test); run before a PR and before merge
```

## Hosting

GitHub Pages via `.github/workflows/deploy.yml` on push to `main`. Now at
https://12fdk.github.io/ponipop.com/. Moving to ponipop.com is one line in
`site.config.mjs` plus a `public/CNAME`: steps in `docs/architecture.md` §11.
IndexNow (`.github/workflows/indexnow.yml`) skips until then.

Work: GitHub issues in this repo, feature branches, PRs.
