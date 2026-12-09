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
    between: 'y la',
    after: '.',
    region: 'Crédito de la plantilla',
    trigger: 'Quitar este crédito',
    dialog: {
      title: '¿Quieres quitar el crédito? Hablemos.',
      body: 'Esta plantilla es gratuita, y este crédito es lo que la mantiene así. Si necesitas quitarlo —porque es el portfolio de un cliente, porque hay una marca detrás o por cualquier otra razón—, escríbeme y lo vemos. Casi siempre hay una forma de que encaje.',
      note: 'Quitarlo requiere una licencia Pro, pero no te la vendo desde aquí: cuéntame primero tu caso.',
      contact: 'Hablar con Juanpol',
      dismiss: 'Entendido',
    },
  },
};
