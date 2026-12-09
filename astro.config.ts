import { readdirSync, readFileSync } from 'node:fs';
import { join, posix, sep } from 'node:path';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import { site as siteConfig, normalizeBasePath } from './site.config';
import { resolveSlugs } from './src/lib/slug';
import { contentDir } from './src/lib/content-dir';

/** Devuelve el bloque de frontmatter de un archivo Markdown. */
function frontmatterOf(path: string): string {
  return readFileSync(path, 'utf8').split(/^---\s*$/m)[1] ?? '';
}

/**
 * Indica si un frontmatter pide que su página quede fuera del índice.
 *
 * Se usa una expresión regular en lugar de un analizador YAML porque solo
 * interesan unas pocas claves, y así no se añade ninguna dependencia.
 */
function isHidden(frontmatter: string): boolean {
  return (
    /^\s*noindex:\s*true\s*$/m.test(frontmatter) ||
    /^\s*sitemap:\s*false\s*$/m.test(frontmatter) ||
    /^\s*draft:\s*true\s*$/m.test(frontmatter)
  );
}

/** Lista los `.md` de un directorio y sus subcarpetas, con separadores POSIX. */
function markdownFilesIn(dir: string): string[] {
  try {
    return readdirSync(dir, { recursive: true })
      .map(String)
      .filter((file) => file.endsWith('.md'))
      .map((file) => file.split(sep).join(posix.sep));
  } catch {
    return []; // La colección puede estar vacía en un clon recién creado.
  }
}

/**
 * Rutas que deben quedar fuera del sitemap.
 *
 * `@astrojs/sitemap` filtra por URL y no puede leer `astro:content`, así que el
 * frontmatter se inspecciona directamente. Sin esto, marcar `noindex: true` en
 * un contenido lo dejaría con la etiqueta robots correcta pero seguiría
 * apareciendo en el sitemap, que es justo la contradicción que evitamos.
 *
 * Los proyectos se resuelven con el mismo `resolveSlugs` que usan las páginas,
 * porque su URL puede no coincidir con el nombre del archivo: admite un campo
 * `slug` en el frontmatter y desambigua las colisiones con un sufijo.
 */
function collectNoindexRoutes(): Set<string> {
  const routes = new Set(siteConfig.seo.excludeFromSitemap);

  // ── Proyectos ────────────────────────────────────────────────────────
  const projectsDir = contentDir('projects', siteConfig.lang);
  const projects = markdownFilesIn(projectsDir).map((file) => {
    const frontmatter = frontmatterOf(join(projectsDir, file));
    return {
      id: file.replace(/\.md$/, ''),
      slug: /^\s*slug:\s*["']?([^"'\s]+)["']?\s*$/m.exec(frontmatter)?.[1],
      hidden: isHidden(frontmatter),
    };
  });

  const slugs = resolveSlugs(projects);
  for (const project of projects) {
    if (project.hidden) routes.add(`/projects/${slugs.get(project.id)}`);
  }

  // ── Páginas ──────────────────────────────────────────────────────────
  // Se sirven desde rutas propias, no derivables del nombre del archivo: se
  // declaran aquí junto a su wrapper .astro.
  const pageRoutes: Record<string, string> = {
    about: '/about',
    services: '/services',
    'legal-notice': '/legal/legal-notice',
    privacy: '/legal/privacy',
    cookies: '/legal/cookies',
    terms: '/legal/terms',
  };

  const pagesDir = contentDir('pages', siteConfig.lang);
  for (const file of markdownFilesIn(pagesDir)) {
    if (!isHidden(frontmatterOf(join(pagesDir, file)))) continue;
    const slug = file.replace(/\.md$/, '');
    routes.add(pageRoutes[slug] ?? `/${slug}`);
  }

  return routes;
}

/**
 * Subruta del despliegue: '/' para la raíz del dominio, '/portfolio' para
 * una carpeta. Se declara en site.config.ts, y PUBLIC_BASE_PATH la sobrescribe.
 *
 * De aquí sale todo: los enlaces internos, los assets, el sitemap y el
 * robots.txt. No hay que tocar nada más para mudar el sitio de sitio.
 */
const base = normalizeBasePath(process.env.PUBLIC_BASE_PATH ?? siteConfig.basePath);

/** Prefijo que hay que recortar de una ruta. En la raíz no hay ninguno. */
const basePrefix = base === '/' ? '' : base;

const noindexRoutes = collectNoindexRoutes();

/**
 * Ruta de una URL del sitemap, ya sin el `base`.
 *
 * `collectNoindexRoutes` declara las rutas tal y como se escriben en el
 * contenido (`/404`), pero el sitemap las emite con la subruta delante. Sin
 * quitarla, la comparación nunca casa y las páginas excluidas acaban
 * anunciadas igualmente.
 */
function routeOf(url: string): string {
  const { pathname } = new URL(url);
  const path = pathname.startsWith(basePrefix) ? pathname.slice(basePrefix.length) : pathname;
  return path.replace(/\/$/, '') || '/';
}

// https://astro.build/config
export default defineConfig({
  output: 'static',
  // El dominio se define en site.config.ts. La variable de entorno permite
  // sobrescribirlo en despliegues de previsualización sin tocar el repositorio.
  site: process.env.PUBLIC_SITE_URL ?? siteConfig.url,
  // Subruta de instalación: se resuelve arriba desde site.config.ts.
  base,
  trailingSlash: 'never',
  // Genera archivos .html planos en lugar de carpetas con index.html.
  // Esto evita que el servidor tenga que adivinar index.html en subrutas.
  build: {
    format: 'file',
  },
  // Descarga el HTML del destino al pasar el ratón por encima de un enlace, así
  // la navegación entre páginas es inmediata en lugar de esperar al servidor.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  integrations: [
    sitemap({
      filter: (page) => !noindexRoutes.has(routeOf(page)),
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
