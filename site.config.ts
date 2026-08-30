/**
 * Configuración central del portfolio.
 *
 * Este es el ÚNICO archivo que necesitas editar tras clonar el repositorio.
 * Todo lo demás (canonical, Open Graph, sitemap, RSS, robots.txt, navegación,
 * textos del hero y datos estructurados) se deriva de aquí.
 *
 * Para rellenarlo de forma guiada, consulta PERSONALIZAR.md.
 *
 * IMPORTANTE: este archivo lo importa `astro.config.ts`, que se ejecuta antes
 * de que exista el entorno de Astro. No añadas aquí imports de `astro:*`,
 * de componentes `.astro` ni de `import.meta.env`: romperían la carga de la
 * configuración. Solo datos.
 */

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
  /** Debe coincidir con el enum `category` de `src/content.config.ts`. */
  id: 'producto' | 'investigacion' | 'sistemas';
  /** Nombre visible: 'Diseño de Producto'. */
  label: string;
  /** Descripción para el SEO de la página de categoría. */
  description: string;
}

export interface SiteConfig {
  // ─── Dominio e idioma ───────────────────────────────────────────────
  /** Origen del sitio, SIN barra final y SIN subruta: 'https://midominio.com'. */
  url: string;
  /** Código de idioma: alimenta <html lang> y el <language> del RSS. */
  lang: string;
  /** Locale de Open Graph: 'es_ES'. */
  locale: string;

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
   * Crédito del pie de página.
   *
   * La licencia gratuita obliga a mantenerlo en `true`: es lo que pagas por
   * usar la plantilla sin pagar. Desactivarlo requiere una licencia Pro.
   *
   * Ver LICENSE.md, artículo 3.
   */
  showCredit: boolean;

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

export const site: SiteConfig = {
  url: 'https://juanpol.dev',
  lang: 'es',
  locale: 'es_ES',

  name: 'Elena Fomo',
  siteName: 'Elena Fomo',
  role: 'Diseñadora UX',
  tagline: 'Portfolio UX',
  description:
    'Diseñadora UX enfocada en crear productos digitales claros, accesibles y con propósito.',
  homeDescription:
    'Diseñadora UX especializada en productos digitales, investigación cualitativa y sistemas de diseño.',

  email: 'hola@elenafomo.com',

  avatar: 'src/assets/avatar-placeholder.png',
  ogImage: '/og/default.png',
  themeColor: { light: '#fafafa', dark: '#0a0a0a' },
  // Vacío: la plantilla no carga ninguna imagen de fuera. Añade aquí el host
  // ('images.unsplash.com', 'res.cloudinary.com'…) solo si usas imágenes remotas.
  remoteImageHosts: [],

  // La licencia gratuita obliga a dejarlo en `true`. Ver LICENSE.md, artículo 3.
  showCredit: true,

  nav: [
    { href: '/acerca-de', label: 'Acerca de', icon: 'ph:user', variant: 'secondary' },
    { href: '/servicios', label: 'Servicios', icon: 'ph:briefcase', variant: 'secondary' },
  ],

  legalLinks: [
    { href: '/legal/aviso-legal', label: 'Aviso legal' },
    { href: '/legal/privacidad', label: 'Privacidad' },
    { href: '/legal/cookies', label: 'Cookies' },
    { href: '/legal/terminos', label: 'Términos' },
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
    title: 'Diseño experiencias digitales centradas en las personas',
    intro:
      'Especializada en diseño de producto, investigación cualitativa y sistemas de diseño. Ayudo a equipos a construir interfaces claras, coherentes y escalables.',
    // Pon aquí tu imagen ('src/assets/mi-foto.jpg') y descríbela en `imageAlt`.
    // Mientras no la definas, la portada muestra un marcador del mismo tamaño.
    image: undefined,
    imageAlt: undefined,
    ctas: [
      { href: '/acerca-de', label: 'Acerca de', icon: 'ph:user', variant: 'secondary' },
      { href: '/servicios', label: 'Servicios', icon: 'ph:briefcase', variant: 'secondary' },
    ],
  },

  categories: [
    {
      id: 'producto',
      label: 'Diseño de Producto',
      description:
        'Casos de estudio de diseño de producto digital: flujos, interfaces y decisiones de diseño orientadas a negocio.',
    },
    {
      id: 'investigacion',
      label: 'Investigación UX',
      description:
        'Investigación cualitativa con usuarios: entrevistas, tests de usabilidad, etnografía y journey maps.',
    },
    {
      id: 'sistemas',
      label: 'Sistemas de Diseño',
      description:
        'Sistemas de diseño, librerías de componentes y tokens: coherencia y escala para equipos de producto.',
    },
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

/** Enlace `mailto:` listo para usar. */
export const mailto = `mailto:${site.email}`;

/** Devuelve la etiqueta visible de una categoría, o su id si no existe. */
export function categoryLabel(id: string): string {
  return site.categories.find((c) => c.id === id)?.label ?? id;
}
