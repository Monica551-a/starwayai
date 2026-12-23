import type { APIRoute } from 'astro';
import { ROUTES, SITE_URL, type PageKey } from '../data/site';

const PAGE_KEYS: PageKey[] = ['home', 'capabilities', 'solutions', 'about', 'contact'];

export const GET: APIRoute = () => {
  const lastmod = '2026-12-22';
  const urls: string[] = [];

  for (const key of PAGE_KEYS) {
    const zh = `${SITE_URL}${ROUTES.zh[key]}`;
    const en = `${SITE_URL}${ROUTES.en[key]}`;
    const priority = key === 'home' ? '1.0' : '0.8';
    for (const loc of [zh, en]) {
      urls.push(
        `  <url>\n` +
          `    <loc>${loc}</loc>\n` +
          `    <lastmod>${lastmod}</lastmod>\n` +
          `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${zh}" />\n` +
          `    <xhtml:link rel="alternate" hreflang="en" href="${en}" />\n` +
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${zh}" />\n` +
          `    <priority>${priority}</priority>\n` +
          `  </url>`
      );
    }
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    `${urls.join('\n')}\n` +
    `</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
