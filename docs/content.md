# Content plan: ponipop.com

The copy for the Ponipop landing page: site map, every section of the home
page, the parents page, the privacy policy draft, the support page and FAQ,
meta and Open Graph text, and the search terms each page targets.
Issue #2. The Astro scaffold (#1) wires this copy into pages; screenshots
and art come from #3.

**Status: owner decisions of 2026-12-20 applied (§10); shipped in
`src/content/` (issue #7).** Lines marked **(owner)** needed
a decision; §10 records the answers. Lines marked **(planned)** describe something the app does not
have yet; the site must say "coming" for them until they ship.

Sources (the app repo `12fdk/ponipop`, private; the app docs win when they
disagree with this file):

- `CLAUDE.md`, `DESIGN.md` (look and tone)
- `docs/game-design.md`, `docs/world.md`, `docs/characters.md`,
  `docs/interactions.md`, `docs/audio.md`
- `docs/kids-and-privacy.md` (safety and privacy rules)
- `docs/business.md` (free base, packs, coins, prices)
- `docs/test-app.md` (what is built today)

Marketing plan: Trilium `Claude › Projects › Ponipop (horse-game) ›
Marketing` (the plan's only home; not made yet). This file is the shipped
website copy that the plan links to.

## 0. Rules for all copy

1. **Same genre, our own game.** Never name, compare with or hint at
   another game, app or brand. Not in copy, not in meta tags, not in
   alt text, not in search terms we target.
2. **Only true claims.** Each claim below maps to a fact in §1. If a fact is
   (planned), the copy says "coming" or leaves it out. Screenshots show the
   real game, not mock-ups.
3. **Child safety.** No scary, violent, romantic or brand content. No
   children's names, faces or photos of real children on the site.
4. **No tracking of anyone on the site** (§1.3). No cookie banner is needed,
   because there are no cookies.
5. **Parents skim.** Short, warm sentences. One idea per paragraph.
   Headlines may be playful. Say "your child" in parent copy; the hero may
   speak to the child ("your own stable").
6. **One home per fact.** The facts are in §1. Pages link to /parents and
   /privacy rather than repeat the details.
7. The words "for kids" are fine on the website. In App Store metadata they
   are allowed only while the app is in the Kids Category (App Review
   Guideline 2.3.8); it will be.

## 1. Facts (the single source for all copy)

### 1.1 What it is

| Fact | Status | App source |
|---|---|---|
| An open play world about horses and stables for iPad | true (test app) | CLAUDE.md |
| Made for girls aged 6–10; the copy says "children 6–10" or "your child" | true | CLAUDE.md |
| No levels, no score, no timers, no losing | true | game-design §5 |
| No reading needed: pictures, sound and motion only; text only in the parent area | true | game-design §3, DESIGN §10 |
| Two gestures: tap and drag. Several fingers can drag at once (two children on one iPad) | true | game-design §3 |
| Pick up anything, put it anywhere | true | interactions |
| Care for the horse: feed, water, brush, comb the mane, pick hooves | true (test app) | interactions |
| Dress the horse: saddle, bridle, halter, blanket snap on | true (test app) | interactions |
| Girls can hold things, eat an apple or a carrot, and ride the horse | true (test app) | interactions "Girls" |
| Lead the horse in and out of its stall | true (test app) | test-app #6 |
| Day, evening and night, chosen by the child | true (test app) | game-design §7 |
| The world saves itself; everything stays where she left it | true (test app) | test-app #9 |
| Every touch gives motion and a soft sound; no failure sounds | true | audio §1 |
| Characters make happy non-word sounds; no words to translate | planned (recorded voices) | audio §5 |
| No spoken words anywhere in the game, not even at the parental gate (it shows a grown-up picture sign and a hold-to-open button) | decided (owner, 2026-12-20; app PR #64) | kids-and-privacy §3.3, audio §1 |
| Four girls, one of them uses a wheelchair as a normal part of the cast | true in the app | characters §3 |
| A horse is never sad, sick, thin or dirty because of the child | true (rule) | game-design §5 |
| Pretend coins from caring for the horse; buy new things in a play shop | true (coin jar refill by care, play shop prototype) | business §3, test-app #7 |
| Coins are never sold for real money | decided | business §3.4 |
| Pack places: riding arena, tack shop, family house | packs for release 1; **not shown on the site** until they ship (owner, 2026-12-20) | world §4 |
| Later places: vet clinic, horse show | planned, later | world §4 |
| Horse creator and girl wardrobe | true in the app | characters §6 |
| Animal names the child can change | true in the app | characters §6 |
| Free places: stable, yard, barn, paddock, meadow | true in the app | business §2 |
| Hand-painted storybook look | true (style), art still in progress | DESIGN §1 |

### 1.2 Safety and money

| Fact | Status | App source |
|---|---|---|
| No ads of any kind | decided rule | kids-and-privacy §1 |
| No chat, no other players, no user-to-user anything | decided rule | CLAUDE.md |
| No account, no sign-in, no free-text input | decided rule | kids-and-privacy §1, characters §6.2 |
| No data collected; App Store privacy label target "Data Not Collected" | target; true only after the Appwrite log check in kids-and-privacy §4 | kids-and-privacy §4 |
| No third-party analytics, crash reporting or tracking SDKs | decided rule | kids-and-privacy §1 |
| No permission prompts (camera, microphone, photos, location, contacts, notifications) | decided rule | kids-and-privacy §1 |
| Parental gate (press and hold, then a sum written in words) before purchases, links out, settings and reset | true (test app gate); full scope planned | kids-and-privacy §3 |
| No push notifications, no daily rewards, no streaks, no "come back" messages | decided rule | game-design §5 |
| Works offline; the whole game needs no network | decided rule | CLAUDE.md |
| App Store Kids Category, age band 6–8 | decided, not yet submitted | kids-and-privacy §2 |
| Free to download, with a free base: the stable, one horse, one girl, every care item; **several more free places, none built yet** (the site names none) | decided (owner, 2026-12-20) | business §2 |
| Optional packs for parents: item packs and place packs | decided; **no prices on the site** until they are final (owner, 2026-12-20) | business §6 |
| Packs are one-time purchases (non-consumable), no subscription | decided | business §5 |
| Family Sharing on for all packs | decided | business §5 |
| Restore purchases in the parent area | decided | business §5 |
| The child never sees a real price; no pop-up sells packs | decided rule | business §1, §2 |
| Every item needed to care for a horse is free | decided rule | business §4 |
| Made by 12f ApS, Denmark | true | kids-and-privacy §5 |

### 1.3 The website

| Fact | Status |
|---|---|
| Static site on GitHub Pages (later ponipop.com) | true |
| Cookieless Umami (self-hosted, umami.robert-jensen.dk; website "ponipop.com", counts only on ponipop.com via `data-domains`). No cookies, no tracking pixels, no embedded third-party content (no YouTube, no Google Fonts: fonts are self-hosted). The app never uses Umami | decided (owner, 2026-12-20); `/privacy/` §2 says so |
| No newsletter or email form, no pre-order sign-up | decided (owner, 2026-12-20) |
| GitHub (the host) may log IP addresses for security | true (GitHub's own policy) |
| IndexNow pings search engines on each deploy (no visitor data) | planned (global rule for every 12f site) |

## 2. Site map

```
/            Home (one page, sections in §3)
/parents     For parents: safety, money, what your child does (§4)
/guides      Guide index: horse games, ads, offline play (issue #39)
/guides/<slug>  One guide: the answer first, then the body, sources, related guides
/about       Who makes Ponipop: 12F ApS, the rules, how it earns money
/privacy     Privacy policy: the app and the site (§5, draft)
/support     Help, FAQ, contact (§6, FAQ in §7)
```

Header: logo (left) · "For parents" · "Support" · App Store badge or
"Coming soon" sticker (right).
Footer: "For parents" · "Guides" · "About" · "Privacy" · "Support" · "© 2026 12f ApS" ·
one line: "No ads. No chat. No data collected."

English only for now (owner, 2026-12-20); Danish maybe later.

## 3. Home page

One page, sections in order: Hero, Play, the horse is alive, Five places,
Four girls, A horse of their own, A barn full of animals, Your own stories,
Made for parents to trust, Price plainly, At a glance, Quick answers (FAQ).
Each section has: goal, headline, sub-line, body, media, CTA. The main CTA
everywhere is the App Store badge. Before launch it is a "Coming soon to the
App Store" sticker that is not a link **(owner: a pre-order page in App
Store Connect could replace it)**.

### 3.1 Hero

- **Goal:** say in five seconds what it is and who it is for; make a
  horse-loving child say "I want that".
- **Headline:** "Your own horse stable. Everything you touch does
  something."
- **Sub-line:** "Ponipop is a cosy horse play world for iPad, made for
  children 6–10. Feed, brush, dress and ride, and make up your own
  stories."
- **Body:** none. Three small stickers under the sub-line:
  "No ads" · "No reading needed" · "Plays offline".
- **Media:** the stable in daylight: the chestnut horse with a white
  blaze (the test app horse) in its open stall, a girl beside it holding
  an apple, hay bale and water bucket in front, Hay Gold sparkles at the
  horse's mouth. Wide crop, storybook gouache. On mobile: crop to horse +
  girl.
- **CTA:** App Store badge (or "Coming soon"). Second, text link:
  "What parents should know →" (/parents).

### 3.2 What your child does

- **Goal:** show the play, in pictures, for parents who ask "but what do
  you *do*?".
- **Headline:** "Pick it up. Put it anywhere. Watch what happens."
- **Sub-line:** "There are no levels and no score. Your child plays, and
  the stable answers."
- **Body:** four tiles, each one picture and one line:
  1. **Feed** — "An apple for the horse? Munch, munch, sparkle."
  2. **Groom** — "Brush until the coat shines."
  3. **Dress** — "Saddle, bridle and a blanket snap right on."
  4. **Ride** — "Put a girl on the horse and off they go."
- **Media:** one short loop or still per tile from the test app: apple to
  mouth; brush with gold twinkles; saddle snapping on; girl on the horse
  being led. (#3 records them on the iPad simulator.)
- **CTA:** none (keep scrolling).

### 3.3 The horse is alive

- **Goal:** the emotional hook: the horse is the heart of the game.
- **Headline:** "A horse that loves you back."
- **Sub-line:** "It nickers when you come near, munches its hay and
  flicks an ear."
- **Body:** "The horse breathes, blinks and looks around. It bounces when
  you tap it and shines after a good brush. It is never sad or sick
  because of your child. A hungry horse just looks at the hay net."
- **Media:** close-up of the horse's head, ears forward, happy; a second
  frame with the hoof lifted for the hoof pick.
- **CTA:** none.

### 3.4 Your own stories

- **Goal:** sell open-ended play (role-play, creativity) to parents.
- **Headline:** "No rules. Just her stories."
- **Sub-line:** "A birthday in the stable. A ride at sunset. A horse who
  needs a blanket tonight."
- **Body:** "Ponipop gives your child the stage, not the plot. She moves
  the girls and the horses, sets up the stable her way and plays out her
  own scenes. Day turns to night when she taps the moon. Next time,
  everything is where she left it."
- **Media:** the stable at night, lamps glowing, the horse dozing, a girl
  with the lantern in her hand.
- **CTA:** none.

### 3.5 Five places to explore (issue #38)

- **Goal:** show the whole free world, not just the stable.
- **Headline:** "Five places to explore."
- **Sub-line:** "Walk from one to the next, or tap a building in the little
  city. All five are part of the free game."
- **Body:** five buildings in one row on the green hill, bottom-aligned, no
  cards, no border, no box, no shadow. Each one a picture and one line:
  1. **Stable** — "Three stalls, a wall of saddles and a hay loft to climb up to."
  2. **Yard** — "A muddy horse, a hose and a lot of foam."
  3. **Barn** — "Milk the cow, gather the eggs, clip a sheep."
  4. **Paddock** — "Let the horses loose and watch them roll in the grass."
  5. **Meadow** — "Pick flowers, have a picnic and meet the ducks."
- **Media:** the five place cut-outs (`place-stable`, `place-yard`,
  `place-barn`, `place-paddock`, `place-meadow`), ratio "auto".
- **Look:** a full-width Sky Blue band that ends in a meadow, with Hills
  edges top and bottom like the hero. From 900 px: five columns in one row.
  Below 900 px: a horizontal scroll-snap strip, each item about 62 vw wide
  (max 260 px), the next one peeking in. Text on the green is Ink Plum.
- **CTA:** none (keep scrolling).

### 3.6 Four girls to play (issue #38)

- **Goal:** the cast, and that Zoe's wheelchair is normal.
- **Headline:** "Four girls to play."
- **Sub-line:** "Ida, Mila, Noor and Zoe all ride, groom, feed and dress up.
  Your child can switch between them at any time."
- **Body:** "Zoe uses a wheelchair, and she can do and reach everything the
  others can."
- **Media:** the four girl cut-outs (`girl-ida`, `girl-mila`, `girl-noor`,
  `girl-zoe`), standing on one shared ground line, slightly overlapping,
  sizes from their own aspect ratios; heights relative to each other: Ida
  100%, Zoe 97%, Noor 94%, Mila 89%. No cards. All four fit at 390 px wide
  without sideways scroll. Text left, girls right (above the text on phones).
- **CTA:** none.

### 3.7 A horse of their own (issue #38)

- **Goal:** the horse creator: no reading, no wrong choice.
- **Headline:** "A horse of their own."
- **Sub-line:** "Horse or pony, coat, markings, mane, eyes and a name."
- **Body:** "Your child picks from pictures, so there is nothing to read. A
  name can come from a list, a roll of the dice or the keyboard, and it stays
  on the iPad. No choice is wrong, and everything can be changed later."
- **Media:** the `creator` scene (the paddock picture).
- **CTA:** none.

### 3.8 A barn full of animals (issue #38)

- **Goal:** the barn life, safe and gentle.
- **Headline:** "A barn full of animals."
- **Sub-line:** "A cow and her calf, hens and chicks, sheep, pigs and a goat
  that borrows hats."
- **Body:** "Your child can milk the cow, hatch an egg, clip a sheep and fill
  the mud bath for the pigs. The animals are never ill, hurt or hungry, and
  nothing goes wrong if nobody comes."
- **Media:** the `barn` scene.
- **CTA:** none.

### 3.9 Made for parents to trust

- **Goal:** the parent's "is it safe?" answered in one glance; send them to
  /parents for detail.
- **Headline:** "Safe by design, not by setting."
- **Sub-line:** "These are rules built into the game, not settings you have to find. There is nothing to switch on and nothing your child can switch off."
- **Body:** six icon tiles, one line each:
  1. **No ads, ever.** "Not ours, not anyone's."
  2. **No chat, no strangers.** "Your child plays alone, or with a friend
     on the same iPad."
  3. **No data collected.** "No account, no sign-in, no tracking."
  4. **No pressure.** "No timers, no daily rewards, no notifications."
  5. **Grown-ups only for money.** "Purchases and links sit behind a
     parental gate."
  6. **Plays offline.** "In the car, on a plane, anywhere."
- **Media:** icons in the app's sticker style (DESIGN §10), Ink Plum on
  Cream.
- **CTA:** "Read the details for parents →" (/parents).

### 3.10 Price, plainly

- **Goal:** remove the fear of hidden costs.
- **Headline:** "Free to play. Fair to grow."
- **Sub-line:** "Five places to start with, all free. Extra places and item
  packs are one-time buys, for grown-ups only."
- **Body:** "Five places, all four girls, a horse of your child's own and
  every item needed to care for the horses. In play, your child earns pretend
  coins by caring for the horse and spends them in a play shop. Coins are
  never sold for real money. Extra places and item packs are one-time
  purchases that you choose in the parent area. No subscription. Family
  Sharing is on."
- **Media:** the play shop basket with coin pictures (no numbers). Beside
  each step a small cut-out from the app: the horse (free), the play coin,
  a box (item packs). One term for paid content: "item packs" (business §2).
- **CTA:** App Store badge (or "Coming soon").

### 3.11 Ponipop at a glance (issue #38)

- **Goal:** the facts in one table, for parents who want the short answer.
- **Headline:** "Ponipop at a glance"
- **Body:** a real table, at most 760 px wide, rows separated by a step in
  background tone (White Warm and transparent), no lines: What it is · Device
  · Ages (6–10) · Reading · Internet · Ads · Data · Price · Made by · Release.
- **CTA:** none.

### 3.12 Quick answers (issue #38)

- **Goal:** the first five FAQ questions on the home page, then a link to
  /support.
- **Headline:** "Quick answers"
- **Body:** the first `home.faq.count` (5) items of the shared FAQ (§7):
  What is Ponipop? · What age is it for? · Is it free? · Are there ads? ·
  Does it work without internet? Then a plain link "All questions and
  answers" to /support.
- **CTA:** "All questions and answers" (/support).

## 4. /parents: for parents

**Goal:** the full answer to "is this right and safe for my child?", in a
form a parent can read in two minutes. Links to /privacy for the legal
text.

**Headline:** "What parents should know"
**Intro:** "Ponipop is a quiet, safe place to play with horses. Here is
exactly what is in it, and what is not."

### Who it is for
"Ponipop is made for children 6–10 who love horses. It needs no reading:
everything is pictures, sounds and motion. Two gestures are enough: tap
and drag. Younger brothers and sisters can play too. Two children can
play on one iPad at the same time."

### What your child does
"There are no levels, no score and no way to lose. Your child explores the
stable, picks things up and tries them out. An apple on the horse? It
eats it. A brush? The coat shines. A girl on the saddle? She rides. She
makes up her own stories, and the world remembers everything."

"Every touch has a soft sound and a small animation. There are no scary
sounds, no 'wrong' buzzers and nothing sad. The horse is never ill or
unhappy because of your child."

### What is not in it
- No ads, of any kind.
- No chat, no other players, no messages.
- No account and no sign-in. Your child never types anything.
- No timers, energy, lives, daily rewards or streaks.
- No push notifications.
- No requests for the camera, microphone, photos or location.
- No links out of the app in the play area.

### Privacy, in one paragraph
"Ponipop collects no data about your child, your family or your iPad. The
game saves on the iPad itself. We use no analytics or tracking tools.
Apple may share crash reports with us only if you have allowed that in the
iPad's settings. The full policy is on the [privacy page](/privacy)."

### The parental gate
"Some things are for grown-ups only: buying packs, restoring purchases,
links to websites, settings and resetting the world. They sit behind a
parental gate. You press and hold a button, then answer a sum that is
written in words. A child who cannot read it yet cannot pass. A wrong
answer just gives a new sum."

### Money: what is free, what costs
- **Free:** the stable, a horse, a girl and every item needed to care for
  the horse. More free places are planned; they are not built yet (§10).
- **Pretend coins:** your child earns them by caring for the horse and
  finding them in the world, and spends them in a play shop. They are not
  for sale, at any price.
- **Packs for grown-ups:** new places and themed item sets are one-time
  purchases in the parent area. Prices are not set yet (no prices on the
  site, §10).
- **No subscription.** Family Sharing is on, so brothers and sisters on
  other iPads get your packs too. "Restore purchases" is in the parent
  area.
- **No pressure to buy.** Your child never sees a real price, and no
  pop-up asks for money.

### Offline
"Ponipop works with no internet. Free seasonal extras may download when
the iPad is online; the game never needs them."

### Screen time
"Ponipop has no rewards for coming back and no reason to keep playing past
the point of fun. A typical session is 10–20 minutes, and your child can
stop at any time: the game saves all the time. Use the iPad's own Screen
Time to set limits; Ponipop does not fight them."

### App Store
"Ponipop will be in the App Store's Kids Category, for ages 6–8, which
means Apple checks it against strict rules on ads, data and links.
Children up to 10 enjoy it too."

**CTA:** App Store badge (or "Coming soon") · "Read the privacy policy →"
· "Questions? Support →"

## 5. /privacy: privacy policy (DRAFT)

> **Draft, owner to review; not legal advice.** It must match
> `docs/kids-and-privacy.md` in the app repo and the App Store privacy
> label. Fill in the bracketed fields. Review again before each release
> and whenever the app or the site changes (a new SDK, cloud save, a
> feedback form, analytics on the site).

**Ponipop privacy policy**
Last updated: [date]

Ponipop is an iPad game for children, made by 12f ApS, [address],
Denmark, CVR [number] ("we"). This policy covers the Ponipop app and the
website ponipop.com.

**The short version: we collect no personal data from your child or from
you.**

### 1. The app

**What we collect: nothing.** The app has no account, no sign-in, no
free-text input and no chat. It does not ask for the camera, microphone,
photos, location, contacts or notifications. It contains no ads, no
analytics, no crash-reporting tools and no tracking tools from us or from
anyone else. It uses no advertising identifier and does not track your
child across apps or websites.

**Your child's play world** (the horses, items, where things stand,
pretend coins) is saved only on the iPad. We cannot see it. If you delete
the app, it is gone. You can also reset it in the parent area.

**Purchases** are handled by Apple through the App Store. We do not
receive your name, payment details or Apple ID. We only learn, through
Apple, that a pack was bought, so that the app can unlock it.

**Downloaded content.** When the iPad is online, the app may download free
extra content (for example seasonal items) from our content server
[provider and region, e.g. Appwrite, EU]. The request contains no
identifier for your child, you or the device. Like every web server, the
server sees the iPad's IP address to send the file. [We do not store
these addresses / we keep them for at most N days for security, then
delete them — owner to confirm after the log check in
kids-and-privacy §4.]

**Data from Apple.** Apple gives us summary sales figures and, only if you
have chosen to share them in the iPad's settings, anonymous crash reports
and usage statistics. These do not identify you or your child. Apple's own
privacy policy covers what Apple does.

**Links and purchases sit behind a parental gate,** so a child cannot
leave the app or start a purchase alone.

### 2. The website

The website counts visits with Umami, an open-source analytics tool that
we run on our own server. It uses no cookies and stores no personal data
(the shipped wording is in `src/content/pages/en/privacy.md`). The app
never uses Umami. The website has no ads, no forms and no other tracking.

The website is hosted by GitHub Pages (GitHub, Inc.). GitHub may log
visitors' IP addresses for security and to keep the service running; see
GitHub's privacy statement. We do not receive or use these logs.

If you email us, we use your email only to answer you, and we delete it
when it is no longer needed [owner: e.g. 12 months].

### 3. Children's privacy laws

Ponipop is made to meet the App Store Kids Category rules, the US
Children's Online Privacy Protection Act (COPPA), the EU and UK GDPR, and
the UK Age Appropriate Design Code. Because we collect no personal
information from children, we do not ask for parental consent to collect
it. If this ever changes, we will update this policy first and ask for
consent where the law requires it, and only in the parent area.

### 4. Your rights

Under the GDPR you have the right to access, correct and delete personal
data about you, and to complain to a data protection authority (in
Denmark: Datatilsynet, datatilsynet.dk). Because we hold no data from the
app, there is normally nothing to access or delete. For emails you sent
us, write to [contact email].

### 5. Changes

We will post any change here with a new date. If a change means we start
to collect any data, we will say so in the app's parent area and in the
App Store before it takes effect.

### 6. Contact

12f ApS, [address], Denmark · [contact email]

## 6. /support

**Headline:** "Help and questions"
**Intro:** "Most answers are below. If not, write to us. A real person
answers." (No reply time until the owner sets one.)

**Contact button** (under the headline, a sticker button that opens
email): "Email support: support@12f.dk".

Sections:

1. **FAQ** (§7).
2. **Purchases:** "Packs are bought in the parent area, behind the
   parental gate. To get them on a new iPad, open the parent area and tap
   'Restore purchases'. For a refund, use Apple's 'Report a problem'
   page (reportaproblem.apple.com); Apple handles all payments."
3. **Start over:** "To reset the play world, open the parent area and
   choose reset. This cannot be undone."
4. **Contact:** "Email support@12f.dk. Please tell us your
   iPad model and what happened. Never send photos of your child."

The page shows the email address as plain text (mailto link), not a form.

## 7. FAQ

Used on /support; the first six also go in FAQPage structured data on
/parents.

1. **What is Ponipop?**
   An open play world about horses and stables for iPad. Your child feeds,
   brushes, dresses and rides horses, and makes up her own stories. There
   are no levels, no score and no way to lose.

2. **What age is it for?**
   Children 6–10. It needs no reading, so younger children can play too.
   In the App Store it will be in the Kids Category, ages 6–8.

3. **Does my child need to read?**
   No. Everything is pictures, sounds and motion. The only text is in the
   parent area.

4. **Are there ads?**
   No. Not now, not later, not ours and not anyone else's.

5. **Does Ponipop collect data about my child?**
   No. There is no account, no sign-in and no tracking. The game saves on
   the iPad. Details are on the [privacy page](/privacy).

6. **Can my child talk to strangers?**
   No. There is no chat and no online play. Two children can play
   together on the same iPad.

7. **Is it free?**
   The download and a complete stable are free, with everything needed to
   care for the horse. Extra places and item packs are optional one-time
   purchases for grown-ups. There is no subscription.

8. **Can my child buy things by accident?**
   No. Real purchases are only in the parent area, behind a parental gate,
   and then Apple asks for confirmation too. In play, your child only uses
   pretend coins, which cannot be bought.

9. **What are the coins?**
   Pretend money. Your child earns coins by caring for the horse and
   finding them in the world, and spends them on new things in a play
   shop. Coins are never sold for real money.

10. **Does it work without internet?**
    Yes. The whole game works offline.

11. **Which iPads does it run on?**
    Any iPad with iPadOS 17 or later. It is made for iPad in landscape. There is no iPhone version.

12. **Will there be more horses and places?**
    Yes. More places and horses are planned, as free updates and as
    optional packs. We do not promise dates.

## 8. Meta, Open Graph and App Store pitch

Title ≤ 60 characters, description ≤ 155. OG image: 1200×630, the hero
picture with the logo, no text other than "Ponipop" **(#3)**.

| Page | `<title>` | meta description | og:title | og:description |
|---|---|---|---|---|
| / | Ponipop: a horse stable play world for iPad, ages 6–10 | Feed, brush, dress and ride horses in a cosy stable. No ads, no chat, no data collected, no reading needed. Plays offline. | Ponipop: your own horse stable | A cosy horse play world for iPad, for children 6–10. No ads, no chat, no reading needed. |
| /parents | Is Ponipop safe? A guide for parents | No ads, no chat, no account, no data collected. Purchases behind a parental gate. What your child does and what it costs. | Ponipop for parents | Everything parents should know: safety, privacy, money and what your child does. |
| /privacy | Privacy policy · Ponipop | Ponipop collects no personal data from children or parents. No ads, no analytics, no tracking. The app and the website. | Ponipop privacy policy | We collect no personal data. The full policy for the app and the website. |
| /support | Help and FAQ · Ponipop | Answers about age, ads, purchases, coins and offline play, and how to reach us. | Ponipop help and FAQ | Answers for parents, and how to reach a real person. |

**App Store-style short pitch** (for the App Store subtitle, social bios,
press; subtitle ≤ 30 characters):

- Subtitle: "Horse stable play world" (23)
- One line: "Your own horse stable, where everything you touch does
  something."
- Short pitch (≈ 50 words): "Ponipop is a cosy horse play world for iPad.
  Children 6–10 feed, brush, dress and ride horses, set up the stable
  their way and make up their own stories. No levels, no score, no
  reading needed. No ads, no chat and no data collected. A complete stable
  is free; extra places are optional."

Structured data: `SoftwareApplication` (name, operatingSystem "iPadOS",
applicationCategory "GameApplication", offers price 0, the App Store URL
once live) on /; `FAQPage` on /parents and /support. No rating markup
until there are real ratings.

## 9. Search terms

Method: Google autocomplete (2026-12-20, US English) for each seed phrase,
plus a web search of what parents compare. No volumes (no keyword tool
used); the list shows phrases parents really type. Phrases that name
another game or brand are left out on purpose (§0 rule 1), even where they
have volume.

| Phrase (as typed) | Seen in autocomplete | Target page | How |
|---|---|---|---|
| horse games for kids | yes (also "… free", "… to play") | / | title, hero sub-line |
| horse game for kids ipad / horse game ipad / best horse game ipad | yes | / | title, H1 area, `SoftwareApplication` |
| horse games for girls / horse riding games for girls | yes | / | sub-line and alt text say "girls" only where natural; the site says "children" by default **(owner: how much to say "girls")** |
| pony games for kids / pony games for girls | yes | / | body copy mentions ponies once the pony is in the game (characters §1) |
| horse riding game for kids / horse riding game ipad | yes | / | §3.2 "Ride" tile |
| horse care game / best horse care game | yes | / | §3.2, §3.3 |
| horse stable game / horse stable games | yes | / | title ("horse stable") |
| horse dress up game | yes | / | §3.2 "Dress" tile |
| ipad games for 6 year olds (… no ads, best, good) | yes | /parents | "6–10", "no ads" in title and intro |
| safe ipad games for 8 year olds / safe ipad games for 6 year olds | yes / typed but no suggestions | /parents | title "Is Ponipop safe?" |
| ipad kids games no ads / kids games without ads ipad / best ipad games no ads kids | yes | /parents, / | "No ads" sticker, FAQ 4 |
| kids games no wifi / ipad kids games no wifi / offline games for kids ipad | yes | /parents | "Offline" section, FAQ 10 |
| best ipad apps for 7 year old girl / ipad games for 8 year olds | yes | / | age range in title and hero |
| gift ideas for a horse loving girl (… christmas, birthday) | yes | / | seasonal line in hero or a short section near Christmas **(owner)**; an app is a small gift, so do not overclaim |
| ipad games for kids without in app purchases / kids games with no ads or in app purchases | yes | none | **Do not target.** Ponipop has optional packs; claiming "no in-app purchases" would be false. /parents explains the gate and the free base honestly, which still answers these parents. |
| digital dollhouse app / pretend play app | typed, few or no suggestions | /parents (one mention) | low demand; use as a description, not a target |

Rules: one main phrase per page; no keyword stuffing; alt text describes
the picture ("a girl brushes a chestnut horse in a cosy stable"). Search
Console (`gsc-query`) checks real queries after launch; update this table
then.

## 10. Owner decisions (answered 2026-12-20)

The questions that were open, with the owner's answers. The site copy in
`src/content/` follows them.

1. **Free places:** five places are free in the app: the stable, the yard, the barn, the
   paddock and the meadow. The site names them (issue #38).
2. **Website privacy:** cookieless Umami on the site (never in the app);
   `/privacy/` §2 describes it.
3. **Sign-up:** none (no email form, no pre-order page).
4. **Support email:** support@12f.dk. Company: 12F ApS, CVR 45362957,
   Denmark (from 12f.dk). **Still missing:** the street address (12f.dk
   does not show it), the reply time, the content-server provider and log
   retention, the email retention time. `/privacy/` keeps these in
   [brackets] and shows a "Draft" note.
5. **Wording:** "children" (and "your child", "they" in story copy).
6. **Section 3.5:** left out.
7. **Prices:** none on the site for now.
8. **Devices:** iPad only, iPadOS 17.0 or later (app `project.yml`).
9. **Language:** English only for now.
10. **No spoken words** in the game, including the parental gate (app
    PR #64). The site never mentions a spoken prompt.
