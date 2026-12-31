import { APP_LIVE, appStoreUrl } from "./app";
import { SITE_URL } from "../../site.config.mjs";

/** The site origin, without a trailing slash (SITE_URL is the one place that names it). */
export const SITE = SITE_URL.replace(/\/$/, "");

const COMPANY = { name: "12F ApS", url: "https://www.12f.dk/", email: "support@12f.dk", vatID: "DK45362957" };
const BRAND = "Ponipop";

/** The full app description, the same node on every page (docs/content.md §8, the short pitch). */
export const APP_DESCRIPTION =
  "Ponipop is a cosy horse play world for iPad. Children 6–10 feed, brush, dress and ride horses, set up the stable their way and make up their own stories. No levels, no score, no reading needed. No ads, no chat and no data collected. Five places are free; extra places and item packs are optional.";

/** JSON-LD text: `<` escaped so the node stays safe inside a <script> element. */
export function jsonLdString(node: object): string {
  return JSON.stringify(node).replace(/</g, "\\u003c");
}

function iso(date?: Date): string | undefined {
  return date ? date.toISOString().slice(0, 10) : undefined;
}

/** Organization: 12F ApS, the maker of Ponipop. */
export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": `${SITE}/#organization`,
    name: COMPANY.name,
    url: COMPANY.url,
    email: COMPANY.email,
    address: { "@type": "PostalAddress", addressCountry: "DK" },
    vatID: COMPANY.vatID,
    brand: { "@type": "Brand", name: BRAND },
  };
}

/** WebSite, pointed at the organization. */
export function websiteNode(inLanguage: string) {
  return {
    "@type": "WebSite",
    "@id": `${SITE}/#website`,
    name: BRAND,
    url: `${SITE}/`,
    inLanguage,
    publisher: { "@id": `${SITE}/#organization` },
  };
}

/** The app on every page: one node, the same facts everywhere. */
export function appNode(opts: { inLanguage: string; image?: string; live?: boolean }) {
  const live = opts.live ?? APP_LIVE;
  return {
    "@type": ["MobileApplication", "VideoGame"],
    "@id": `${SITE}/#app`,
    name: BRAND,
    description: APP_DESCRIPTION,
    url: `${SITE}/`,
    inLanguage: opts.inLanguage,
    gamePlatform: "iPad",
    operatingSystem: "iPadOS 17.0 or later",
    applicationCategory: "GameApplication",
    genre: ["Pretend play", "Horse game"],
    playMode: "SinglePlayer",
    isAccessibleForFree: true,
    // Free base game; packs are in-app purchases for parents (ponipop docs/business.md).
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    isFamilyFriendly: true,
    audience: { "@type": "PeopleAudience", suggestedMinAge: 6, suggestedMaxAge: 10 },
    featureList: [
      "No ads",
      "No chat",
      "No account",
      "Plays offline",
      "No reading needed",
      "Purchases behind a parental gate",
    ],
    ...(opts.image ? { image: opts.image } : {}),
    author: { "@id": `${SITE}/#organization` },
    publisher: { "@id": `${SITE}/#organization` },
    // The app is not live yet: no download or install URL until APP_LIVE (docs/architecture.md §9).
    ...(live ? { downloadUrl: appStoreUrl(), installUrl: appStoreUrl() } : {}),
  };
}

/** A page's FAQ items, for the FAQPage mainEntity of a WebPage node. */
export function faqMainEntity(items: { q: string; a: string }[]) {
  return items.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  }));
}

/**
 * The JSON-LD @graph of one page: organization, website, the page, the app, a breadcrumb and
 * (for guides) an Article. Pages pass absolute URLs; the base of every @id is SITE, said once here.
 */
export function pageGraph(opts: {
  url: string;
  name: string;
  description: string;
  inLanguage: string;
  image?: string;
  /** Shown at the end of the page ("Updated …"); dateModified on the WebPage. */
  updated?: Date;
  /** Published date (guides): datePublished on the Article node. */
  published?: Date;
  /** The FAQ of this page: the WebPage becomes a FAQPage with these questions. */
  faq?: { q: string; a: string }[];
  /** A guide: an Article node for it. */
  guide?: boolean;
  /** Guide only: sources of the Article node. */
  sources?: { label: string; url: string }[];
  /** Breadcrumb trail (home and 404 have none); the last item is this page. */
  breadcrumb?: { name: string; url: string }[];
}) {
  const { url, name, description, inLanguage, image, updated, published, faq, guide, sources, breadcrumb } = opts;
  const webpageId = `${url}#webpage`;
  const graph: Record<string, unknown>[] = [organizationNode(), websiteNode(inLanguage)];

  const webpage: Record<string, unknown> = {
    "@type": faq?.length ? ["WebPage", "FAQPage"] : "WebPage",
    "@id": webpageId,
    url,
    name,
    description,
    inLanguage,
    isPartOf: { "@id": `${SITE}/#website` },
    about: { "@id": `${SITE}/#app` },
    ...(image ? { primaryImageOfPage: { "@type": "ImageObject", url: image } } : {}),
    ...(iso(updated) ? { dateModified: iso(updated) } : {}),
    ...(faq?.length ? { mainEntity: faqMainEntity(faq) } : {}),
    ...(breadcrumb?.length ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
  };
  graph.push(webpage);

  graph.push(appNode({ inLanguage, image }));

  if (breadcrumb?.length) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: breadcrumb.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        item: new URL(b.url, SITE).href,
      })),
    });
  }

  if (guide) {
    graph.push({
      "@type": "Article",
      headline: name,
      description,
      datePublished: iso(published ?? updated),
      dateModified: iso(updated ?? published),
      author: { "@id": `${SITE}/#organization` },
      publisher: { "@id": `${SITE}/#organization` },
      ...(image ? { image } : {}),
      ...(sources?.length ? { citation: sources.map((s) => ({ "@type": "CreativeWork", name: s.label, url: s.url })) } : {}),
      mainEntityOfPage: { "@id": webpageId },
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
