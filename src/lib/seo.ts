import { APP_LIVE, appStoreUrl } from "./app";

/** The MobileApplication JSON-LD node for the home page. Adds the App Store link only once the app is live. */
export function appJsonLd(opts: { url: string; description: string; inLanguage: string; live?: boolean }) {
  const live = opts.live ?? APP_LIVE;
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Ponipop",
    description: opts.description,
    url: opts.url,
    inLanguage: opts.inLanguage,
    operatingSystem: "iPadOS",
    applicationCategory: "GameApplication",
    // Free base game; packs are in-app purchases for parents (ponipop docs/business.md).
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: "12f ApS" },
    ...(live ? { downloadUrl: appStoreUrl(), installUrl: appStoreUrl() } : {}),
  };
}

/** FAQPage JSON-LD from the copy's FAQ items. */
export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}
