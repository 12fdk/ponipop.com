import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * All words on the site live here, apart from the layout (docs/architecture.md §6).
 * - copy:  one YAML file per locale (src/content/copy/en.yaml): the home page, nav, footer, FAQ.
 * - pages: one Markdown file per page and locale (src/content/pages/en/privacy.md).
 * `media` fields name a slot in src/assets/media/ (components/MediaSlot.astro).
 */
const meta = z.object({
  title: z.string().min(10).max(60),
  description: z.string().min(50).max(160),
});
const card = z.object({
  title: z.string(),
  text: z.string(),
  media: z.string().optional(),
  /** Planned, not in the app yet: shows a "coming" sticker (docs/content.md). */
  soon: z.boolean().default(false),
});
const feature = z.object({ title: z.string(), lead: z.string(), body: z.string(), media: z.string() });

const copy = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/copy" }),
  schema: z.object({
    nav: z.object({ play: z.string(), parents: z.string(), support: z.string(), skip: z.string() }),
    footer: z.object({ privacy: z.string(), support: z.string(), parents: z.string(), company: z.string() }),
    badge: z.object({ soon: z.string() }),
    soon: z.string(),
    home: z.object({
      meta,
      hero: z.object({ title: z.string(), lead: z.string(), tags: z.array(z.string()).max(4), parentsLink: z.string(), media: z.string() }),
      play: z.object({ title: z.string(), lead: z.string(), items: z.array(card).min(1) }),
      alive: feature,
      stories: feature,
      world: z.object({ title: z.string(), lead: z.string(), places: z.array(card).min(1) }),
      parents: z.object({ title: z.string(), lead: z.string(), promises: z.array(card).min(1), more: z.string() }),
      price: z.object({ title: z.string(), lead: z.string(), tiers: z.array(card).min(1) }),
    }),
    /** The FAQ, shown on /support (docs/content.md §7). */
    faq: z.object({
      title: z.string(),
      items: z.array(z.object({ q: z.string(), a: z.string() })).min(1),
    }),
    notFound: z.object({ meta, title: z.string(), text: z.string(), home: z.string() }),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/pages" }),
  schema: z.object({ title: z.string().min(10).max(60), description: z.string().min(50).max(160), heading: z.string() }),
});

export const collections = { copy, pages };
