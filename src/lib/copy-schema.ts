import { z } from "astro/zod";

/**
 * The schemas of the content collections (src/content.config.ts), apart from Astro so a unit test
 * can parse the copy files too (copy-schema.test.ts).
 * - copy:  one YAML file per locale (src/content/copy/en.yaml): the home page, nav, footer, FAQ.
 * - pages: one Markdown file per page and locale (src/content/pages/en/privacy.md).
 * `media` fields name a slot in src/lib/media.ts.
 */
const meta = z.object({
  title: z.string().min(10).max(60),
  description: z.string().min(50).max(160),
});
const card = z.object({ title: z.string(), text: z.string(), media: z.string().optional() });
const feature = z.object({ title: z.string(), lead: z.string(), body: z.string(), media: z.string() });
const place = z.object({ title: z.string(), text: z.string(), media: z.string() });
const factRow = z.object({ label: z.string(), value: z.string() });

export const copySchema = z.object({
  nav: z.object({ play: z.string(), parents: z.string(), support: z.string(), skip: z.string() }),
  footer: z.object({ privacy: z.string(), support: z.string(), parents: z.string(), company: z.string(), promise: z.string() }),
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
});
