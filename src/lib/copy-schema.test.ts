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
