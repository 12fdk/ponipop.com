import { describe, expect, it } from "vitest";
import { defaultLocale, localePath, locales, localeTag } from "./i18n";

describe("localePath", () => {
  it("leaves the default locale unprefixed", () => {
    expect(localePath("en", "/parents/")).toBe("/parents/");
    expect(localePath("en")).toBe("/");
  });
  it("prefixes other locales", () => {
    expect(localePath("da", "/parents/")).toBe("/da/parents/");
    expect(localePath("da")).toBe("/da/");
  });
  it("adds a missing leading slash", () => {
    expect(localePath("en", "privacy/")).toBe("/privacy/");
  });
  it("has a tag for every locale, and English is the default", () => {
    expect(defaultLocale).toBe("en");
    for (const l of locales) expect(localeTag[l]).toBeTruthy();
  });
});
