import type { APIRoute } from 'astro';
import { sitePages } from '../site-pages';

export const GET: APIRoute = ({ site }) => {
  const entries = sitePages.map(
    ({ href }) => `  <url><loc>${new URL(href, site).href}</loc></url>`,
  );
  return new Response(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...entries,
      '</urlset>',
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
