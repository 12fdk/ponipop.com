import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { guideSchema } from "./copy-schema";
import { media } from "./media";

const guidesDir = new URL("../content/guides/en/", import.meta.url);
const files = readdirSync(guidesDir).filter((f) => f.endsWith(".md"));
const guides = files.map((f) => ({ file: f, data: parse(readFileSync(new URL(f, guidesDir), "utf8").split(/^---$/m)[1]) }));
const slugs = new Set(files.map((f) => f.replace(/\.md$/, "")));

describe("guides front matter", () => {
  it("has the three guides", () => expect(slugs.size).toBe(3));

  it.each(guides)("accepts $file", ({ file, data }) => {
    expect(guideSchema.safeParse(data).error, file).toBeUndefined();
  });

  it.each(guides)("names a media slot that exists ($file)", ({ file, data }) => {
    expect(media, `${file}: slot "${data.media}"`).toHaveProperty(data.media);
  });

  it.each(guides)("links only to guides that exist ($file)", ({ file, data }) => {
    for (const slug of data.related) expect(slugs, `${file}: related "${slug}"`).toContain(slug);
  });

  it.each(guides)("has sources with labels and URLs ($file)", ({ file, data }) => {
    expect(data.sources.length).toBeGreaterThan(0);
    for (const s of data.sources) {
      expect(s.label.trim().length, file).toBeGreaterThan(3);
      expect(s.url, file).toMatch(/^https:\/\//);
    }
  });

  it.each(guides)("has a published and an updated date ($file)", ({ file, data }) => {
    expect(new Date(data.published as string).getTime(), file).not.toBeNaN();
    expect(new Date(data.updated as string).getTime(), file).not.toBeNaN();
  });

  it("the answer is one paragraph of 40–70 words", () => {
    for (const { file, data } of guides) {
      const words = data.answer.trim().split(/\s+/).length;
      expect(words, `${file}: ${words} words`).toBeGreaterThanOrEqual(40);
      expect(words, `${file}: ${words} words`).toBeLessThanOrEqual(70);
    }
  });

  it("internal links in the guides resolve to site pages", () => {
    const known = new Set(["/", "/parents/", "/privacy/", "/support/", "/about/", "/guides/", "/guides/choosing-a-horse-game/", "/guides/ipad-games-without-ads/", "/guides/offline-ipad-games/"]);
    for (const { file } of guides) {
      const body = readFileSync(new URL(file, guidesDir), "utf8").split(/^---$/m)[2];
      for (const m of body.matchAll(/\]\((\/[^)]*)\)/g)) expect(known, `${file}: ${m[1]}`).toContain(m[1]);
    }
  });
});
