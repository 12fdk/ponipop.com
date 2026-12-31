import { describe, expect, it } from "vitest";
import { buildLlmsText, factsFrom, type LlmsPage } from "./llms";

const pages: LlmsPage[] = [
  { title: "Home", url: "https://ponipop.com/", description: "A horse stable play world for iPad." },
  { title: "For parents", url: "/parents/", description: "Safety, privacy, money." },
];

describe("factsFrom", () => {
  it("turns the home page's facts table into lines", () => {
    expect(factsFrom([{ label: "Ads", value: "None" }])).toEqual(["Ads: None"]);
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
});
