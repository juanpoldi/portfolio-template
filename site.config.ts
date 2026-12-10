/**
 * Configuración central del portfolio.
 *
 * Este es el ÚNICO archivo que necesitas editar tras clonar el repositorio.
 * Todo lo demás (canonical, Open Graph, sitemap, RSS, robots.txt, navegación,
 * textos del hero y datos estructurados) se deriva de aquí.
 *
 * Para rellenarlo de forma guiada, consulta CUSTOMIZE.es.md (en inglés, CUSTOMIZE.md).
 *
 * IMPORTANTE: este archivo lo importa `astro.config.ts`, que se ejecuta antes
 * de que exista el entorno de Astro. No añadas aquí imports de `astro:*`,
 * de componentes `.astro` ni de `import.meta.env`: romperían la carga de la
 * configuración. Solo datos.
 */

import { exampleText } from './src/i18n/examples';

/** Enlace a un perfil social. El icono debe existir en `@iconify-json/ph`. */
export interface SocialLink {
  /** Identificador libre, solo para tu referencia: 'linkedin', 'github'… */
  id: string;
  /** Texto accesible del enlace: 'LinkedIn'. */
  label: string;
  /** URL completa del perfil. */
  href: string;
  /** Icono Phosphor. Los logos llevan sufijo `-logo`: 'ph:linkedin-logo'. */
  icon: string;
  /** Usuario sin URL ('@nombre'). Solo el primero que lo declare alimenta twitter:site/creator. */
  handle?: string;
}

/** Elemento de navegación o llamada a la acción. */
export interface NavItem {
  href: string;
  label: string;
  /** Icono Phosphor: 'ph:user'. */
  icon: string;
  /** Estilo del botón. El primario es el destacado. */
  variant: 'primary' | 'secondary';
}

/** Enlace simple, sin icono (pie de página). */
export interface LinkItem {
  href: string;
  label: string;
}

/** Categoría de proyectos. Alimenta las pestañas de filtro de la home. */
export interface Category {
  /**
   * Identificador: es lo que escribes en el `category` de cada proyecto y lo
   * que aparece en la URL al filtrar (`/#category-1`). Sin espacios ni tildes.
   */
  id: string;
  /** Nombre visible: 'Photography', 'Web Development', 'Illustration'… */
  label: string;
  /** Descripción para el SEO de la página de categoría. */
  description: string;
}

export interface SiteConfig {
  // ─── Dominio e idioma ───────────────────────────────────────────────
  /** Origen del sitio, SIN barra final y SIN subruta: 'https://midominio.com'. */
  url: string;
  /**
   * Subruta en la que se publica el sitio, cuando no cuelga de la raíz del
   * dominio.
   *
   *   '/'                        → https://midominio.com
   *   '/portfolio'               → https://midominio.com/portfolio
   *   '/proyectos/portfolio-template' → https://midominio.com/proyectos/portfolio-template
   *
   * Da igual si la escribes con o sin barras a los lados: se normaliza.
   * La variable de entorno `PUBLIC_BASE_PATH` tiene prioridad sobre este
   * valor, para publicar la misma rama en otra subruta sin tocar el
   * repositorio.
   */
  basePath: string;
  /**
   * Código de idioma del sitio: 'es', 'en', 'pt-BR'…
   *
   * Alimenta `<html lang>` y el `<language>` del RSS, y además elige los
   * textos de la interfaz («Inicio», «Todo», la página de error…) entre los
   * de `src/i18n/`. Ahí están los idiomas disponibles y cómo añadir el tuyo.
   *
   * Un código regional vale: 'es-MX' usa los textos de 'es'.
   */
  lang: string;
  /**
   * Locale de Open Graph: 'en_US', 'es_ES', 'pt_BR'…
   *
   * Opcional: si no lo declaras se deriva de `lang`, que es lo que quieres
   * casi siempre. Declararlo solo hace falta cuando el país no es el que le
   * corresponde por defecto al idioma ('es' → 'es_ES'; para México,
   * 'es_MX').
   */
  locale?: string;

