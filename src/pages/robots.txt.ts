import type { APIRoute } from "astro";

// Only meaningful once the site is on its own domain (robots.txt must sit at the host root).
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(`${import.meta.env.BASE_URL.replace(/\/?$/, "/")}sitemap-index.xml`, site).href}\n`);
