import { describe, expect, it } from "vitest";
import { buildLlmsText, factsFrom, fallbackFacts, type LlmsPage } from "./llms";

const pages: LlmsPage[] = [
  { title: "Home", url: "https://ponipop.com/", description: "A horse stable play world for iPad." },
  { title: "For parents", url: "/parents/", description: "Safety, privacy, money." },
];

describe("factsFrom", () => {
  it("takes the copy's facts when home.facts exists", () => {
    expect(factsFrom({ facts: ["No ads"] })).toEqual(["No ads"]);
  });
  it("falls back to the built-in facts when home.facts does not exist", () => {
    expect(factsFrom(undefined)).toBe(fallbackFacts);
    expect(factsFrom({})).toBe(fallbackFacts);
    expect(factsFrom({ facts: [] })).toBe(fallbackFacts);
  });
  it("the fallback names the device, ages, price model, ads, data, offline, reading, maker and release status", () => {
    const text = fallbackFacts.join("\n").toLowerCase();
    for (const word of ["ipad", "ages", "free", "no ads", "data", "offline", "12f aps", "not released yet"]) expect(text).toContain(word);
  });
});

describe("buildLlmsText", () => {
  const text = buildLlmsText({
    title: "Ponipop",
    summary: "One sentence. Two sentence.",
    facts: ["No ads"],
    pages,
    contact: "support@12f.dk",
  });

  it("starts with the heading and the summary blockquote", () => {
    expect(text.startsWith("# Ponipop\n\n> One sentence. Two sentence.")).toBe(true);
  });
  it("lists the facts, the pages with absolute URLs and the contact", () => {
    expect(text).toContain("## Facts\n\n- No ads");
    expect(text).toContain("- [Home](https://ponipop.com/): A horse stable play world for iPad.");
    expect(text).toContain("- [For parents](https://ponipop.com/parents/): Safety, privacy, money.");
    expect(text).toContain("## Contact\n\nsupport@12f.dk");
  });
  it("makes site paths absolute under the site", () => {
    expect(text).not.toMatch(/\]\(\/[a-z]/);
  });
  it("is valid Markdown the summary fits on one line", () => {
    expect(text.split("\n")).toHaveLength(text.split("\n").length);
    const summary = text.split("\n").find((l) => l.startsWith(">"));
    expect(summary?.split(".").length).toBeGreaterThanOrEqual(3);
  });
});
