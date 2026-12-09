import { site } from '@config';
import type { UiStrings } from './types';
import { es } from './es';
import { en } from './en';

export type { UiStrings } from './types';

/**
 * Idiomas disponibles.
 *
 * Para añadir el tuyo: copia `es.ts`, traduce los valores y añade aquí una
 * línea con su código (el mismo que pones en `lang` dentro de
 * `site.config.ts`).
 */
export const translations: Record<string, UiStrings> = {
  en,
  es,
};

/**
 * Código de idioma reducido a su raíz: 'es-MX' → 'es'.
 *
 * Así un `lang` regional —que es lo correcto en `<html lang>` y en el RSS—
 * no obliga a registrar un archivo de textos por cada país.
 */
function rootOf(lang: string): string {
  return lang.trim().toLowerCase().split(/[-_]/)[0] ?? '';
}

function resolve(lang: string): UiStrings {
  const exact = translations[lang.trim().toLowerCase()];
  if (exact) return exact;

  const root = translations[rootOf(lang)];
  if (root) return root;

  // Se corta la compilación a propósito. La alternativa —seguir con los textos
  // en español— publicaría un sitio a medio traducir sin avisar a nadie.
  throw new Error(
    `No hay textos de interfaz para el idioma "${lang}".\n\n` +
      `Idiomas disponibles: ${Object.keys(translations).join(', ')}.\n\n` +
      'Para añadir el tuyo: copia src/i18n/en.ts, traduce los valores y ' +
      'regístralo en src/i18n/index.ts. Si prefieres no traducir nada, pon ' +
      'uno de los idiomas disponibles en `lang`, dentro de site.config.ts.'
  );
}

/**
 * Textos de la interfaz en el idioma de `site.lang`.
 *
 * Se resuelve una sola vez al compilar, así que usarlo en un componente no
 * cuesta nada: `import { t } from '../i18n'` y `t.home.link`.
 */
export const t: UiStrings = resolve(site.lang);