  // ─── Identidad ──────────────────────────────────────────────────────
  name: string;
  /**
   * Nombre del portfolio. Es el título de la home, el sufijo del resto de
   * páginas y el nombre de la marca en `og:site_name`, los datos
   * estructurados, el manifiesto y el RSS. Puede ser distinto de `name`
   * (la persona) cuando el portfolio tiene nombre propio.
   */
  siteName: string;
  /** Profesión. Alimenta el `jobTitle` de los datos estructurados. */
  role: string;
  /** Descriptor corto del portfolio. Queda a mano para tus textos; no alimenta ninguna etiqueta. */
  tagline: string;
  /** Descripción del pie de página y respaldo del SEO. */
  description: string;
  /** Meta description específica de la home. */
  homeDescription: string;
  /** Nombre corto para el acceso directo del móvil. Por defecto, `siteName`. Android corta sobre los 12 caracteres. */
  shortName?: string;

  // ─── Contacto ───────────────────────────────────────────────────────
  email: string;
  phone?: string;
  /** Ciudad y país. Aparece en los datos estructurados. */
  location?: string;

  // ─── Imágenes ───────────────────────────────────────────────────────
  /**
   * Tu foto o logotipo. Aparece en la cabecera, el hero y el pie, alimenta los
   * datos estructurados y —salvo que definas `icon`— también el favicon y los
   * iconos de móvil.
   *
   * Admite dos formatos:
   *   - Un archivo tuyo: 'src/assets/avatar.jpg' (recomendado)
   *   - Una URL remota: 'https://…' (su dominio debe estar en `remoteImageHosts`)
   *
   * Cuadrada y de 512 px o más: de ahí salen todos los tamaños del icono.
   */
  avatar: string;
  /** Marca alternativa para el favicon, si no quieres que sea tu foto. Mismo formato que `avatar`. */
  icon?: string;
  /** Imagen por defecto al compartir en redes. Debe medir 1200×630. */
  ogImage: string;
  /** Color de la barra del navegador en cada tema. */
  themeColor: { light: string; dark: string };
  /**
   * Dominios desde los que se cargan imágenes remotas.
   * Una imagen de un host que no esté aquí ROMPE el build.
   */
  remoteImageHosts: string[];

  // ─── Licencia ───────────────────────────────────────────────────────
  /**
   * Crédito de la plantilla: la isla flotante que aparece abajo a la derecha
   * en todas las páginas.
   *
   * La licencia (gratuita, solo para uso no comercial) obliga a mantenerlo en
   * `true`: es lo que pagas por usar la plantilla sin pagar. Tampoco vale
   * neutralizarlo por CSS o JavaScript. Solo la futura licencia comercial,
   * que todavía no está disponible, permitirá desactivarlo.
   *
   * Si necesitas quitarlo, el botón de la propia isla te explica cómo.
   *
   * Ver LICENSE.md, artículo 3.
   */
  showCredit: boolean;

  // ─── Pie de página ──────────────────────────────────────────────────
  /**
   * Texto libre del pie, debajo de los enlaces legales.
   *
   * Es el hueco que dejó el crédito de la plantilla al pasar a la isla
   * flotante, y está para que pongas lo tuyo: el aviso de copyright, la
   * razón social, un número de registro, una frase de despedida…
   *
   *   footerNote: '© 2026 Your Name. All rights reserved.'
   *
   * Texto plano: no admite HTML ni Markdown, se pinta tal cual. Los saltos
   * de línea sí se respetan, así que puedes escribirlo en varias líneas.
   *
   * Déjalo sin definir y el pie no pinta nada, sin dejar hueco de más.
   *
   * No sustituye al crédito de la plantilla, que lo gobierna `showCredit` y
   * lo exige la licencia: escribirlo aquí a mano no quita la isla.
   */
  footerNote?: string;

  // ─── Navegación ─────────────────────────────────────────────────────
  nav: NavItem[];
  legalLinks: LinkItem[];
  socials: SocialLink[];

