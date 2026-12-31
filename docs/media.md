# Media for the landing page

All media lives in `src/assets/media/`. Import the files with `astro:assets`
(`<Image>` / `<Picture>`), so Astro makes the sizes and AVIF/WebP. The files
here are the source-size masters.

> **Placeholder art.** Every picture comes from the Ponipop test app, whose art
> is placeholder art (cut-outs from work-in-progress images, see
> `app/Ponipop/Resources/Placeholders/README.md` in `12fdk/ponipop`). Replace
> all files here when the owner approves the final art.

Source for all files: app repo `12fdk/ponipop` at commit `f2b3e9e` (main,
2026-12-20), Debug build, iOS 27.0 simulator.

## Screenshots (landscape, WebP, quality 70)

Taken on an iPad Pro 13" (M5) simulator (2752×2064) unless the name ends in
`-11in` (iPad Pro 11" (M5), 2420×1668). Each scene was staged with the DEBUG
launch argument `-shot <time>,<door>,<horse>` (`docs/test-app.md` in the app
repo) plus a prepared save file (`world.json`: girl positions, worn tack, held
item, rider). Where the note says "tap", one face sticker was tapped (idb) so
the camera pans to that girl. Status bar override: 9:41, full battery.

| File | Shows | `-shot` + staging | Size |
|---|---|---|---|
| `screen-stable-day.webp` | The stable by day: horse in its stall (door open), Ida and Mila, hay bale, carrots, ball, item bar | `day,open,in` | 2752×2064, 379 KB |
| `screen-horse-tack.webp` | The horse out of the stall with the brown saddle and pink bridle, both girls beside it | `day,open,out`; tack worn; tap Mila | 2752×2064, 369 KB |
| `screen-girl-riding.webp` | Ida rides the saddled horse, Mila stands beside | `day,open,out`; Ida is the rider; tap Mila | 2752×2064, 370 KB |
| `screen-girl-brush.webp` | Ida holds the pink brush next to the horse | `day,open,out`; brush held by Ida; tap Ida | 2752×2064, 375 KB |
| `screen-shop.webp` | The shop sheet open over the stable (items with coin prices) | `day,open,in`; tap the coin sticker | 2752×2064, 260 KB |
| `screen-evening.webp` | The stable with the evening tint | `evening,open,in` | 2752×2064, 327 KB |
| `screen-night.webp` | The stable at night, stall door closed | `night,closed,in` | 2752×2064, 224 KB |
| `screen-stable-day-11in.webp` | Same as `screen-stable-day`, 11" aspect | `day,open,in` | 2420×1668, 314 KB |
| `screen-girl-riding-11in.webp` | Same as `screen-girl-riding`, 11" aspect | as above | 2420×1668, 301 KB |
| `crop-girl-riding.webp` | Crop: Ida rides the saddled horse, Mila beside (the "Ride" play card) | crop 1240×1000+300+700 of `screen-girl-riding.webp`, scaled to 560 wide, quality 80 | 560×452, 45 KB |
| `screen-character-bar.webp` | Crop: the two face stickers (character bar), Ida active | crop (200,30)–(600,240) of the 13" stable-day frame | 400×210, 20 KB |
| `crop-coin.webp` | Crop: the play coin from the shop header, round alpha mask (price step "Pretend coins") | crop (844,473)–(938,567) of `screen-shop.webp` | 94×94, 3 KB |
| `crop-box.webp` | Crop: the sugar-cube box from the shop, card background made transparent (price step "Packs for grown-ups") | crop (985,1160)–(1235,1405) of `screen-shop.webp`, white flood-filled to alpha, trimmed | 234×234, 5 KB |

The shop sheet scrolls, so its last row is cut at the bottom edge; that is the
app, not a crop.

## Cut-out art (WebP with alpha, quality 90)

Trimmed copies of the app's placeholder PNGs
(`app/Ponipop/Resources/Placeholders/`), which passed the app's white-edge
gate (`tools/check_alpha.py`).

| File | Shows | Source PNG | Size |
|---|---|---|---|
| `art-horse.webp` | Chestnut horse, side view | `horse_chestnut.png` | 948×960, 104 KB |
| `art-ida.webp` | Ida, standing | `person_ida.png` | 310×576, 46 KB |
| `art-mila.webp` | Mila, standing | `person_mila.png` | 303×512, 44 KB |
| `art-saddle.webp` | Brown saddle | `prop_saddle_brown.png` | 256×280, 21 KB |
| `art-bridle.webp` | Pink bridle | `prop_bridle_pink.png` | 90×208, 13 KB |
| `art-brush.webp` | Pink brush | `prop_brush_pink.png` | 92×139, 7 KB |
| `art-apples.webp` | Basket of apples (the single apple has no picture in the app) | `prop_apple_basket.png` | 161×165, 12 KB |
| `art-carrots.webp` | Bunch of carrots | `prop_carrot_bunch.png` | 73×128, 7 KB |
| `art-rosette.webp` | Gold rosette | `prop_rosette_gold.png` | 131×208, 11 KB |
| `art-face-ida.webp` | Ida's face sticker | `face_ida.png` | 247×256, 19 KB |
| `art-face-mila.webp` | Mila's face sticker | `face_mila.png` | 256×256, 18 KB |

The props are small (the app draws them small). Do not show them larger than
their size, or they look soft.

## Placeholder scenes and new cut-outs (2026-12-31, app commit `3c028e9`)

**Placeholders (#41): composed, not screenshots.** `scripts/placeholder-scenes.py` puts the app's
own plates, fixtures and cut-outs together (1600×1200). The site shows them without the iPad
bezel (`kind: "scene"`). Replace each one with a real screenshot, `kind: "screen"`.

| File | Shows | Slots | Replace with |
|---|---|---|---|
| `scene-paddock.webp` | Horse, pony and Zoe in the paddock | `creator` | the horse creator screen |
| `scene-barn.webp` | Cow, calf, goat, hen, chicks and Mila | `barn`, `guide-no-ads` | the barn in play |
| `scene-meadow.webp` | Noor and the pony by the duck pond | `guide-offline` | the meadow in play |
| `scene-yard.webp` | Ida, Mila and the pony at the wash place | `guide-horse-games` | washing a horse |

Cut-outs copied from the app's `Placeholders/`, trimmed: `art-place-*` (`city_*.png`, the
buildings of the city), `art-noor`, `art-zoe`, `art-ida`, `art-mila`, `art-pony`, `art-dog`,
`art-goat`, `art-hen`. The owner has not approved the final look of the places and of Zoe yet.

## Open Graph image

| File | Shows | Source | Size |
|---|---|---|---|
| `og-image.png` | The Ponipop logo over the horse, Ida (left), Mila (right), apples and carrots on Cream `#FFF4E0` | composed with PIL from the cut-outs above; the logo (`src/assets/brand/logo.webp`, below) pasted at 185 px high in place of the first placeholder wordmark | 1200×630 |

Use it as `og:image` / `twitter:image`. It is a PNG (not WebP) because some
social sites do not read WebP. The only text is the name.

## Brand (owner-approved, 2026-12-20)

Source: app repo `12fdk/ponipop`, `art/brand/` (issue #74 there). These are the
final art, not placeholders.

| File | From | Size |
|---|---|---|
| `src/assets/brand/logo.webp` | `logo_fredoka_s5_transparent.png` (2528×982), resized to half, WebP q90 with alpha | 1264×491 |
| `public/favicon.ico` | `app_icon_lav_s3.png` (1024²), 48/32/16 px | |
| `public/favicon-32.png` | `app_icon_lav_s3.png`, 32 px | 32×32 |
| `public/apple-touch-icon.png` | `app_icon_lav_s3.png`, 180 px (iOS rounds the corners) | 180×180 |

## How the files were checked

- No image was opened by eye in the tool chain; each frame was checked by the
  qwen vision model on the spark (cut-off parts, overlays, what the scene shows)
  and by pixel checks (tint brightness: day > evening > night; sizes; alpha).
- The save file was read back after launch to confirm the staged state (for
  example, the brush is held by Ida).
- Frames with a cut-off horse were taken again with the camera moved.
