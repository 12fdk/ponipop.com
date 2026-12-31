import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  APP_DESCRIPTION,
  SITE,
  appNode,
  faqMainEntity,
  jsonLdString,
  organizationNode,
  pageGraph,
  websiteNode,
} from "./seo";
import { APP_LIVE } from "./app";
import { locales } from "./i18n";

const page = {
  url: "https://example.test/parents/",
  name: "Is Ponipop safe?",
  description: "A page for parents.",
  inLanguage: "en",
  image: "https://ponipop.com/og-image.png",
};

/** Every @id in a graph and every @id that nodes point at. */
function ids(graph: { "@graph": Record<string, unknown>[] }) {
  const declared = new Set<string>();
  const refs: string[] = [];
  for (const node of graph["@graph"]) {
    if (typeof node["@id"] === "string") declared.add(node["@id"]);
    for (const m of JSON.stringify(node).matchAll(/"@id":"(https?:[^"]+)"/g)) refs.push(m[1]);
  }
  return { declared, refs: refs.filter((r) => !declared.has(r)) };
}

describe("SITE", () => {
  it("is the site origin without a slash", () => {
    expect(SITE).toBe("https://ponipop.com");
  });
});

describe("jsonLdString", () => {
  it("escapes < so the node cannot close the script", () => {
    const s = jsonLdString({ text: "</script><b>" });
    expect(s).not.toContain("<");
    expect(s).toContain("\\u003c/script>\\u003cb>");
  });
});

describe("organizationNode", () => {
  it("is 12F ApS with its VAT id and the Ponipop brand", () => {
    const org = organizationNode();
    expect(org["@id"]).toBe("https://ponipop.com/#organization");
    expect(org.name).toBe("12F ApS");
    expect(org.vatID).toBe("DK45362957");
    expect(org.email).toBe("support@12f.dk");
    expect(org.address).toEqual({ "@type": "PostalAddress", addressCountry: "DK" });
    expect(org.brand).toEqual({ "@type": "Brand", name: "Ponipop" });
  });
});

describe("websiteNode", () => {
  it("points at the organization", () => {
    const site = websiteNode("en");
    expect(site["@id"]).toBe("https://ponipop.com/#website");
    expect(site.name).toBe("Ponipop");
    expect(site.publisher).toEqual({ "@id": "https://ponipop.com/#organization" });
  });
});

describe("appNode", () => {
  it("is a game for children 6–10 with the safety features", () => {
    const app = appNode({ inLanguage: "en" });
    expect(app["@type"]).toEqual(["MobileApplication", "VideoGame"]);
    expect(app["@id"]).toBe("https://ponipop.com/#app");
    expect(app.description).toBe(APP_DESCRIPTION);
    expect(app.gamePlatform).toBe("iPad");
    expect(app.operatingSystem).toBe("iPadOS 17.0 or later");
    expect(app.audience).toEqual({ "@type": "PeopleAudience", suggestedMinAge: 6, suggestedMaxAge: 10 });
    expect(app.featureList).toContain("No ads");
    expect(app.author).toEqual({ "@id": "https://ponipop.com/#organization" });
    expect(app.publisher).toEqual({ "@id": "https://ponipop.com/#organization" });
  });
  it("has no download or install URL while the app is not live", () => {
    expect(APP_LIVE).toBe(false);
    const app = appNode({ inLanguage: "en" });
    expect(app).not.toHaveProperty("downloadUrl");
    expect(app).not.toHaveProperty("installUrl");
  });
  it("links the App Store once live", () => {
    const app = appNode({ inLanguage: "en", live: true });
    expect(app.downloadUrl).toBe("https://apps.apple.com/app/id6849658986");
    expect(app.installUrl).toBe(app.downloadUrl);
  });
});

describe("the app and breadcrumbs", () => {
  it("keeps one app url on every page and offers the free download", () => {
    const app = appNode({ inLanguage: "en" });
    expect(app.url).toBe("https://ponipop.com/");
    expect(app.offers).toEqual({ "@type": "Offer", price: "0", priceCurrency: "USD" });
  });
  it("writes absolute breadcrumb URLs", () => {
    const g = pageGraph({ ...page, breadcrumb: [{ name: "Home", url: "/" }, { name: "Guides", url: "/guides/" }] });
    expect(JSON.stringify(g)).toContain('"item":"https://ponipop.com/guides/"');
  });
});

describe("faqMainEntity", () => {
  it("turns each item into a question with an answer", () => {
    expect(faqMainEntity([{ q: "Ads?", a: "None." }])).toEqual([
      { "@type": "Question", name: "Ads?", acceptedAnswer: { "@type": "Answer", text: "None." } },
    ]);
  });
});

