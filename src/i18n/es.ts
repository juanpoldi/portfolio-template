import type { UiStrings } from './types';

/** Español. Es el idioma de referencia: los demás archivos lo copian. */
export const es: UiStrings = {
  nav: {
    main: 'Navegación principal',
    legal: 'Información legal',
    social: 'Redes sociales y contacto',
    breadcrumb: 'Ruta de navegación',
  },

  home: {
    link: 'Inicio',
    linkLabel: (name) => `Inicio — ${name}`,
  },

  theme: {
    toggle: 'Modo oscuro',
  },

  filters: {
    group: 'Filtrar proyectos por categoría',
    all: 'Todo',
    projectsHeading: 'Proyectos',
    count: {
      one: '1 proyecto en {category}.',
      many: '{count} proyectos en {category}.',
    },
  },

  project: {
    coverAlt: (title) => `Portada de ${title}`,
    related: 'Más proyectos',
  },

  placeholder: {
    cover: 'Tu portada aquí',
    heroImage: 'Tu imagen de portada aquí',
  },

  contact: {
    email: 'Correo electrónico',
    phone: 'Teléfono',
  },

  notFound: {
    title: 'Página no encontrada',
    description: 'La página que buscas no existe o ha sido movida.',
    body: 'La página que buscas no existe o ha sido movida. Puedes volver al inicio para seguir explorando.',
    back: 'Volver al inicio',
  },

  credit: {
    before: 'Creado por',
    region: 'Crédito de la plantilla',
    trigger: 'Quitar este crédito',
    dialog: {
      title: '¿Quieres quitar el crédito? Hablemos.',
      body: 'Esta plantilla es gratuita para uso no comercial, y este crédito es lo que la mantiene así. Quitarlo, o usarla con fines comerciales —el portfolio de un cliente, una marca—, requiere una licencia comercial, que todavía no está disponible. Si te interesa, escríbeme.',
      note: 'Mientras tanto, el crédito tiene que quedarse visible: lo exige la licencia.',
      contact: 'Hablar con Juanpol',
      dismiss: 'Entendido',
    },
  },
};
