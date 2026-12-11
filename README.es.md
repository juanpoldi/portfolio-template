# Portfolio Template

[English](README.md) · **Español**

Plantilla de portfolio construida con [Astro](https://astro.build) para diseñadores, creativos y creadores de contenido: diseño gráfico, ilustración, fotografía, vídeo, motion, escritura… Sitio estático, accesible y orientado a contenido, con los proyectos gestionados como colecciones de Markdown, modo claro/oscuro y SEO listo para producción.

## 🚀 Empezar

```bash
npm install
npm run dev
```

Para hacerlo tuyo, edita **`site.config.ts`** — es el único archivo con tus datos. O deja que lo haga un agente: rellena [CUSTOMIZE.es.md](CUSTOMIZE.es.md) y ejecuta `/personalizar`.

## 📚 Guías

| Guía | Para qué |
|---|---|
| [CUSTOMIZE.es.md](CUSTOMIZE.es.md) | Poner tu dominio, tu nombre y tus datos tras clonar. |
| [docs/projects.es.md](docs/projects.es.md) | Publicar un proyecto. |
| [docs/pages.es.md](docs/pages.es.md) | Crear o editar páginas estáticas. |
| [docs/languages.es.md](docs/languages.es.md) | Cambiar el idioma o añadir uno nuevo. |
| [docs/seo.es.md](docs/seo.es.md) | Cómo funciona el SEO de cada URL. |
| [CHANGELOG.es.md](CHANGELOG.es.md) | Qué cambia en cada versión y cómo actualizar. |

Cada guía tiene su versión en inglés: el mismo nombre sin el `.es`.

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
├── CUSTOMIZE.es.md         # Formulario de personalización (CUSTOMIZE.md en inglés)
├── docs/                   # Guías de contenido y SEO (*.es.md en español)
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

Los detalles —campos opcionales, imágenes, borradores— están en [docs/projects.es.md](docs/projects.es.md).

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

El proyecto no está atado a ningún dominio. Pon el tuyo en `url` y de ahí se derivan el canonical, el Open Graph, el sitemap, el RSS y el `robots.txt`; no hay URLs escritas a mano en el código. Si el sitio no cuelga de la raíz del dominio, declara la subcarpeta en `basePath` y todos los enlaces y assets salen con el prefijo. Los formatos admitidos, qué hacer si aún no lo tienes y las variables `PUBLIC_SITE_URL` y `PUBLIC_BASE_PATH` para previsualizaciones están en [CUSTOMIZE.es.md](CUSTOMIZE.es.md#tu-dominio).

La plantilla viene en inglés. El idioma se cambia con un campo, `lang`, que elige los textos de interfaz de `src/i18n/` y deriva el `og:locale`; un idioma sin traducir detiene el build con instrucciones. Está explicado en [docs/languages.es.md](docs/languages.es.md).

> Si cambias el dominio, la subruta, el idioma, los hosts de imagen o las exclusiones del sitemap, reinicia `npm run dev`: esos valores se leen al arrancar.

## 📦 Requisitos

- Node.js `>= 22.23.4`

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
en [THIRD-PARTY.es.md](THIRD-PARTY.es.md).