describe("pageGraph", () => {
  const graph = pageGraph(page);

  it("puts organization, website, webpage and app in one graph", () => {
    expect(graph["@context"]).toBe("https://schema.org");
    const types = graph["@graph"].map((n) => n["@type"]);
    expect(types).toContain("Organization");
    expect(types).toContain("WebSite");
    expect(types).toContain("WebPage");
    expect(types).toContainEqual(["MobileApplication", "VideoGame"]);
    expect(graph["@graph"].length).toBe(4);
  });

  it("resolves every @id inside the graph", () => {
    const { refs } = ids(graph);
    expect(refs).toEqual([]);
  });

  it("links the webpage to the website and the app", () => {
    const webpage = graph["@graph"].find((n) => n["@type"] === "WebPage");
    expect(webpage?.["@id"]).toBe("https://example.test/parents/#webpage");
    expect(webpage?.isPartOf).toEqual({ "@id": "https://ponipop.com/#website" });
    expect(webpage?.about).toEqual({ "@id": "https://ponipop.com/#app" });
    expect(webpage?.primaryImageOfPage).toEqual({ "@type": "ImageObject", url: "https://ponipop.com/og-image.png" });
  });

  it("makes a FAQ page a WebPage and FAQPage with the questions", () => {
    const faq = pageGraph({ ...page, url: "https://example.test/support/", faq: [{ q: "Ads?", a: "None." }] });
    const webpage = faq["@graph"].find((n) => (n["@type"] as string[]).includes("FAQPage"));
    expect(webpage?.["@type"]).toEqual(["WebPage", "FAQPage"]);
    expect(webpage?.mainEntity).toEqual(faqMainEntity([{ q: "Ads?", a: "None." }]));
    // No separate FAQPage node next to it.
    expect(faq["@graph"].filter((n) => n["@type"] === "FAQPage")).toHaveLength(0);
  });

  it("adds a breadcrumb list and points the webpage at it", () => {
    const crumbed = pageGraph({
      ...page,
      breadcrumb: [
        { name: "Home", url: "https://example.test/" },
        { name: "Guides", url: "https://example.test/guides/" },
        { name: page.name, url: page.url },
      ],
    });
    const breadcrumb = crumbed["@graph"].find((n) => n["@type"] === "BreadcrumbList");
    expect(breadcrumb?.["@id"]).toBe("https://example.test/parents/#breadcrumb");
    expect(breadcrumb?.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Home", item: "https://example.test/" },
      { "@type": "ListItem", position: 2, name: "Guides", item: "https://example.test/guides/" },
      { "@type": "ListItem", position: 3, name: page.name, item: page.url },
    ]);
    const webpage = crumbed["@graph"].find((n) => (n["@type"] as string[]).includes("WebPage"));
    expect(webpage?.breadcrumb).toEqual({ "@id": "https://example.test/parents/#breadcrumb" });
    const { refs } = ids(crumbed);
    expect(refs).toEqual([]);
  });

  it("has no breadcrumb without one", () => {
    expect(graph["@graph"].some((n) => n["@type"] === "BreadcrumbList")).toBe(false);
  });

  it("adds an Article for a guide, with the published date", () => {
    const guide = pageGraph({
      ...page,
      guide: true,
      published: new Date("2026-12-31T00:00:00Z"),
      updated: new Date("2026-12-31T00:00:00Z"),
      sources: [{ label: "Apple", url: "https://example.test/apple" }],
    });
    const article = guide["@graph"].find((n) => n["@type"] === "Article");
    expect(article?.headline).toBe(page.name);
    expect(article?.datePublished).toBe("2026-12-31");
    expect(article?.dateModified).toBe("2026-12-31");
    expect(article?.author).toEqual({ "@id": "https://ponipop.com/#organization" });
    expect(article?.mainEntityOfPage).toEqual({ "@id": "https://example.test/parents/#webpage" });
    const webpage = guide["@graph"].find((n) => (n["@type"] as string[]).includes("WebPage"));
    expect(webpage?.dateModified).toBe("2026-12-31");
    const { refs } = ids(guide);
    expect(refs).toEqual([]);
  });

  it("shows dateModified only when the page has an updated date", () => {
    const webpage = graph["@graph"].find((n) => n["@type"] === "WebPage");
    expect(webpage).not.toHaveProperty("dateModified");
    const updated = pageGraph({ ...page, updated: new Date("2026-12-31T00:00:00Z") });
    const w = updated["@graph"].find((n) => (n["@type"] as string[]).includes("WebPage"));
    expect(w?.dateModified).toBe("2026-12-31");
  });

  it("carries the app on every page", () => {
    for (const p of [page, { ...page, faq: [{ q: "q", a: "a" }] }, { ...page, published: new Date(), breadcrumb: [{ name: "Home", url: "https://example.test/" }] }]) {
      const g = pageGraph(p);
      expect(g["@graph"].some((n) => n["@id"] === "https://ponipop.com/#app")).toBe(true);
    }
  });

  it("has no hard-coded site URL apart from SITE", () => {
    const src = readSeoSource();
    const hardCoded = [...src.matchAll(/https:\/\/ponipop\.com/g)].length;
    // Only the SITE constant's definition may name the site (site.config.mjs holds the URL).
    expect(hardCoded).toBe(0);
  });
});

function readSeoSource(): string {
  return readFileSync(new URL("./seo.ts", import.meta.url), "utf8");
}

describe("every locale builds a graph", () => {
  it("has a tag for each locale and resolves its ids", () => {
    for (const locale of locales) {
      const g = pageGraph({ ...page, inLanguage: locale });
      const { refs } = ids(g);
      expect(refs, locale).toEqual([]);
    }
  });
});
