import { z } from "astro/zod";

/**
 * The schemas of the content collections (src/content.config.ts), apart from Astro so a unit test
 * can parse the copy files too (copy-schema.test.ts).
 * - copy:  one YAML file per locale (src/content/copy/en.yaml): the home page, nav, footer, FAQ.
 * - pages: one Markdown file per page and locale (src/content/pages/en/privacy.md).
 * - guides: one Markdown file per guide and locale (src/content/guides/en/choosing-a-horse-game.md).
 * `media` fields name a slot in src/lib/media.ts.
 */
const meta = z.object({
  title: z.string().min(10).max(60),
  description: z.string().min(50).max(160),
});
const card = z.object({ title: z.string(), text: z.string(), media: z.string().optional() });
const feature = z.object({ title: z.string(), lead: z.string(), body: z.string(), media: z.string() });
/** An "Updated …" date shown at the end of the page, UTC, in English. */
const updated = z.coerce.date().optional();
const place = z.object({ title: z.string(), text: z.string(), media: z.string() });
const factRow = z.object({ label: z.string(), value: z.string() });

export const copySchema = z.object({
  nav: z.object({ play: z.string(), parents: z.string(), support: z.string(), skip: z.string() }),
  footer: z.object({
    privacy: z.string(),
    support: z.string(),
    parents: z.string(),
    guides: z.string(),
    about: z.string(),
    company: z.string(),
    promise: z.string(),
  }),
  /** soon: the long label (hero, price); short: the header sticker. Both shown until APP_LIVE. */
  badge: z.object({ soon: z.string(), short: z.string() }),
  home: z.object({
    meta,
    hero: z.object({ title: z.string(), lead: z.string(), tags: z.array(z.string()).max(4), parentsLink: z.string(), media: z.string() }),
    play: z.object({ title: z.string(), lead: z.string(), items: z.array(card).min(1) }),
    alive: feature,
    places: z.object({ title: z.string(), lead: z.string(), items: z.array(place).min(1) }),
    girls: z.object({ title: z.string(), lead: z.string(), body: z.string(), media: z.array(z.string()).min(1) }),
    creator: feature,
    barn: feature,
    stories: feature,
    parents: z.object({ title: z.string(), lead: z.string(), promises: z.array(card).min(1), more: z.string() }),
    price: z.object({ title: z.string(), lead: z.string(), media: z.string(), tiers: z.array(card).min(1) }),
    facts: z.object({ title: z.string(), rows: z.array(factRow).min(1) }),
    /** The home FAQ: the first `count` items of the shared faq.items, with a link to /support/. */
    faq: z.object({ title: z.string(), count: z.number().int().min(1), more: z.string() }),
  }),
  /** The FAQ: all of it on /support, the first `parents` items on /parents (docs/content.md §7). */
  faq: z.object({
    title: z.string(),
    parents: z.number().int().min(1),
    items: z.array(z.object({ q: z.string(), a: z.string() })).min(1),
  }),
  notFound: z.object({ meta, title: z.string(), text: z.string(), home: z.string() }),
});

export const pageSchema = z.object({
  title: z.string().min(10).max(60),
  description: z.string().min(50).max(160),
  heading: z.string(),
  /** Shown as a visible "draft" note at the top (the privacy policy until the owner signs it off). */
  draft: z.string().optional(),
  /** A cut-out art slot (src/lib/media.ts) beside the heading. */
  media: z.string().optional(),
  /** A contact sticker button near the top (/support). */
  contact: z.object({ label: z.string(), email: z.email() }).optional(),
  /** Shown as "Updated 31 December 2026" at the end of the page (docs/architecture.md §6). */
  updated,
});

/** One guide in the `guides` collection. The answer is one paragraph, shown first in larger type. */
export const guideSchema = z.object({
  title: z.string().min(10).max(60),
  description: z.string().min(50).max(160),
  heading: z.string(),
  /** One paragraph (40–70 words), the quick answer, shown first in larger type. */
  answer: z.string().min(40).refine((s) => s.trim().split(/\s+/).length <= 70, "the answer is at most 70 words"),
  /** A picture slot (src/lib/media.ts). */
  media: z.string(),
  published: z.coerce.date(),
  updated,
  /** Where the facts come from; linked in a "Sources" list. */
  sources: z.array(z.object({ label: z.string(), url: z.url() })).min(1),
  /** Slugs of other guides in this collection. */
  related: z.array(z.string()).default([]),
});
