import { readFileSync, readdirSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { media, ogImage } from "./media";

const copy = parse(readFileSync(new URL("../content/copy/en.yaml", import.meta.url), "utf8"));
const pagesDir = new URL("../content/pages/en/", import.meta.url);
const pages = readdirSync(pagesDir).map((f) => parse(readFileSync(new URL(f, pagesDir), "utf8").split(/^---$/m)[1]));
const source = readFileSync(new URL("./media.ts", import.meta.url), "utf8");

/** Every `media:` value anywhere in the copy: a slot name or a list of slot names. */
function slots(node: unknown): string[] {
  if (Array.isArray(node)) return node.flatMap(slots);
  if (node && typeof node === "object")
    return Object.entries(node).flatMap(([k, v]) => {
      if (k !== "media") return slots(v);
      if (typeof v === "string") return [v];
      if (Array.isArray(v)) return v.filter((s): s is string => typeof s === "string");
      return [];
    });
  return [];
}

describe("media map", () => {
  it("maps every slot the copy names", () => {
    const used = slots(copy);
    expect(used.length).toBeGreaterThan(0);
    for (const slot of used) expect(media, `slot "${slot}"`).toHaveProperty(slot);
  });
  it("maps every slot the text pages name, as cut-outs", () => {
    const used = slots(pages);
    expect(used.length).toBe(pages.length);
    for (const slot of used) expect(media[slot]?.kind, `slot "${slot}"`).toBe("art");
  });
  it("imports only files that exist", () => {
    const files = [...source.matchAll(/from "(\.\.\/assets\/media\/[^"]+)"/g)].map((m) => m[1]);
    expect(files.length).toBeGreaterThan(0);
    for (const f of files) expect(existsSync(new URL(f, import.meta.url)), f).toBe(true);
  });
  it("gives every image alt text and a size", () => {
    for (const [slot, m] of Object.entries(media)) {
      expect(m.alt.trim().length, slot).toBeGreaterThan(10);
      expect(m.src.width, slot).toBeGreaterThan(0);
    }
  });
  it("shows screenshots in landscape", () => {
    for (const m of Object.values(media).filter((m) => m.kind === "screen")) expect(m.src.width).toBeGreaterThan(m.src.height);
  });
  it("uses a 1200×630 share image", () => {
    expect([ogImage.width, ogImage.height]).toEqual([1200, 630]);
  });
});
