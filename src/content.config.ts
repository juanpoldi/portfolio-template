import { defineCollection } from 'astro:content';
import { z } from 'zod';
import { glob } from 'astro/loaders';
import { site } from '@config';
import { contentDir } from './lib/content-dir';

/**
 * Ids de las categorías declaradas en `site.config.ts`. Un proyecto con una
 * categoría que no está ahí detiene el build diciendo cuáles valen.
 */
const categoryIds = site.categories.map((c) => c.id) as [string, ...string[]];

/** Campos SEO comunes a todas las colecciones. */
const seoFields = {
  /** Título alternativo solo para buscadores y redes. */
  seoTitle: z.string().optional(),
  /** Descripción alternativa solo para buscadores y redes. */
  seoDescription: z.string().optional(),
  /** Imagen al compartir. Idealmente 1200×630. */
  ogImage: z.string().optional(),
  /** Excluye la página del índice y del sitemap. Es el campo preferente. */
  noindex: z.boolean().default(false),
  /** Impide que la página transmita autoridad a sus enlaces. */
  nofollow: z.boolean().default(false),
  /** Equivalente heredado de `noindex: true`. Se mantiene por compatibilidad. */
  sitemap: z.boolean().default(true),
};

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: `./${contentDir('projects', site.lang)}` }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      /** Slug de la URL. Si se omite, se usa el nombre del archivo. */
      slug: z.string().optional(),
      category: z.enum(categoryIds),
      /**
       * Portada del proyecto. Si se omite, se pinta un marcador en su lugar y
       * el build no falla: así se puede empezar un caso de estudio antes de
       * tener la imagen.
       */
      cover: z.string().optional(),
      /** Texto alternativo de la portada. Obligatorio en cuanto hay `cover`. */
      coverAlt: z.string().optional(),
      date: z.date(),
      /** Fecha de la última revisión. Alimenta `article:modified_time`. */
      updated: z.date().optional(),
      tags: z.array(z.string()).optional(),
      draft: z.boolean().default(false),
      order: z.number().optional(),
      ...seoFields,
    })
    /*
     * `coverAlt` es opcional en el tipo pero obligatorio en cuanto hay portada.
     * Se valida aquí y no con un `alt` por defecto en el componente porque un
     * texto alternativo generado ("Portada de X") es ruido para quien usa un
     * lector de pantalla: mejor que el build pare y lo escribas tú.
     */
    .refine((data) => !data.cover || Boolean(data.coverAlt), {
      message:
        'Falta `coverAlt`: si defines una portada, tienes que describirla para lectores de pantalla.',
      path: ['coverAlt'],
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: `./${contentDir('pages', site.lang)}` }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.date().optional(),
    /** Tipo de Schema.org de la página. */
    pageType: z
      .enum(['WebPage', 'AboutPage', 'ContactPage', 'ProfilePage', 'FAQPage'])
      .default('WebPage'),
    ...seoFields,
  }),
});

export const collections = { projects, pages };
