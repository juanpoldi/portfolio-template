/**
 * Añade al principio de una ruta interna la subruta del despliegue
 * (`basePath` en `site.config.ts`).
 *
 * Útil para instalar el sitio en una carpeta: si la subruta es `/portfolio`,
 * `withBase('/projects/telemedicine')` devuelve `/portfolio/projects/telemedicine`.
 *
 * No altera enlaces absolutos (http://), anclas (#), query (?), mailto ni tel.
 */
const BASE_URL = import.meta.env.BASE_URL ?? '/';
const base = BASE_URL.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL;

/**
 * Carpeta raíz del sitio, con barra final: `/` o `/portfolio/`.
 *
 * Es la forma que piden el `scope` y el `start_url` del manifiesto, donde una
 * ruta sin barra final dejaría fuera del ámbito al resto del sitio.
 */
export const baseDir = base === '' ? '/' : `${base}/`;

export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#|\?)/.test(path)) return path;
  if (path.startsWith(base + '/')) return path;
  const href = base + path;
  // El sitio se sirve con `trailingSlash: 'never'`, así que la raíz del base
  // no puede acabar en barra: `withBase('/')` daría `/portfolio/`,
  // una URL que el servidor de desarrollo no reconoce. Sin `base`, la raíz
  // sigue siendo `/`.
  return href.length > 1 && href.endsWith('/') ? href.slice(0, -1) : href;
}
