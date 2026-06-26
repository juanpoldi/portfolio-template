# Portfolio UX

Portfolio personal de diseño UX construido con [Astro](https://astro.build). Sitio estático, accesible y orientado a contenido, con casos de estudio gestionados como colecciones de Markdown, modo claro/oscuro y SEO listo para producción.

## ✨ Características

- **Astro 6** con salida estática (`output: 'static'`).
- **Casos de estudio** como contenido Markdown tipado (colección `projects`) organizados en tres categorías: producto, investigación y sistemas.
- **Páginas de contenido** (acerca de, servicios y legales) también en Markdown.
- **Modo claro/oscuro** mediante un sistema de design tokens (`src/styles/tokens.css`).
- **SEO y compartido social**: metadatos, imágenes Open Graph y sitemap automático.
- **RSS** (`/rss.xml`) y **robots.txt** generados dinámicamente.
- **Iconos** vía `astro-icon` + Phosphor Icons.
- **Tipografía** Inter Variable autoalojada (`@fontsource-variable/inter`).

## 🗂️ Estructura del proyecto

```text
/
├── public/                 # Assets estáticos (fuentes, imágenes OG, favicon)
├── src/
│   ├── components/         # Componentes de UI (Header, Hero, ProjectCard, etc.)
│   ├── config/
│   │   └── site.ts         # Configuración global del sitio (nombre, descripción, OG)
│   ├── content/
│   │   ├── projects/       # Casos de estudio en Markdown
│   │   └── pages/          # Páginas de contenido (acerca de, servicios, legal)
│   ├── content.config.ts   # Esquemas de las colecciones de contenido
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/              # Rutas del sitio
│   │   ├── proyectos/[slug].astro
│   │   ├── legal/
│   │   ├── rss.xml.js
│   │   └── robots.txt.ts
│   └── styles/             # tokens.css, global.css, prose.css
├── astro.config.mjs
└── package.json
```

## 📝 Añadir un caso de estudio

Crea un archivo Markdown en `src/content/projects/` con el frontmatter requerido:

```markdown
---
title: 'Título del proyecto'
description: 'Resumen breve del caso de estudio.'
category: 'producto' # producto | investigacion | sistemas
cover: '/ruta/a/la/portada.png'
date: 2026-01-15
tags: ['UX', 'Research']
draft: false
---

Contenido del caso de estudio…
```

Campos opcionales: `order`, `seoTitle`, `seoDescription`, `ogImage`, `sitemap`.

## 🧞 Comandos

Todos los comandos se ejecutan desde la raíz del proyecto:

| Comando             | Acción                                              |
| :------------------ | :-------------------------------------------------- |
| `npm install`       | Instala las dependencias                            |
| `npm run dev`       | Inicia el servidor de desarrollo en `localhost:4321`|
| `npm run build`     | Compila el sitio de producción en `./dist/`         |
| `npm run preview`   | Previsualiza la build localmente                    |
| `npm run astro ...` | Ejecuta comandos del CLI de Astro                   |

## ⚙️ Configuración

- Edita los datos globales del sitio (nombre, tagline, descripción, avatar, OG) en `src/config/site.ts`.
- Ajusta la URL de producción en `astro.config.mjs` (`site`).

## 📦 Requisitos

- Node.js `>= 22.12.0`

## 📄 Licencia

Proyecto personal. Todos los derechos reservados.
