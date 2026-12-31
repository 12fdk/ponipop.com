import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { copySchema, pageSchema } from "./copy-schema";

const dir = new URL("../content/", import.meta.url);
const copy = parse(readFileSync(new URL("copy/en.yaml", dir), "utf8"));
const pages = readdirSync(new URL("pages/en/", dir)).filter((f) => f.endsWith(".md"));
const frontMatter = (f: string) => parse(readFileSync(new URL(`pages/en/${f}`, dir), "utf8").split(/^---$/m)[1]);

describe("copy schema", () => {
  it("accepts en.yaml", () => expect(copySchema.safeParse(copy).error).toBeUndefined());
  it("rejects a title over 60 characters", () => {
    const bad = structuredClone(copy);
    bad.home.meta.title = "x".repeat(61);
    expect(copySchema.safeParse(bad).success).toBe(false);
  });
  it("shows no more FAQ items on /parents than there are", () => {
    expect(copy.faq.parents).toBeLessThanOrEqual(copy.faq.items.length);
  });
  it("has no prices and no placeholder text (owner, 2026-12-20)", () => {
    expect(JSON.stringify(copy)).not.toMatch(/\$\d|USD|placeholder/i);
  });
  it("maps every media slot the home copy names (the girls' media is a list)", () => {
    const home = copy.home as {
      play: { items: { media?: string }[] };
      alive: { media: string };
      places: { items: { media: string }[] };
      girls: { media: string[] };
      creator: { media: string };
      barn: { media: string };
      stories: { media: string };
      price: { media: string };
    };
    const slots = [
      ...home.play.items.map((i) => i.media),
      home.alive.media,
      ...home.places.items.map((i) => i.media),
      ...home.girls.media,
      home.creator.media,
      home.barn.media,
      home.stories.media,
      home.price.media,
    ].filter((s): s is string => typeof s === "string" && s.length > 0);
    expect(slots.length).toBeGreaterThan(0);
    // The slots themselves are checked against src/lib/media.ts in media.test.ts; here only that
    // the copy names them (the schema allows no missing key).
    expect(slots).toContain("girl-ida");
    expect(home.girls.media).toHaveLength(4);
  });
  it("shows the five first FAQ questions on the home page and on /parents", () => {
    const items = copy.faq.items as { q: string }[];
    expect(copy.home.faq.count).toBe(5);
    expect(items.slice(0, 5).map((i) => i.q)).toEqual([
      "What is Ponipop?",
      "What age is it for?",
      "Is it free?",
      "Are there ads?",
      "Does it work without internet?",
    ]);
    // /parents shows the safety questions parents had there: data, strangers, reading.
    const parents = items.slice(0, copy.faq.parents).map((i) => i.q);
    expect(parents).toContain("Does Ponipop collect data about my child?");
    expect(parents).toContain("Can my child talk to strangers?");
    expect(parents).toContain("Does my child need to read?");
  });
});

describe("page schema", () => {
  it.each(pages)("accepts %s", (f) => expect(pageSchema.safeParse(frontMatter(f)).error).toBeUndefined());
  it("rejects a contact button without a real email", () => {
    expect(pageSchema.safeParse({ ...frontMatter("support.md"), contact: { label: "Email", email: "support" } }).success).toBe(false);
  });
  it("puts the support email in a contact button on /support", () => expect(frontMatter("support.md").contact.email).toBe("support@12f.dk"));
  it("marks the privacy policy as a draft", () => expect(frontMatter("privacy.md").draft).toBeTruthy());
  it("has the parents, privacy, support and about pages", () => expect(pages.sort()).toEqual(["about.md", "parents.md", "privacy.md", "support.md"]));
});
