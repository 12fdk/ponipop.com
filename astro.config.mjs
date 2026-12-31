import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITE_URL } from "./site.config.mjs";
import { pageDates } from "./src/lib/site.dates.mjs";

const url = new URL(SITE_URL);
// The `updated` front matter of every page, for the sitemap's lastmod (site.dates.mjs).
const dates = pageDates("./src/content/pages/en");

// https://astro.build/config
export default defineConfig({
  site: url.origin,
  base: url.pathname,
  // Every page lives at a folder URL (/parents/), the same as its canonical and sitemap entry.
  trailingSlash: "always",
  integrations: [
    // 404.html must be emitted as a file for GitHub Pages, but not listed.
    sitemap({
      filter: (page) => !page.includes("/404"),
      // Pages with an `updated` date get it as lastmod; pages without get none.
      serialize: (item) => {
        const date = dates.get(new URL(item.url).pathname.replace(url.pathname, "/"));
        return date ? { ...item, lastmod: date } : item;
      },
    }),
  ],
});
