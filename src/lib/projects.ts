import { getCollection, type CollectionEntry } from 'astro:content';
import { resolveSlugs } from './slug';
import { withBase } from './url';

/** Proyecto publicado, con su URL ya resuelta. */
export interface PublishedProject {
  entry: CollectionEntry<'projects'>;
  /** Slug único, ya desambiguado frente al resto de proyectos. */
  slug: string;
  /** Ruta absoluta del sitio: `/proyectos/<slug>`. */
  href: string;
}

/**
 * Devuelve los proyectos publicados, ordenados del más reciente al más antiguo
 * y con su URL resuelta.
 *
 * Es el único sitio donde se construye la URL de un proyecto: la resolución de
 * slugs (frontmatter `slug`, subcarpetas y desambiguación con sufijo) vive en
 * `resolveSlugs`, así que la home, el detalle, los proyectos relacionados y el
 * RSS no pueden desviarse entre sí.
 */
export async function getPublishedProjects(): Promise<PublishedProject[]> {
  const entries = await getCollection('projects', ({ data }) => !data.draft);

  const slugs = resolveSlugs(
    entries.map(({ id, data }) => ({ id, slug: data.slug }))
  );

  return entries
    .map((entry) => {
      const slug = slugs.get(entry.id)!;
      return { entry, slug, href: withBase(`/proyectos/${slug}`) };
    })
    .sort((a, b) => b.entry.data.date.valueOf() - a.entry.data.date.valueOf());
}
