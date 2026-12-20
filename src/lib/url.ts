/** Joins the site's base path and a site path: joinBase("/ponipop.com/", "/parents/") → "/ponipop.com/parents/". */
export function joinBase(base: string, path: string): string {
  const b = base.endsWith("/") ? base : `${base}/`;
  return b + path.replace(/^\/+/, "");
}

/** A site path with the configured base in front. Every internal link and asset path goes through this. */
export function url(path = "/"): string {
  return joinBase(import.meta.env.BASE_URL, path);
}

/** Puts the base in front of root links in rendered Markdown (href="/privacy/"), so text pages link like url() does. */
export function linksWithBase(html: string, base: string): string {
  const b = joinBase(base, "/");
  return html.replace(/href="(\/(?!\/)[^"]*)"/g, (all, path: string) => (path.startsWith(b) ? all : `href="${joinBase(b, path)}"`));
}
