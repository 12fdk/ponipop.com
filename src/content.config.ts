import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { copySchema, guideSchema, pageSchema } from "./lib/copy-schema";

/** All words on the site live here, apart from the layout (docs/architecture.md §6). Schemas: src/lib/copy-schema.ts. */
const copy = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/copy" }),
  schema: copySchema,
});

const pages = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/pages" }),
  schema: pageSchema,
});

const guides = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/guides" }),
  schema: guideSchema,
});

export const collections = { copy, pages, guides };
