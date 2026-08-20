import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import { site as siteConfig } from './site.config';

/**
 * Rutas que deben quedar fuera del sitemap.
 *
 * `@astrojs/sitemap` filtra por URL y no puede leer `astro:content`, así que
 * el frontmatter se inspecciona directamente. Sin esto, marcar `noindex: true`
 * en un contenido lo dejaría con la etiqueta robots correcta pero seguiría
 * apareciendo en el sitemap, que es justo la contradicción que evitamos.
 *
 * Se usa una expresión regular en lugar de un analizador YAML porque solo
 * interesan dos claves booleanas, y así no se añade ninguna dependencia.
 */
function collectNoindexRoutes(): Set<string> {
  const routes = new Set(siteConfig.seo.excludeFromSitemap);

  const collections = [
    { dir: 'src/content/projects', prefix: '/proyectos' },
    { dir: 'src/content/pages', prefix: '' },
  ];

  // Las páginas de contenido se sirven desde rutas propias, no derivables
  // del nombre del archivo: se declaran aquí junto a su wrapper .astro.
  const pageRoutes: Record<string, string> = {
    'acerca-de': '/acerca-de',
    servicios: '/servicios',
    'aviso-legal': '/legal/aviso-legal',
    privacidad: '/legal/privacidad',
    cookies: '/legal/cookies',
    terminos: '/legal/terminos',
  };

  for (const { dir, prefix } of collections) {
    let files: string[];
    try {
      files = readdirSync(dir).filter((f) => f.endsWith('.md'));
    } catch {
      continue; // La colección puede estar vacía en un clon recién creado.
    }

    for (const file of files) {
      const frontmatter = readFileSync(join(dir, file), 'utf8').split(/^---\s*$/m)[1] ?? '';
      const hidden =
        /^\s*noindex:\s*true\s*$/m.test(frontmatter) ||
        /^\s*sitemap:\s*false\s*$/m.test(frontmatter) ||
        /^\s*draft:\s*true\s*$/m.test(frontmatter);

      if (!hidden) continue;

      const slug = file.replace(/\.md$/, '');
      routes.add(prefix ? `${prefix}/${slug}` : (pageRoutes[slug] ?? `/${slug}`));
    }
  }

  return routes;
}

const noindexRoutes = collectNoindexRoutes();

// https://astro.build/config
export default defineConfig({
  output: 'static',
  // El dominio se define en site.config.ts. La variable de entorno permite
  // sobrescribirlo en despliegues de previsualización sin tocar el repositorio.
  site: process.env.PUBLIC_SITE_URL ?? siteConfig.url,
  trailingSlash: 'never',
  integrations: [
    sitemap({
      filter: (page) => !noindexRoutes.has(new URL(page).pathname),
    }),
    icon(),
  ],
  image: {
    remotePatterns: siteConfig.remoteImageHosts.map((hostname) => ({
      protocol: 'https' as const,
      hostname,
    })),
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
