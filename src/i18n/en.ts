import type { UiStrings } from './types';

/** English. */
export const en: UiStrings = {
  nav: {
    main: 'Main navigation',
    legal: 'Legal information',
    social: 'Social profiles and contact',
    breadcrumb: 'Breadcrumb',
  },

  home: {
    link: 'Home',
    linkLabel: (name) => `Home — ${name}`,
  },

  theme: {
    toggle: 'Dark mode',
  },

  filters: {
    group: 'Filter projects by category',
    all: 'All',
    projectsHeading: 'Projects',
    count: {
      one: '1 project in {category}.',
      many: '{count} projects in {category}.',
    },
  },

  project: {
    coverAlt: (title) => `Cover of ${title}`,
    related: 'More projects',
  },

  placeholder: {
    cover: 'Your cover here',
    heroImage: 'Your cover image here',
  },

  contact: {
    email: 'Email',
    phone: 'Phone',
  },

  notFound: {
    title: 'Page not found',
    description: 'The page you are looking for does not exist or has been moved.',
    body: 'The page you are looking for does not exist or has been moved. You can head back home and keep exploring.',
    back: 'Back to home',
  },

  credit: {
    before: 'Created by',
    between: 'and the',
    after: '.',
    region: 'Template credit',
    trigger: 'Remove this credit',
    dialog: {
      title: 'Want to remove the credit? Let’s talk.',
      body: 'This template is free, and this credit is what keeps it that way. If you need to remove it — a client portfolio, a brand behind it, whatever the reason — drop me a line and we’ll work it out. There is almost always a way.',
      note: 'Removing it needs a Pro licence, but I’m not selling you one here: tell me about your case first.',
      contact: 'Talk to Juanpol',
      dismiss: 'Got it',
    },
  },
};
