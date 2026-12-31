import type { APIRoute } from "astro";

// Only meaningful once the site is on its own domain (robots.txt must sit at the host root).
export const GET: APIRoute = ({ site }) =>
  new Response(
    `# Open to all crawlers. llms.txt is the Markdown summary for language models: ${new URL(`${import.meta.env.BASE_URL.replace(/\/?$/, "/")}llms.txt`, site).href}\nUser-agent: *\nAllow: /\n\nSitemap: ${new URL(`${import.meta.env.BASE_URL.replace(/\/?$/, "/")}sitemap-index.xml`, site).href}\n`,
  );
