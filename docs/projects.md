# Publish a project

**English** · [Español](projects.es.md)

A project is a Markdown file in your language's folder: `src/content/projects/en/` or `src/content/projects/es/`, depending on `lang` in `site.config.ts`. You can have as many as you like. You don't need to touch any `.astro` file: the page, the URL, the RSS entry and the sitemap entry are generated for you.

---

## 1. Create the file

```
src/content/projects/en/my-project.md
```

**The file name is the URL.** `my-project.md` is published at `/projects/my-project`. If you rename it after publishing, the old URL stops existing and you lose its search ranking.

Use lowercase, hyphens and no accents: `festival-identity.md`, not `Festival Identity.md`.

### Subfolders

You can organize projects by year or by client without changing the URL:

```
src/content/projects/en/2026/my-project.md   →  /projects/my-project
```

The URL is always flat. The folder is only for your own organization.

### If two projects share a slug

The build never generates the same URL twice: the second one gets a suffix and a warning is printed to the console.

```
[slug] "2026/my-project" resolves to the slug "my-project", which is already used by "my-project". Publishing as "my-project-2".
```

The least nested file wins the base slug, so archiving an old project in a subfolder never takes the URL away from one already published at the root.

> It's a safety net, not a naming scheme. A URL ending in `-2` tells nobody anything, and if you later rename the file that kept the base slug, the suffix jumps to another project and its URL changes. When you see the warning, pick a different name or declare your own `slug`.

---

## 2. Write the frontmatter

### Required fields

```yaml
---
title: Visual identity for a festival
description: Logo, posters and social media pieces for the 2026 edition of a music festival.
category: category-1
cover: src/assets/festival-cover.jpg
coverAlt: Festival posters pasted on a brick wall
date: 2025-03-14
---
```

| Field | Details |
|---|---|
| `title` | Project title. It appears as the `<h1>` and in the tab's `<title>`. |
| `description` | A one- or two-sentence summary. It's the meta description, so aim for 150–160 characters. |
| `category` | One of the `id`s in `categories` in `site.config.ts` (out of the box, `category-1`, `category-2` and `category-3`). Any other value stops the build. |
| `date` | **No quotes**: `date: 2025-03-14`. It sorts the home page and is the publication date in the RSS feed and the structured data. |

### The cover is optional

You can leave out `cover` and `coverAlt`: a placeholder the same size as the image
is drawn in its place, so you can publish the project and add the cover later
without anything shifting around.

| Field | Details |
|---|---|
| `cover` | Cover image, cropped to 4:3. Without it, a placeholder. |
| `coverAlt` | What the image shows, for people who can't see it. **Required as soon as you set `cover`**: if you add a cover without describing it, the build stops. |

Stopping instead of making up a text is on purpose: a generic `alt` like
"Project cover" is noise for screen reader users, and it's better that you
write it yourself.

### Optional fields

```yaml
updated: 2025-06-01          # date of the last revision
tags: [identity, posters]    # project topics; they appear in the RSS feed
slug: festival-2026           # custom URL, different from the file name
draft: true                  # see below
seoTitle: Alternative title just for Google
seoDescription: Alternative description just for search engines and social media
ogImage: /og/my-project.png     # image used when sharing, ideally 1200×630
noindex: true                # hides the page from search engines
```

To understand how `seoTitle`, `ogImage` and the rest fit together, see [seo.md](seo.md).

---

## 3. About images

The template ships without any photos: until you add your own, you'll see the
placeholder. That's deliberate — this way the repository doesn't depend on outside
services or carry third-party licensed images.

**Remote cover.** `remoteImageHosts` comes empty, so any URL **breaks the build**
until you declare its domain in `site.config.ts`:

```ts
remoteImageHosts: ['images.unsplash.com', 'another-domain.com'],
```

Think it over first: a remote cover leaves your site at the mercy of a server you
don't control. For a portfolio, the sensible choice is to host the images yourself.

**Local cover.** Put it in `public/` and reference it with an absolute path:

```yaml
cover: /images/my-project/cover.jpg
```

Local images work, but Astro doesn't optimize them: save them already compressed and at a reasonable size (1200 px wide is enough).

**Writing a good `coverAlt`.** Describe what you see, not what it means. "Festival posters pasted on a brick wall", not "Festival project image" or "Cover".

**A separate `ogImage`.** The cover is cropped to 4:3, but social networks use 1200×630. If you don't set `ogImage`, the cover is shared and gets cropped badly. For projects you want to promote, add a 1200×630 image.

---

## 4. Write the content

Below the frontmatter, regular Markdown. Start with `##` — the level-1 `#` is already set by the title.

````markdown
## Context

The problem that needed solving.

### Goal

What we wanted to achieve, with a number if there is one.

## Process

1. What you did first
2. And then

> A quote from a client or collaborator.

```js
// Code blocks are highlighted automatically
const example = true;
```
````

---

## 5. Check and publish

```bash
npm run dev
```

Open `http://localhost:4321/projects/my-project`. Before signing off on the project:

- [ ] The cover looks right cropped to 4:3.
- [ ] The category label shows the right name and leads to the home page already filtered.
- [ ] It appears on the home page, and still appears when you filter by its category.
- [ ] The build hasn't warned about any slug collision.
- [ ] The description is no longer than 160 characters (if it is, it gets trimmed automatically, but it's better to write it to length).

And before deploying:

```bash
npm run build
```

If the build passes, `dist/projects/my-project/index.html` has been generated.

---

## Where a published project appears

| Place | Note |
|---|---|
| Home | Sorted by `date`, newest to oldest. |
| Home filter | When you click its category (`/#category-2`). |
| "More projects" | At the bottom of projects in the same category, up to 3. |
| `/rss.xml` | With its title, description, date and tags. |
| `sitemap-0.xml` | Unless it has `noindex: true`. |

---

## Drafts

```yaml
draft: true
```

A draft **doesn't generate a page**: besides disappearing from the home page, the RSS feed and the sitemap, its URL returns a 404. It's not a way to share a preview privately; it's for work that isn't published yet.

To publish it, change it to `draft: false` or delete the line.

---

## FAQ

**How do I change the order of the projects?**
By date. The `order` field exists in the schema but isn't used today.

**Can I add a new category?**
Yes: add it to `categories` in `site.config.ts`, with an `id` without spaces or accents, and use it in your projects' `category`. Nothing else needs touching.

**How do I delete the example projects?**
Delete the `.md` files you don't want from `src/content/projects/<language>/`. They're example projects that explain how to write one. If you delete them all, the home page stays empty until you publish your first one.

**What about empty categories?**
Their page still exists and shows a notice that there are no projects yet.

