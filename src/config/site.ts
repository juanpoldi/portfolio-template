export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  avatar: string;
  ogImage: string;
}

export const site: SiteConfig = {
  name: 'María López',
  tagline: 'Portfolio UX',
  description:
    'Diseñadora UX enfocada en crear productos digitales claros, accesibles y con propósito.',
  avatar:
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=320&h=320&fit=crop&q=80',
  ogImage: '/og/default.png',
};
