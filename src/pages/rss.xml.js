import rss from '@astrojs/rss';
import { site } from '@config';
import { getPublishedProjects } from '../lib/projects';

export async function GET(context) {
  const projects = await getPublishedProjects();

  return rss({
    title: `${site.tagline} — ${site.name}`,
    description: site.description,
    site: context.site,
    trailingSlash: false,
    items: projects.map(({ entry, href }) => ({
      title: entry.data.title,
      description: entry.data.description,
      link: href,
      pubDate: entry.data.date,
      categories: entry.data.tags ?? [entry.data.category],
    })),
    customData: `<language>${site.lang}</language>`,
  });
}
