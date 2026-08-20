import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import { site as siteConfig } from './site.config';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  // El dominio se define en site.config.ts. La variable de entorno permite
  // sobrescribirlo en despliegues de previsualización sin tocar el repositorio.
  site: process.env.PUBLIC_SITE_URL ?? siteConfig.url,
  trailingSlash: 'never',
  integrations: [
    sitemap({
      filter: (page) =>
        !siteConfig.seo.excludeFromSitemap.includes(new URL(page).pathname),
    }),
    icon(),
  ],
  image: {
    remotePatterns: siteConfig.remoteImageHosts.map((hostname) => ({
      protocol: 'https' as const,
      hostname,
    })),
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
