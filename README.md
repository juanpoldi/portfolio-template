# Portfolio UX

Portfolio personal de diseño UX construido con [Astro](https://astro.build). Sitio estático, accesible y orientado a contenido, con casos de estudio gestionados como colecciones de Markdown, modo claro/oscuro y SEO listo para producción.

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
| [docs/proyectos.md](docs/proyectos.md) | Publicar un caso de estudio. |
| [docs/paginas.md](docs/paginas.md) | Crear o editar páginas estáticas. |
| [docs/seo.md](docs/seo.md) | Cómo funciona el SEO de cada URL. |

## ✨ Características

- **Astro 7** con salida estática (`output: 'static'`).
- **Configuración en un solo archivo**: dominio, identidad, navegación, textos del hero y ajustes SEO.
- **Casos de estudio** como Markdown tipado, filtrables por categoría desde la portada.
- **Páginas de contenido** (acerca de, servicios y legales) también en Markdown.
- **Modo claro/oscuro** mediante design tokens (`src/styles/tokens.css`).
- **SEO y GEO**: Open Graph completo, Twitter Cards y datos estructurados (`Person`, `CreativeWork`, `BreadcrumbList`).
- **RSS**, **sitemap** y **robots.txt** generados a partir del dominio configurado.
- **Iconos** vía `astro-icon` + Phosphor Icons.
- **Tipografía** Inter Variable autoalojada.

## 🗂️ Estructura

```text
/
├── site.config.ts          # ← El archivo que editas al clonar
├── astro.config.ts         # Lee el dominio de site.config.ts
├── PERSONALIZAR.md         # Formulario de personalización
├── docs/                   # Guías de contenido y SEO
├── public/                 # Fuentes, favicon, imagen OG
└── src/
    ├── components/         # Header, Hero, ProjectCard, Seo, SocialLinks…
    ├── content/
    │   ├── projects/       # Casos de estudio
    │   └── pages/          # Acerca de, servicios, legales
    ├── content.config.ts   # Esquemas del frontmatter
    ├── layouts/
    ├── lib/                # Resolución de slugs y URLs de proyecto
    ├── pages/
    │   ├── index.astro            # Portada y filtro por categoría
    │   ├── proyectos/
    │   │   └── [slug].astro       # Detalle de proyecto
    │   ├── legal/
    │   ├── componentes.astro      # Galería de componentes (oculta)
    │   ├── rss.xml.js
    │   └── robots.txt.ts
    └── styles/
```

## 📝 Añadir un caso de estudio

Crea un Markdown en `src/content/projects/`. El nombre del archivo es la URL, salvo que declares un `slug` propio.

```markdown
---
title: Rediseño del checkout
description: Cómo redujimos el abandono del carrito un 23 %.
category: producto          # producto | investigacion | sistemas
cover: /images/portada.jpg
coverAlt: Persona comprando desde el móvil
date: 2026-01-15
tags: [checkout, ecommerce]
---

Contenido del caso de estudio…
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

Al publicar, cambia `url` por tu dominio real. De ahí se derivan el canonical, el Open Graph, el sitemap, el RSS y el `robots.txt`.

> Si cambias el dominio, los hosts de imagen o las exclusiones del sitemap, reinicia `npm run dev`: esos valores se leen al arrancar.

## 📦 Requisitos

- Node.js `>= 22.12.0`

## 📄 Licencia

Proyecto personal. Todos los derechos reservados.
