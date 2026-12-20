import { describe, expect, it } from "vitest";
import { joinBase } from "./url";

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
