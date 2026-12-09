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
    region: 'Template credit',
    trigger: 'Remove this credit',
    dialog: {
      title: 'Want to remove the credit? Let’s talk.',
      body: 'This template is free for non-commercial use, and this credit is what keeps it that way. Removing it, or using the template commercially — a client portfolio, a brand — needs a commercial licence, which isn’t available yet. If you’re interested, drop me a line.',
      note: 'In the meantime, the credit has to stay visible: the licence requires it.',
      contact: 'Talk to Juanpol',
      dismiss: 'Got it',
    },
  },
};
