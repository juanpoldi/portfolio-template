# Portfolio Template

**English** · [Español](#espanol)

A portfolio template built with [Astro](https://astro.build) for designers, creatives and content creators: graphic design, illustration, photography, video, motion, writing… A static, accessible, content-first site, with projects managed as Markdown collections, light/dark mode and production-ready SEO.

## 🚀 Getting started

```bash
npm install
npm run dev
```

To make it yours, edit **`site.config.ts`**: it is the only file with your details. Or let an agent do it: fill in [PERSONALIZAR.md](PERSONALIZAR.md) and run `/personalizar`.

## 📚 Guides

| Guide | What for |
|---|---|
| [PERSONALIZAR.md](PERSONALIZAR.md) | Set your domain, your name and your details after cloning. |
| [docs/proyectos.md](docs/proyectos.md) | Publish a project. |
| [docs/paginas.md](docs/paginas.md) | Create or edit static pages. |
| [docs/idiomas.md](docs/idiomas.md) | Change the language or add a new one. |
| [docs/seo.md](docs/seo.md) | How SEO works for each URL. |

Every guide is in English first and then in Spanish.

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
├── PERSONALIZAR.md         # Customization form
├── docs/                   # Content and SEO guides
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

The details (optional fields, images, drafts) are in [docs/proyectos.md](docs/proyectos.md).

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

The project is not tied to any domain. Put yours in `url` and the canonical, Open Graph, sitemap, RSS and `robots.txt` are all derived from it; there are no hand-written URLs in the code. If the site does not live at the root of the domain, declare the subfolder in `basePath` and every link and asset gets the prefix. The accepted formats, what to do if you don't have a domain yet, and the `PUBLIC_SITE_URL` and `PUBLIC_BASE_PATH` variables for previews are in [PERSONALIZAR.md](PERSONALIZAR.md#your-domain).

The template ships in English. The language is changed with one field, `lang`, which picks the interface strings from `src/i18n/` and derives `og:locale`; an untranslated language stops the build with instructions. It is explained in [docs/idiomas.md](docs/idiomas.md).

> If you change the domain, the base path, the language, the image hosts or the sitemap exclusions, restart `npm run dev`: those values are read at startup.

## 📦 Requirements

- Node.js `>= 22.12.0`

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

---

<a id="espanol"></a>

# Portfolio Template

**Español** · [English](#portfolio-template)

Plantilla de portfolio construida con [Astro](https://astro.build) para diseñadores, creativos y creadores de contenido: diseño gráfico, ilustración, fotografía, vídeo, motion, escritura… Sitio estático, accesible y orientado a contenido, con los proyectos gestionados como colecciones de Markdown, modo claro/oscuro y SEO listo para producción.

## 🚀 Empezar

```bash
npm install
npm run dev
```

Para hacerlo tuyo, edita **`site.config.ts`** — es el único archivo con tus datos. O deja que lo haga un agente: rellena [PERSONALIZAR.md](PERSONALIZAR.md) y ejecuta `/personalizar`.

## 📚 Guías

| Guía | Para qué |
|---|---|
| [PERSONALIZAR.md](PERSONALIZAR.md) | Poner tu dominio, tu nombre y tus datos tras clonar. |
| [docs/proyectos.md](docs/proyectos.md) | Publicar un proyecto. |
| [docs/paginas.md](docs/paginas.md) | Crear o editar páginas estáticas. |
| [docs/idiomas.md](docs/idiomas.md) | Cambiar el idioma o añadir uno nuevo. |
| [docs/seo.md](docs/seo.md) | Cómo funciona el SEO de cada URL. |

Todas las guías están primero en inglés y después en español.

## ✨ Características

- **Astro 7** con salida estática (`output: 'static'`).
- **Configuración en un solo archivo**: dominio, subruta, idioma, identidad, navegación, textos del hero y ajustes SEO.
- **Instalable en cualquier URL**: en la raíz de un dominio o en una subcarpeta, con un solo campo (`basePath`).
- **Cualquier idioma**: los textos de la interfaz viven en `src/i18n/`; vienen inglés y español.
- **Proyectos** como Markdown tipado, filtrables por categoría desde la portada. Las categorías las defines tú: disciplinas, tipos de encargo, clientes…
- **Páginas de contenido** (acerca de, servicios y legales) también en Markdown.
- **Modo claro/oscuro** mediante design tokens (`src/styles/tokens.css`).
- **SEO y GEO**: Open Graph completo, Twitter Cards y datos estructurados (`Person`, `CreativeWork`, `BreadcrumbList`).
- **RSS**, **sitemap** y **robots.txt** generados a partir del dominio configurado.
- **Iconos** vía `astro-icon` + Phosphor Icons.
- **Tipografía** Geist Variable autoalojada.

## 🗂️ Estructura

```text
/
├── site.config.ts          # ← El archivo que editas al clonar
├── astro.config.ts         # Lee el dominio de site.config.ts
├── PERSONALIZAR.md         # Formulario de personalización
├── docs/                   # Guías de contenido y SEO
├── public/                 # Fuentes e imagen OG
└── src/
    ├── assets/             # Tus imágenes: avatar, hero, portadas
    ├── components/         # Header, Hero, ProjectCard, Seo, SocialLinks…
    ├── content/
    │   ├── projects/       # Proyectos, una carpeta por idioma (en/, es/)
    │   └── pages/          # Page 1, Page 2 y legales, una carpeta por idioma
    ├── content.config.ts   # Esquemas del frontmatter
    ├── layouts/
    ├── lib/                # Slugs, URLs de proyecto e iconos del sitio
    ├── pages/
    │   ├── index.astro            # Portada y filtro por categoría
    │   ├── projects/
    │   │   └── [slug].astro       # Detalle de proyecto
    │   ├── legal/
    │   ├── rss.xml.js
    │   └── robots.txt.ts
    └── styles/
```

## 📝 Añadir un proyecto

Crea un Markdown en la carpeta de tu idioma: `src/content/projects/en/` o `src/content/projects/es/`. El nombre del archivo es la URL, salvo que declares un `slug` propio. Puedes añadir tantos como quieras.

```markdown
---
title: Identidad visual para un festival
description: Logotipo, cartelería y piezas para redes de la edición 2026.
category: category-1       # uno de los ids de `categories` en site.config.ts
cover: /images/portada.jpg
coverAlt: Carteles del festival en una pared
date: 2026-01-15
tags: [identidad, cartelería]
---

Contenido del proyecto…
```

Los detalles —campos opcionales, imágenes, borradores— están en [docs/proyectos.md](docs/proyectos.md).

## 🧞 Comandos

| Comando | Acción |
| :--- | :--- |
| `npm install` | Instala las dependencias |
| `npm run dev` | Servidor de desarrollo en `localhost:4321` |
| `npm run build` | Compila el sitio en `./dist/` |
| `npm run preview` | Previsualiza la build |
| `npx astro check` | Comprueba los tipos |

## ⚙️ Configuración

Todo vive en **`site.config.ts`**: dominio, idioma, identidad, contacto, imágenes, navegación, redes sociales, textos del hero, categorías y ajustes SEO.

El proyecto no está atado a ningún dominio. Pon el tuyo en `url` y de ahí se derivan el canonical, el Open Graph, el sitemap, el RSS y el `robots.txt`; no hay URLs escritas a mano en el código. Si el sitio no cuelga de la raíz del dominio, declara la subcarpeta en `basePath` y todos los enlaces y assets salen con el prefijo. Los formatos admitidos, qué hacer si aún no lo tienes y las variables `PUBLIC_SITE_URL` y `PUBLIC_BASE_PATH` para previsualizaciones están en [PERSONALIZAR.md](PERSONALIZAR.md#tu-dominio).

La plantilla viene en inglés. El idioma se cambia con un campo, `lang`, que elige los textos de interfaz de `src/i18n/` y deriva el `og:locale`; un idioma sin traducir detiene el build con instrucciones. Está explicado en [docs/idiomas.md](docs/idiomas.md).

> Si cambias el dominio, la subruta, el idioma, los hosts de imagen o las exclusiones del sitemap, reinicia `npm run dev`: esos valores se leen al arrancar.

## 📦 Requisitos

- Node.js `>= 22.12.0`

## 📄 Licencia

[Portfolio Template Noncommercial License v1.0](LICENSE.md) — gratuita para uso no comercial.

**Puedes**, sin pedir permiso ni pagar nada:

- Publicar tu propio portfolio personal, también para buscar trabajo o encargos.
- Cambiar lo que quieras: colores, tipografía, componentes, estructura.
- Usarla para aprender, en clase o en proyectos sin ánimo de lucro.
- Publicar en abierto el repositorio de *tu* sitio ya personalizado.

**No puedes**:

- Usarla con fines comerciales: sitios para clientes, de empresas o marcas, o
  dentro de productos, servicios o cursos de pago.
- Redistribuir o revender la plantilla como plantilla, tema o kit de inicio.
- Quitar el crédito «Creado por Juanpol» (`showCredit` en `site.config.ts`), que
  se muestra en una isla flotante en todas las páginas.

**¿Uso comercial?** La licencia comercial todavía no está disponible. Si te
interesa, escríbeme a juan@juanpol.com.

El resumen es orientativo; lo que obliga es el [texto de la licencia](LICENSE.md).
Las dependencias, los iconos y la tipografía tienen sus propias licencias: están
en [THIRD-PARTY.md](THIRD-PARTY.md).
