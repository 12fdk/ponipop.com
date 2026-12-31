// The `updated` date of every page, read from the Markdown front matter (issue #39).
// Used by the sitemap (astro.config.mjs) to set lastmod; pages without a date get none.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

/** The site path of a content file: content/pages/en/parents.md → "/parents/". */
export function pagePathFor(file) {
  return `/${file.replace(/\.md$/, "")}`;
}

/**
 * Every page's updated date as a site path → Date map. Reads the text pages (baseDir) and the
 * guides (baseDir/../guides/<locale>). Missing or malformed front matter is skipped.
 */
export function pageDates(baseDir) {
  const out = new Map();
  const sources = [
    { dir: baseDir, prefix: "" },
    { dir: join(baseDir, "..", "..", "guides", "en"), prefix: "guides/" },
  ];
  for (const { dir, prefix } of sources) {
    for (const file of readdirSync(dir)) {
      if (!file.endsWith(".md")) continue;
      const raw = readFileSync(join(dir, file), "utf8");
      const fm = raw.split(/^---$/m)[1];
      if (!fm) continue;
      const updated = parse(fm)?.updated;
      const date = updated instanceof Date ? updated : updated ? new Date(`${updated}T00:00:00Z`) : null;
      if (date && !Number.isNaN(date.getTime())) out.set(`/${prefix}${file.replace(/\.md$/, "")}/`, date);
    }
  }
  return out;
}
