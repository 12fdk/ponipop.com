import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITE_URL } from "./site.config.mjs";

const url = new URL(SITE_URL);

// https://astro.build/config
export default defineConfig({
  site: url.origin,
  base: url.pathname,
  // Every page lives at a folder URL (/parents/), the same as its canonical and sitemap entry.
  trailingSlash: "always",
  integrations: [
    // 404.html must be emitted as a file for GitHub Pages, but not listed.
    sitemap({ filter: (page) => !page.includes("/404") }),
  ],
});
