/**
 * Resolución de slugs de contenido.
 *
 * IMPORTANTE: este archivo lo importa `astro.config.ts`, que se ejecuta antes
 * de que exista el entorno de Astro. No añadas aquí imports de `astro:*` ni de
 * componentes `.astro`: romperían la carga de la configuración. Solo funciones
 * puras.
 */

/** Normaliza un texto a slug: minúsculas, sin acentos y separado por guiones. */
export function slugify(value: string): string {
  return value
    .normalize('NFD')
    // Marcas diacríticas: al descomponer, la `ñ` pasa a `n` + tilde, así que
    // se pierde la tilde en lugar del carácter entero.
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Avisos ya emitidos. `resolveSlugs` se llama una vez por página generada, y sin
 * esto la misma colisión llenaría la salida del build.
 */
const warned = new Set<string>();

function warnOnce(message: string): void {
  if (warned.has(message)) return;
  warned.add(message);
  console.warn(message);
}

/** Entrada mínima para resolver un slug: su identificador y el slug declarado. */
export interface SluggableItem {
  /** Ruta relativa sin extensión, tal y como la genera el loader `glob`. */
  id: string;
  /** Slug explícito del frontmatter. Si falta, se usa el nombre del archivo. */
  slug?: string;
}

/**
 * Asigna un slug único a cada entrada y devuelve un mapa `id → slug`.
 *
 * El slug base sale del frontmatter o del último segmento del `id`, así que dos
 * archivos en subcarpetas distintas —o dos frontmatter con el mismo `slug`—
 * pueden chocar. Cuando eso pasa, el primero conserva el slug base y los
 * siguientes reciben el sufijo `-2`, `-3`… en lugar de generar dos veces la
 * misma URL.
 *
 * El reparto es determinista y no depende del orden de lectura del disco: se
 * ordena primero por profundidad y después por `id`. Así, archivar un caso en
 * una subcarpeta nunca le quita la URL a uno que ya está en la raíz, que es el
 * escenario en el que la desambiguación rompería un enlace publicado.
 *
 * Aun así el sufijo es una red de seguridad, no una estrategia de nombres: si
 * renombras el archivo que se quedó con el slug base, el sufijo salta a otro y
 * su URL cambia. Por eso cada colisión avisa por consola.
 */
export function resolveSlugs(items: SluggableItem[]): Map<string, string> {
  const resolved = new Map<string, string>();
  const taken = new Map<string, string>();

  const depth = (id: string) => id.split('/').length;
  const ordered = [...items].sort(
    (a, b) => depth(a.id) - depth(b.id) || a.id.localeCompare(b.id)
  );

  for (const item of ordered) {
    const base = slugify(item.slug ?? item.id.split('/').pop() ?? item.id);

    if (!base) {
      throw new Error(
        `El contenido "${item.id}" no produce ningún slug válido. ` +
          `Renómbralo o declara un campo "slug" en su frontmatter.`
      );
    }

    let slug = base;
    let suffix = 1;
    while (taken.has(slug)) {
      suffix += 1;
      slug = `${base}-${suffix}`;
    }

    if (slug !== base) {
      const incumbent = taken.get(base);
      warnOnce(`
⚠  Colisión de slug: "${item.id}" y "${incumbent}" quieren la misma URL.
   Se publica en /proyectos/${slug} para no duplicarla, pero esa URL es frágil:
   depende de que "${incumbent}" siga existiendo con ese nombre.

   Para fijarla, añade al frontmatter de "${item.id}.md":

       slug: un-nombre-propio
`);
    }

    taken.set(slug, item.id);
    resolved.set(item.id, slug);
  }

  return resolved;
}
