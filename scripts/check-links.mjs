// Checks every internal link and asset in the built site (dist/) points at a file that exists,
// and that it carries the base path (a "/x/" link without it breaks on the github.io project URL).
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { SITE_URL } from "../site.config.mjs";

const dist = new URL("../dist/", import.meta.url).pathname;
const base = new URL(SITE_URL).pathname; // "/ponipop.com/" or "/"

export function targets(html) {
  const out = [];
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) out.push(m[1]);
  for (const m of html.matchAll(/\ssrcset="([^"]+)"/g)) for (const part of m[1].split(",")) out.push(part.trim().split(/\s+/)[0]);
  return out.filter((u) => u && !/^(https?:|mailto:|tel:|data:|#)/.test(u));
}

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? htmlFiles(p) : p.endsWith(".html") ? [p] : [];
  });
}

if (!existsSync(dist)) {
  console.error("dist/ is missing: run pnpm build first.");
  process.exit(1);
}
const errors = [];
let checked = 0;
for (const file of htmlFiles(dist)) {
  for (const t of targets(readFileSync(file, "utf8"))) {
    checked++;
    const path = decodeURI(t.split(/[?#]/)[0]);
    if (!path.startsWith(base)) {
      errors.push(`${file.slice(dist.length)}: "${t}" is relative or misses the base ${base}`);
      continue;
    }
    const rel = path.slice(base.length);
    const onDisk = join(dist, rel.endsWith("/") || rel === "" ? join(rel, "index.html") : rel);
    if (!existsSync(onDisk)) errors.push(`${file.slice(dist.length)}: "${t}" → missing ${onDisk.slice(dist.length)}`);
  }
}
console.log(`Link check: ${checked} links in ${htmlFiles(dist).length} pages, ${errors.length} broken.`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
