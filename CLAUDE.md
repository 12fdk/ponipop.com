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
  hard-coded `/path`, so the site also builds under a base path.
- Copy goes in `src/content/` (home page, pages, guides), never in components. Set `updated:` when a
  page or guide changes: the page, the JSON-LD and the sitemap show it.
- Placeholder pictures (`docs/media.md`, #41) use `kind: "scene"`, never the iPad frame. Logic goes in `src/lib/` with tests.

## Commands

```
# No pnpm on the spark: use npx pnpm@10.34.5 <command>
pnpm install
pnpm dev       # local dev server: http://localhost:4321/
pnpm preview   # serve the built dist/
pnpm test      # astro check + vitest + build + link check (= make test); run before a PR and before merge
```

## Hosting

GitHub Pages via `.github/workflows/deploy.yml` on push to `main`, at **https://ponipop.com/**
(DNS in Cloudflare; `docs/architecture.md` §11). IndexNow runs after each deploy.

Work: GitHub issues in this repo, feature branches, PRs.
