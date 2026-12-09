import type { APIRoute } from 'astro';
import { site } from '@config';
import { icons } from '../lib/brand';
import { baseDir } from '../lib/url';

/**
 * Manifiesto del sitio. Es lo que lee Android al añadir el portfolio a la
 * pantalla de inicio: sin él usaría una captura de la página como icono.
 *
 * `display: 'browser'` a propósito: esto es un sitio web, no una aplicación,
 * y esconder la barra de direcciones a quien lo abre desde un acceso directo
 * le quitaría el enlace que ha venido a buscar.
 *
 * Los iconos van como `purpose: 'any'`. Declararlos `maskable` obligaría a
 * dejar un margen del 20 % alrededor del motivo, y una foto recortada al
 * borde no lo tiene: Android le cortaría la cara.
 */
export const GET: APIRoute = () => {
  const manifest = {
    name: site.siteName,
    short_name: site.shortName ?? site.siteName,
    description: site.description,
    lang: site.lang,
    id: baseDir,
    start_url: baseDir,
    scope: baseDir,
    display: 'browser',
    background_color: site.themeColor.light,
    theme_color: site.themeColor.light,
    icons: [
      { src: icons.png192, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: icons.png512, sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
};