  // ─── Home ───────────────────────────────────────────────────────────
  hero: {
    title: string;
    intro: string;
    /** Imagen grande de la portada. Sin ella se pinta un marcador del mismo tamaño. */
    image?: string;
    /** Descripción de la imagen. Obligatoria en cuanto defines `image`. */
    imageAlt?: string;
    ctas: NavItem[];
  };

  // ─── Proyectos ──────────────────────────────────────────────────────
  categories: Category[];

  // ─── SEO ────────────────────────────────────────────────────────────
  seo: {
    /** Los títulos más largos se recortan por palabra. Google corta sobre los 60. */
    titleMaxLength: number;
    /** Las descripciones más largas se recortan por palabra. */
    descriptionMaxLength: number;
    /** Rutas sin frontmatter que deben quedar fuera del sitemap. */
    excludeFromSitemap: string[];
    /** Rutas que robots.txt desaconseja rastrear. */
    robotsDisallow: string[];
  };

  // ─── Opcional ───────────────────────────────────────────────────────
  analytics?: { provider: 'plausible' | 'umami'; scriptUrl: string; domain?: string };
  /** Datos del titular para las páginas legales. */
  legal?: { holder?: string; taxId?: string; hostingProvider?: string };
}

/**
 * Idioma del portfolio: 'en', 'es'… Ver `lang` más arriba.
 *
 * Elige a la vez los textos de la interfaz (`src/i18n/`), la carpeta de
 * contenido que se publica (`src/content/projects/<idioma>/` y
 * `src/content/pages/<idioma>/`) y los textos de ejemplo de este archivo.
 */
const lang = 'en';

/**
 * Textos de ejemplo en el idioma de `lang`: «Your Name», «Category 1»,
 * «Page 1»… Sustituye cada `example.…` por tu propio texto entre comillas.
 */
const example = exampleText(lang);

export const site: SiteConfig = {
  url: 'https://juanpol.dev',
  basePath: '/',
  lang,

  name: example.name,
  siteName: example.name,
  role: example.role,
  tagline: example.tagline,
  description: example.description,
  homeDescription: example.homeDescription,

  email: 'hello@example.com',

  avatar: 'src/assets/avatar-placeholder.png',
  ogImage: '/og/default.png',
  themeColor: { light: '#fafafa', dark: '#0a0a0a' },
  // Vacío: la plantilla no carga ninguna imagen de fuera. Añade aquí el host
  // ('images.unsplash.com', 'res.cloudinary.com'…) solo si usas imágenes remotas.
  remoteImageHosts: [],

  // La licencia gratuita obliga a dejarlo en `true`. Ver LICENSE.md, artículo 3.
  showCredit: true,

  // Tu aviso de copyright, o lo que quieras para cerrar el pie.
  footerNote: undefined,

  nav: [
    { href: '/about', label: example.pages[0], icon: 'ph:user', variant: 'secondary' },
    { href: '/services', label: example.pages[1], icon: 'ph:briefcase', variant: 'secondary' },
  ],

  legalLinks: [
    { href: '/legal/legal-notice', label: example.links[0] },
    { href: '/legal/privacy', label: example.links[1] },
    { href: '/legal/cookies', label: example.links[2] },
    { href: '/legal/terms', label: example.links[3] },
  ],

  /**
   * Añade aquí tus perfiles. Se muestran en el pie de página junto al correo
   * y alimentan el `sameAs` de los datos estructurados.
   *
   * Los logos de Phosphor llevan sufijo `-logo`; un icono inexistente rompe
   * el build. Válidos: ph:linkedin-logo, ph:github-logo, ph:x-logo,
   * ph:dribbble-logo, ph:behance-logo, ph:instagram-logo, ph:medium-logo,
   * ph:mastodon-logo, ph:figma-logo, ph:read-cv-logo, ph:youtube-logo.
   *
   * Ejemplo:
   *   { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/tu-perfil',
   *     icon: 'ph:linkedin-logo', handle: '@tu-usuario' },
   */
  socials: [],

  hero: {
    title: example.heroTitle,
    intro: example.heroIntro,
    // Pon aquí tu imagen ('src/assets/mi-foto.jpg') y descríbela en `imageAlt`.
    // Mientras no la definas, la portada muestra un marcador del mismo tamaño.
    image: undefined,
    imageAlt: undefined,
    ctas: [
      { href: '/about', label: example.pages[0], icon: 'ph:user', variant: 'secondary' },
      { href: '/services', label: example.pages[1], icon: 'ph:briefcase', variant: 'secondary' },
    ],
  },

  categories: [
    { id: 'category-1', ...example.categories[0] },
    { id: 'category-2', ...example.categories[1] },
    { id: 'category-3', ...example.categories[2] },
  ],

  seo: {
    titleMaxLength: 60,
    descriptionMaxLength: 160,
    excludeFromSitemap: ['/404'],
    robotsDisallow: [],
  },
};

