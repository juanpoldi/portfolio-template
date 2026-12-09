import type { APIRoute } from 'astro';
import { site as siteConfig, siteUrl } from '@config';
import { baseDir, withBase } from '../lib/url';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL(siteUrl);
  const sitemapUrl = new URL(`${baseDir}sitemap-index.xml`, origin).toString();

  // Las rutas se declaran tal y como se escriben en el contenido, así que aquí
  // hay que anteponerles la subruta: es la que ve el rastreador.
  const disallow = siteConfig.seo.robotsDisallow
    .map((path) => `Disallow: ${withBase(path)}\n`)
    .join('');

  const body = `User-agent: *\nAllow: ${baseDir}\n${disallow}\nSitemap: ${sitemapUrl}\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
