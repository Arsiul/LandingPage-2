import type { APIRoute } from 'astro';

/**
 * Sitemap generado en build sin dependencias externas: con una sola ruta
 * indexable, añadir @astrojs/sitemap no compensa el peso extra.
 */
const ROUTES = [{ path: '/', changefreq: 'monthly', priority: '1.0' }];

export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL('https://constructorarea.example')).origin;

  const urls = ROUTES.map(
    ({ path, changefreq, priority }) => `  <url>
    <loc>${origin}${path}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
