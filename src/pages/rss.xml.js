import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { site } from '@config';

export async function GET(context) {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  projects.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  return rss({
    title: `${site.tagline} — ${site.name}`,
    description: site.description,
    site: context.site,
    trailingSlash: false,
    items: projects.map((project) => ({
      title: project.data.title,
      description: project.data.description,
      link: `/proyectos/${project.id}`,
      pubDate: project.data.date,
      categories: project.data.tags ?? [project.data.category],
    })),
    customData: `<language>${site.lang}</language>`,
  });
}
