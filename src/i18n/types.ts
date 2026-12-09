/**
 * Textos de la interfaz, el único contenido que no sale de `site.config.ts`
 * ni de los archivos de `src/content/`.
 *
 * Son las palabras que pone la plantilla por su cuenta: «Inicio», «Todo», el
 * aviso del filtro, la página de error, las etiquetas que solo oye un lector
 * de pantalla… Traducirlas es lo único que hace falta para que el portfolio
 * hable otro idioma.
 *
 * Para añadir un idioma, copia `es.ts`, traduce los valores y registra el
 * archivo en `index.ts`. TypeScript avisa si te dejas alguno.
 */
export interface UiStrings {
  /** Etiquetas de las zonas de navegación. Solo las oye un lector de pantalla. */
  nav: {
    /** Barra de navegación de la cabecera. */
    main: string;
    /** Enlaces legales del pie. */
    legal: string;
    /** Perfiles sociales y contacto. */
    social: string;
    /** Ruta de migas de pan de una ficha. */
    breadcrumb: string;
  };

  /** Vuelta a la portada. */
  home: {
    /** Texto del primer nivel de las migas de pan. */
    link: string;
    /** Logotipo de la cabecera y del pie: 'Inicio — Elena Fomo'. */
    linkLabel: (name: string) => string;
  };

  /** Botón de tema claro/oscuro. */
  theme: {
    /** Nombre del botón. `aria-pressed` ya dice si está activado. */
    toggle: string;
  };

  /** Filtro de proyectos de la portada. */
  filters: {
    /** Nombre del grupo de botones. */
    group: string;
    /** Botón que no filtra nada. */
    all: string;
    /** Título invisible de la rejilla de proyectos. */
    projectsHeading: string;
    /**
     * Aviso que se anuncia al cambiar de filtro.
     *
     * Son plantillas, no funciones, porque las usa también el script del
     * navegador: `{count}` es el número de proyectos visibles y
     * `{category}` el nombre del filtro elegido.
     *
     * `one` es la forma del singular y `many` la del resto. Si tu idioma
     * necesita más formas, usa en `many` una redacción que valga para todas
     * ('Proyectos en {category}: {count}').
     */
    count: { one: string; many: string };
  };

  /** Fichas de proyecto. */
  project: {
    /** Descripción de la portada cuando el proyecto no la aporta. */
    coverAlt: (title: string) => string;
    /** Título de los proyectos relacionados. */
    related: string;
  };

  /** Marcadores de las imágenes que aún no existen. */
  placeholder: {
    /** Dentro de una tarjeta o una ficha. */
    cover: string;
    /** En la portada, junto al hero. */
    heroImage: string;
  };

  /** Enlaces de contacto derivados de la configuración. */
  contact: {
    email: string;
    phone: string;
  };

  /** Página de error. */
  notFound: {
    title: string;
    description: string;
    /** Párrafo del cuerpo. */
    body: string;
    /** Botón de vuelta a la portada. */
    back: string;
  };

  /**
   * Crédito de la plantilla: la isla flotante y el modal que explica cómo
   * quitarla.
   */
  credit: {
    /**
     * El texto de la isla, partido en tres para dejar los dos enlaces en medio:
     *
     *   {before} [Juanpol] {between} [Comunidad UX Fomo]{after}
     *
     * Los dos nombres son marcas y no se traducen. Tampoco «Juanpol» dentro
     * de `dialog.contact`.
     */
    before: string;
    between: string;
    after: string;
    /** Nombre de la isla como región. Solo lo oye un lector de pantalla. */
    region: string;
    /**
     * Nombre del botón de la isla.
     *
     * Describe lo que busca quien lo pulsa —quitar el crédito—, no «cerrar»:
     * el botón abre un modal y no cierra nada, y prometer lo contrario
     * engaña.
     */
    trigger: string;
    /** El modal que abre ese botón. */
    dialog: {
      title: string;
      /**
       * Cuerpo principal. Invita a escribir a Juanpol, que es la acción que
       * interesa; la licencia va después, en `note`, para que la lectura no
       * empiece por el precio.
       */
      body: string;
      /** Segundo párrafo: la condición de la licencia, en segundo plano. */
      note: string;
      /** Botón que lleva a la web de Juanpol. Conserva el nombre. */
      contact: string;
      /** Botón que cierra el modal y deja la isla donde está. */
      dismiss: string;
    };
  };
}
