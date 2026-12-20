import { describe, expect, it } from "vitest";
import { joinBase, linksWithBase } from "./url";

describe("joinBase", () => {
  it("joins a project-site base and a path", () => {
    expect(joinBase("/ponipop.com/", "/parents/")).toBe("/ponipop.com/parents/");
  });
  it("accepts a base without a trailing slash", () => {
    expect(joinBase("/ponipop.com", "/parents/")).toBe("/ponipop.com/parents/");
  });
  it("works on a root domain", () => {
    expect(joinBase("/", "/parents/")).toBe("/parents/");
    expect(joinBase("/", "/")).toBe("/");
  });
  it("gives the base for the home page", () => {
    expect(joinBase("/ponipop.com/", "/")).toBe("/ponipop.com/");
  });
  it("keeps files without a slash", () => {
    expect(joinBase("/ponipop.com/", "favicon.svg")).toBe("/ponipop.com/favicon.svg");
  });
});

describe("linksWithBase", () => {
  it("adds the base to root links", () => {
    expect(linksWithBase('<a href="/privacy/">p</a>', "/ponipop.com/")).toBe('<a href="/ponipop.com/privacy/">p</a>');
  });
  it("keeps links that have the base, and external, mail and protocol-relative links", () => {
    const html = '<a href="/ponipop.com/support/"></a><a href="https://x.test/"></a><a href="mailto:a@b.c"></a><a href="//x.test/"></a>';
    expect(linksWithBase(html, "/ponipop.com/")).toBe(html);
  });
  it("works at the domain root", () => {
    expect(linksWithBase('<a href="/support/">s</a>', "/")).toBe('<a href="/support/">s</a>');
  });
});
