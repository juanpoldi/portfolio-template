# Portfolio Template

**English** · [Español](README.es.md)

A portfolio template built with [Astro](https://astro.build) for designers, creatives and content creators: graphic design, illustration, photography, video, motion, writing… A static, accessible, content-first site, with projects managed as Markdown collections, light/dark mode and production-ready SEO.

## 🚀 Getting started

```bash
npm install
npm run dev
```

To make it yours, edit **`site.config.ts`**: it is the only file with your details. Or let an agent do it: fill in [CUSTOMIZE.md](CUSTOMIZE.md) and run `/personalizar`.

## 📚 Guides

| Guide | What for |
|---|---|
| [CUSTOMIZE.md](CUSTOMIZE.md) | Set your domain, your name and your details after cloning. |
| [docs/projects.md](docs/projects.md) | Publish a project. |
| [docs/pages.md](docs/pages.md) | Create or edit static pages. |
| [docs/languages.md](docs/languages.md) | Change the language or add a new one. |
| [docs/seo.md](docs/seo.md) | How SEO works for each URL. |
| [CHANGELOG.md](CHANGELOG.md) | What changes in each version and how to update. |

Every guide has a Spanish version: the same name ending in `.es.md`.

## ✨ Features

- **Astro 7** with static output (`output: 'static'`).
- **Configuration in a single file**: domain, base path, language, identity, navigation, hero copy and SEO settings.
- **Deployable at any URL**: at the root of a domain or in a subfolder, with a single field (`basePath`).
- **Any language**: interface strings live in `src/i18n/`; English and Spanish are included.
- **Projects** as typed Markdown, filterable by category from the home page. You define the categories: disciplines, types of work, clients…
- **Content pages** (about, services and legal pages), also in Markdown.
- **Light/dark mode** through design tokens (`src/styles/tokens.css`).
- **SEO and GEO**: full Open Graph, Twitter Cards and structured data (`Person`, `CreativeWork`, `BreadcrumbList`).
- **RSS**, **sitemap** and **robots.txt** generated from the configured domain.
- **Icons** via `astro-icon` + Phosphor Icons.
- Self-hosted **Geist Variable** typeface.

## 🗂️ Structure

```text
/
├── site.config.ts          # ← The file you edit after cloning
├── astro.config.ts         # Reads the domain from site.config.ts
├── CUSTOMIZE.md            # Customization form (CUSTOMIZE.es.md in Spanish)
├── docs/                   # Content and SEO guides (*.es.md in Spanish)
├── public/                 # Fonts and OG image
└── src/
    ├── assets/             # Your images: avatar, hero, covers
    ├── components/         # Header, Hero, ProjectCard, Seo, SocialLinks…
    ├── content/
    │   ├── projects/       # Projects, one folder per language (en/, es/)
    │   └── pages/          # Page 1, Page 2 and legal pages, one folder per language
    ├── content.config.ts   # Frontmatter schemas
    ├── layouts/
    ├── lib/                # Slugs, project URLs and site icons
    ├── pages/
    │   ├── index.astro            # Home page and category filter
    │   ├── projects/
    │   │   └── [slug].astro       # Project detail
    │   ├── legal/
    │   ├── rss.xml.js
    │   └── robots.txt.ts
    └── styles/
```

## 📝 Adding a project

Create a Markdown file in your language's folder: `src/content/projects/en/` or `src/content/projects/es/`. The file name is the URL, unless you declare your own `slug`. You can add as many as you like.

```markdown
---
title: Visual identity for a festival
description: Logo, posters and social media pieces for the 2026 edition.
category: category-1       # one of the `categories` ids in site.config.ts
cover: /images/cover.jpg
coverAlt: Festival posters on a wall
date: 2026-01-15
tags: [identity, posters]
---

Project content…
```

The details (optional fields, images, drafts) are in [docs/projects.md](docs/projects.md).

## 🧞 Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Installs dependencies |
| `npm run dev` | Development server at `localhost:4321` |
| `npm run build` | Builds the site into `./dist/` |
| `npm run preview` | Previews the build |
| `npx astro check` | Checks types |

## ⚙️ Configuration

Everything lives in **`site.config.ts`**: domain, language, identity, contact, images, navigation, social links, hero copy, categories and SEO settings.

The project is not tied to any domain. Put yours in `url` and the canonical, Open Graph, sitemap, RSS and `robots.txt` are all derived from it; there are no hand-written URLs in the code. If the site does not live at the root of the domain, declare the subfolder in `basePath` and every link and asset gets the prefix. The accepted formats, what to do if you don't have a domain yet, and the `PUBLIC_SITE_URL` and `PUBLIC_BASE_PATH` variables for previews are in [CUSTOMIZE.md](CUSTOMIZE.md#your-domain).

The template ships in English. The language is changed with one field, `lang`, which picks the interface strings from `src/i18n/` and derives `og:locale`; an untranslated language stops the build with instructions. It is explained in [docs/languages.md](docs/languages.md).

> If you change the domain, the base path, the language, the image hosts or the sitemap exclusions, restart `npm run dev`: those values are read at startup.

## 📦 Requirements

- Node.js `>= 22.23.4`

## 📄 License

[Portfolio Template Noncommercial License v1.0](LICENSE.md): free for non-commercial use.

**You can**, without asking permission or paying anything:

- Publish your own personal portfolio, including to look for a job or commissions.
- Change whatever you want: colors, typography, components, structure.
- Use it to learn, in class or in non-profit projects.
- Publish the repository of *your* customized site openly.

**You can't**:

- Use it for commercial purposes: sites for clients, companies or brands, or
  inside paid products, services or courses.
- Redistribute or resell the template as a template, theme or starter kit.
- Remove the "Creado por Juanpol" credit (`showCredit` in `site.config.ts`),
  which is shown in a floating island on every page.

**Commercial use?** The commercial license is not available yet. If you're
interested, write to me at juan@juanpol.com.

This summary is for guidance only; what is binding is the [license text](LICENSE.md).
Dependencies, icons and the typeface have their own licenses: they are listed
in [THIRD-PARTY.md](THIRD-PARTY.md).

