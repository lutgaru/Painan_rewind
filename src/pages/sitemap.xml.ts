import type { APIRoute } from "astro";
import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import { getGalleryMeta } from "../data/gallery";
import { CONTENT_LAST_MODIFIED } from "../lib/seo";

const galleryModules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/gallery/*.{jpg,jpeg,png,webp}",
  { eager: true }
);

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Sitemap estático con la página principal y sus imágenes SAT.
 * El sitio se publica en un subdirectorio de GitHub Pages
 * (`/Painan_rewind/`), así que las URLs se construyen con `BASE_URL`.
 */
export const GET: APIRoute = async ({ site }) => {
  const base = import.meta.env.BASE_URL;
  const origin = site ?? new URL("https://lutgaru.github.io");
  const home = new URL(base, origin).href;

  const files = Object.entries(galleryModules).sort(([a], [b]) => a.localeCompare(b));
  const images = await Promise.all(
    files.map(async ([path, mod]) => {
      const file = path.split("/").pop() ?? path;
      const meta = getGalleryMeta(file);
      const image = await getImage({
        src: mod.default,
        width: 2400,
        format: "webp",
        quality: 84,
      });
      return {
        loc: new URL(image.src, origin).href,
        title: meta.title,
        caption: meta.description,
      };
    })
  );

  const imageEntries = images
    .map(
      (image) => `    <image:image>
      <image:loc>${image.loc}</image:loc>
      <image:title>${escapeXml(image.title)}</image:title>
      <image:caption>${escapeXml(image.caption)}</image:caption>
    </image:image>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${home}</loc>
    <lastmod>${CONTENT_LAST_MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
${imageEntries}
  </url>
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
