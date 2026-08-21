import type { APIRoute } from 'astro';
import { site as siteConfig, siteUrl } from '@config';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL(siteUrl);
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
  const sitemapUrl = new URL(`${basePath}/sitemap-index.xml`, base).toString();

  const disallow = siteConfig.seo.robotsDisallow
    .map((path) => `Disallow: ${path}\n`)
    .join('');

  const body = `User-agent: *\nAllow: /\n${disallow}\nSitemap: ${sitemapUrl}\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
