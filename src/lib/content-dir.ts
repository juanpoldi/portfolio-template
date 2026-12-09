/**
 * Carpeta de contenido del idioma del sitio.
 *
 * Los proyectos y las páginas viven en una subcarpeta por idioma:
 *
 *   src/content/projects/en/   src/content/projects/es/
 *   src/content/pages/en/      src/content/pages/es/
 *
 * Solo se publica la del idioma de `lang` (en `site.config.ts`). Así la
 * plantilla trae el contenido de ejemplo en varios idiomas y cada portfolio
 * sale entero en el suyo, sin mezclar.
 *
 * Lo usan `src/content.config.ts` y `astro.config.ts`. Solo depende de Node:
 * no importes aquí nada de `astro:*`.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export type ContentCollection = 'projects' | 'pages';

const CONTENT_ROOT = 'src/content';

/** 'es-MX' → 'es'. Un `lang` regional usa la carpeta de su idioma. */
function rootOf(lang: string): string {
  return lang.trim().toLowerCase().split(/[-_]/)[0] ?? '';
}

/**
 * Ruta, relativa a la raíz del proyecto, de la carpeta de una colección en el
 * idioma dado: 'src/content/projects/es'.
 *
 * Prueba primero el código exacto ('pt-br') y luego su raíz ('pt'). Si no
 * existe ninguna, corta la compilación con instrucciones: publicar el sitio
 * con el contenido de otro idioma sería peor que no publicarlo.
 */
export function contentDir(collection: ContentCollection, lang: string): string {
  const exact = lang.trim().toLowerCase();
  const candidates = [...new Set([exact, rootOf(lang)])];

  for (const code of candidates) {
    const dir = join(CONTENT_ROOT, collection, code);
    if (existsSync(dir)) return dir.replaceAll('\\', '/');
  }

  const code = rootOf(lang);
  throw new Error(
    `No hay contenido para el idioma "${lang}" en ${CONTENT_ROOT}/${collection}/.\n\n` +
      `Crea la carpeta ${CONTENT_ROOT}/${collection}/${code}/ y escribe ahí tu contenido. ` +
      `Para empezar con el de ejemplo, copia la carpeta en/ y renómbrala a ${code}/.`
  );
}
