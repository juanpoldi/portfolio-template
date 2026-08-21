/**
 * Añade el `base` configurado en `astro.config.ts` a una ruta interna.
 *
 * Útil para despliegues en subdirectorios: si `base` es `/proyectos/portfolio-ux`,
 * `withBase('/proyectos/telemedicina-pediatria')` devuelve
 * `/proyectos/portfolio-ux/proyectos/telemedicina-pediatria`.
 *
 * No altera enlaces absolutos (http://), anclas (#), query (?), mailto ni tel.
 */
const BASE_URL = import.meta.env.BASE_URL ?? '/';
const base = BASE_URL.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL;

export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#|\?)/.test(path)) return path;
  if (path.startsWith(base + '/')) return path;
  const href = base + path;
  // El sitio se sirve con `trailingSlash: 'never'`, así que la raíz del base
  // no puede acabar en barra: `withBase('/')` daría `/proyectos/portfolio-ux/`,
  // una URL que el servidor de desarrollo no reconoce. Sin `base`, la raíz
  // sigue siendo `/`.
  return href.length > 1 && href.endsWith('/') ? href.slice(0, -1) : href;
}
