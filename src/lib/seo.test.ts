import { describe, expect, it } from "vitest";
import { appJsonLd, faqJsonLd } from "./seo";
import { APP_LIVE } from "./app";

const base = { url: "https://example.test/", description: "d", inLanguage: "en" };

describe("appJsonLd", () => {
  it("describes a free iPad game", () => {
    const ld = appJsonLd(base);
    expect(ld["@type"]).toBe("MobileApplication");
    expect(ld.operatingSystem).toBe("iPadOS");
    expect(ld.offers.price).toBe("0");
  });
  it("has no App Store link while the app is not live", () => {
    expect(APP_LIVE).toBe(false);
    expect(appJsonLd(base)).not.toHaveProperty("downloadUrl");
  });
  it("links the App Store once live", () => {
    expect(appJsonLd({ ...base, live: true }).downloadUrl).toBe("https://apps.apple.com/app/id6849658986");
  });
});

describe("faqJsonLd", () => {
  it("turns each item into a question with an answer", () => {
    const ld = faqJsonLd([{ q: "Ads?", a: "None." }]);
    expect(ld["@type"]).toBe("FAQPage");
    expect(ld.mainEntity).toEqual([{ "@type": "Question", name: "Ads?", acceptedAnswer: { "@type": "Answer", text: "None." } }]);
  });
});
