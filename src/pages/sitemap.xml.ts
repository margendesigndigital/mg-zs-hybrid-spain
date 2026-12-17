import { getCollection } from "astro:content";
import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ site }) => {
  if (!site) {
    throw new Error("Set Astro's site URL to generate the sitemap.");
  }

  const articles = await getCollection("articulos", ({ data }) => data.status === "publicado");
  const urls = [
    new URL("/mg-zs-hybrid-spain/", site).href,
    new URL("/mg-zs-hybrid-spain/guias/", site).href,
    new URL("/mg-zs-hybrid-spain/revisiones/", site).href,
    ...articles.map((article) =>
      new URL(`/mg-zs-hybrid-spain/articulos/${article.id}/`, site).href,
    ),
  ];

  const entries = urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
