import type { APIRoute } from "astro";

/** The web app manifest (site.webmanifest): name, colours and the icons. Paths carry the site's base. */
export const GET: APIRoute = () => {
  const base = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
  return new Response(
    JSON.stringify({
      name: "Ponipop",
      short_name: "Ponipop",
      description: "A cosy horse stable play world for iPad, for children 6–10.",
      start_url: base,
      display: "browser",
      background_color: "#fff4e0",
      theme_color: "#9ed8f0",
      icons: [
        { src: `${base}apple-touch-icon.png`, sizes: "180x180", type: "image/png" },
        { src: `${base}favicon-32.png`, sizes: "32x32", type: "image/png" },
        { src: `${base}favicon.ico`, sizes: "48x48", type: "image/x-icon" },
      ],
    }),
    { headers: { "Content-Type": "application/manifest+json" } },
  );
};