/** Dominio normalizado, sin barras finales. Úsalo en vez de `site.url`. */
export const siteUrl = site.url.replace(/\/+$/, '');

/**
 * Deja una subruta en la forma que espera Astro: con barra inicial y sin
 * barra final, o `'/'` a secas cuando el sitio cuelga de la raíz.
 *
 * Acepta lo que escriba quien instala la plantilla ('portfolio',
 * '/portfolio/', '') y devuelve siempre '/portfolio' o '/'.
 */
export function normalizeBasePath(value: string | undefined): string {
  const trimmed = (value ?? '/').trim().replace(/^\/+|\/+$/g, '');
  return trimmed === '' ? '/' : `/${trimmed}`;
}

/**
 * País que se le supone a cada idioma cuando `lang` no lo dice.
 *
 * Open Graph pide siempre idioma y país ('en_US'), pero `lang` admite el
 * idioma a secas ('en'), que es lo normal escribir. Esta tabla rellena el
 * hueco para los idiomas más habituales; para cualquier otro se repite el
 * código del idioma en mayúsculas ('cs' → 'cs_CZ' no se puede adivinar, así
 * que sale 'cs_CS'). Si el tuyo no está o no es el país que quieres,
 * declara `locale` a mano.
 */
const COUNTRY_BY_LANGUAGE: Record<string, string> = {
  ar: 'SA', ca: 'ES', cs: 'CZ', da: 'DK', de: 'DE', el: 'GR', en: 'US',
  es: 'ES', eu: 'ES', fi: 'FI', fr: 'FR', gl: 'ES', he: 'IL', hi: 'IN',
  hu: 'HU', id: 'ID', it: 'IT', ja: 'JP', ko: 'KR', nb: 'NO', nl: 'NL',
  pl: 'PL', pt: 'BR', ro: 'RO', ru: 'RU', sv: 'SE', th: 'TH', tr: 'TR',
  uk: 'UA', vi: 'VN', zh: 'CN',
};

/**
 * Locale de Open Graph ya resuelto. Úsalo en vez de `site.locale`.
 *
 * Antes `lang` y `locale` eran independientes, así que cambiar el idioma y
 * olvidarse del locale dejaba el sitio anunciando en `og:locale` un idioma
 * que no era el suyo. Un fallo que solo se ve mirando el HTML compilado.
 */
export const siteLocale =
  site.locale ??
  (() => {
    const [language, region] = site.lang.trim().split(/[-_]/);
    const code = (language ?? 'en').toLowerCase();
    const country = region?.toUpperCase() ?? COUNTRY_BY_LANGUAGE[code] ?? code.toUpperCase();
    return `${code}_${country}`;
  })();

/** Enlace `mailto:` listo para usar. */
export const mailto = `mailto:${site.email}`;

/** Devuelve la etiqueta visible de una categoría, o su id si no existe. */
export function categoryLabel(id: string): string {
  return site.categories.find((c) => c.id === id)?.label ?? id;
}
