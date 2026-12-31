import { SITE } from "./seo";

/** The facts of llms.txt: the "at a glance" table of the home page (copy home.facts), as "label: value". */
export function factsFrom(rows: { label: string; value: string }[]): string[] {
  return rows.map((r) => `${r.label}: ${r.value}`);
}

/** One page for the "Pages" list: title, absolute URL and description. */
export interface LlmsPage {
  title: string;
  /** Site path or absolute URL; both end up absolute under SITE. */
  url: string;
  description: string;
}

function absolute(u: string): string {
  return u.startsWith("http") ? u : new URL(u, SITE).href;
}

/**
 * llms.txt, the Markdown file language models read (https://llmstxt.org): a heading, a two-sentence
 * summary, the facts, every page and a contact line. Built from the content collections.
 */
export function buildLlmsText(opts: {
  title: string;
  summary: string;
  facts: string[];
  pages: LlmsPage[];
  contact: string;
}): string {
  const { title, summary, facts, pages, contact } = opts;
  const lines: string[] = [`# ${title}`, "", `> ${summary}`, "", "## Facts", ""];
  for (const f of facts) lines.push(`- ${f}`);
  lines.push("", "## Pages", "");
  for (const p of pages) lines.push(`- [${p.title}](${absolute(p.url)}): ${p.description}`);
  lines.push("", "## Contact", "", contact, "");
  return lines.join("\n");
}
