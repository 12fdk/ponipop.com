import type { APIRoute } from "astro";
import { getCollection, getEntry } from "astro:content";
import { buildLlmsText, factsFrom } from "../lib/llms";
import { getCopy } from "../lib/copy";

/** llms.txt: a Markdown summary of the site for language models (src/lib/llms.ts, llmstxt.org). */
export const GET: APIRoute = async ({ site }) => {
  const base = new URL(import.meta.env.BASE_URL, site);
  const copy = await getCopy("en");
  const facts = factsFrom(copy.home.facts.rows);

  const pages = [];
  const homeUrl = new URL("/", base).href;
  pages.push({ title: copy.home.meta.title, url: homeUrl, description: copy.home.meta.description });
  for (const slug of ["parents", "about", "privacy", "support"]) {
    const entry = await getEntry("pages", `en/${slug}`);
    if (entry) pages.push({ title: entry.data.title, url: new URL(`/${slug}/`, base).href, description: entry.data.description });
  }
  pages.push({ title: "Guides for parents", url: new URL("/guides/", base).href, description: "All guides for parents who are choosing iPad games." });
  const guides = await getCollection("guides", ({ id }) => id.startsWith("en/"));
  for (const g of guides) {
    pages.push({ title: g.data.title, url: new URL(`/guides/${g.id.split("/").pop()}/`, base).href, description: g.data.description });
  }

  const text = buildLlmsText({
    title: "Ponipop",
    summary:
      "Ponipop is a cosy horse stable play world for iPad, made for children 6–10. It has no ads, no chat and no account, needs no reading and plays offline; extra places are optional one-time packs for parents.",
    facts,
    pages,
    contact: "Email: support@12f.dk (12F ApS, Denmark)",
  });

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
