/**
 * Textos de ejemplo de `site.config.ts`, en cada idioma.
 *
 * Son marcadores genéricos —«Your Name», «Category 1», «Page 1»— para que se
 * vea dónde va cada cosa. `site.config.ts` los toma del idioma de `lang`, así
 * que la plantilla recién clonada sale entera en el idioma elegido.
 *
 * No hace falta tocar este archivo: al personalizar el portfolio, escribe tus
 * textos directamente en `site.config.ts`, en lugar de `example.…`.
 *
 * Solo datos: lo importa `site.config.ts`, que se carga antes que Astro.
 */

export interface ExampleText {
  name: string;
  role: string;
  tagline: string;
  description: string;
  homeDescription: string;
  heroTitle: string;
  heroIntro: string;
  /** Nombre de las dos páginas de contenido libre (`/about` y `/services`). */
  pages: [string, string];
  /** Los cuatro enlaces del pie de página. */
  links: [string, string, string, string];
  categories: [ExampleCategory, ExampleCategory, ExampleCategory];
}

interface ExampleCategory {
  label: string;
  description: string;
}

const en: ExampleText = {
  name: 'Your Name',
  role: 'Your role',
  tagline: 'Portfolio',
  description:
    'A short description of you and your work. It appears in the footer and in search results.',
  homeDescription:
    'The description search engines show for your home page. One or two sentences about what you do.',
  heroTitle: 'Your headline goes here',
  heroIntro:
    'A short introduction: who you are, what you do and who you do it for. Change it, together with everything else on this page, in site.config.ts.',
  pages: ['Page 1', 'Page 2'],
  links: ['Link 1', 'Link 2', 'Link 3', 'Link 4'],
  categories: [
    { label: 'Category 1', description: 'What the projects in category 1 have in common.' },
    { label: 'Category 2', description: 'What the projects in category 2 have in common.' },
    { label: 'Category 3', description: 'What the projects in category 3 have in common.' },
  ],
};

const es: ExampleText = {
  name: 'Tu nombre',
  role: 'Tu profesión',
  tagline: 'Portfolio',
  description:
    'Una descripción breve de ti y de tu trabajo. Aparece en el pie de página y en los buscadores.',
  homeDescription:
    'La descripción que muestran los buscadores para tu portada. Una o dos frases sobre lo que haces.',
  heroTitle: 'Aquí va tu titular',
  heroIntro:
    'Una presentación breve: quién eres, qué haces y para quién. Cámbiala, junto con todo lo demás de esta página, en site.config.ts.',
  pages: ['Página 1', 'Página 2'],
  links: ['Enlace 1', 'Enlace 2', 'Enlace 3', 'Enlace 4'],
  categories: [
    { label: 'Categoría 1', description: 'Lo que tienen en común los proyectos de la categoría 1.' },
    { label: 'Categoría 2', description: 'Lo que tienen en común los proyectos de la categoría 2.' },
    { label: 'Categoría 3', description: 'Lo que tienen en común los proyectos de la categoría 3.' },
  ],
};

const examples: Record<string, ExampleText> = { en, es };

/**
 * Textos de ejemplo del idioma dado. Un idioma sin ejemplos usa los de inglés:
 * son marcadores que vas a sustituir, así que no merece la pena cortar el
 * build por ellos.
 */
export function exampleText(lang: string): ExampleText {
  const code = lang.trim().toLowerCase();
  return examples[code] ?? examples[code.split(/[-_]/)[0] ?? ''] ?? en;
}
