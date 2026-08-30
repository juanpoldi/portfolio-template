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
| [guia-componentes/](guia-componentes/index.html) | Guía visual del sistema de diseño: ábrela con doble clic. |

## ✨ Características

- **Astro 7** con salida estática (`output: 'static'`).
- **Configuración en un solo archivo**: dominio, identidad, navegación, textos del hero y ajustes SEO.
- **Casos de estudio** como Markdown tipado, filtrables por categoría desde la portada.
- **Páginas de contenido** (acerca de, servicios y legales) también en Markdown.
- **Modo claro/oscuro** mediante design tokens (`src/styles/tokens.css`).
- **SEO y GEO**: Open Graph completo, Twitter Cards y datos estructurados (`Person`, `CreativeWork`, `BreadcrumbList`).
- **RSS**, **sitemap** y **robots.txt** generados a partir del dominio configurado.
- **Guía visual** de los tokens y los componentes, en HTML estático aparte del sitio.
- **Iconos** vía `astro-icon` + Phosphor Icons.
- **Tipografía** Geist Variable autoalojada.

## 🗂️ Estructura

```text
/
├── site.config.ts          # ← El archivo que editas al clonar
├── guia-componentes/       # Guía visual del sistema de diseño (ábrela en el navegador)
├── astro.config.ts         # Lee el dominio de site.config.ts
├── PERSONALIZAR.md         # Formulario de personalización
├── docs/                   # Guías de contenido y SEO
├── public/                 # Fuentes e imagen OG
└── src/
    ├── assets/             # Tus imágenes: avatar, hero, portadas
    ├── components/         # Header, Hero, ProjectCard, Seo, SocialLinks…
    ├── content/
    │   ├── projects/       # Casos de estudio
    │   └── pages/          # Acerca de, servicios, legales
    ├── content.config.ts   # Esquemas del frontmatter
    ├── layouts/
    ├── lib/                # Slugs, URLs de proyecto e iconos del sitio
    ├── pages/
    │   ├── index.astro            # Portada y filtro por categoría
    │   ├── proyectos/
    │   │   └── [slug].astro       # Detalle de proyecto
    │   ├── legal/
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

## 🎨 Guía de componentes

`guia-componentes/index.html` es el catálogo del sistema de diseño: los tokens de color, tipografía, espaciado, radios e iconos, y cada componente con sus props, un ejemplo de uso y una previsualización en vivo. Se abre con doble clic —sin compilar, sin servidor y sin conexión— y no forma parte del sitio publicado: Astro ni lo mira.

Es HTML, CSS y JS a mano, y su contenido es **copia** del de los componentes reales. Nada lo sincroniza solo: al cambiar un componente o un token, refleja el cambio también ahí.

## ⚙️ Configuración

Todo vive en **`site.config.ts`**: dominio, idioma, identidad, contacto, imágenes, navegación, redes sociales, textos del hero, categorías y ajustes SEO.

El proyecto no está atado a ningún dominio. Pon el tuyo en `url` y de ahí se derivan el canonical, el Open Graph, el sitemap, el RSS y el `robots.txt`; no hay URLs escritas a mano en el código. Los formatos admitidos, qué hacer si aún no lo tienes y `PUBLIC_SITE_URL` para previsualizaciones están en [PERSONALIZAR.md](PERSONALIZAR.md#tu-dominio).

> Si cambias el dominio, los hosts de imagen o las exclusiones del sitemap, reinicia `npm run dev`: esos valores se leen al arrancar.

## 📦 Requisitos

- Node.js `>= 22.12.0`

## 📄 Licencia

[Portfolio UX Community License v1.0](LICENSE.md) — gratuita, con el código a la vista.

**Puedes**, sin pedir permiso ni pagar nada:

- Publicar tu portfolio con ella y **cobrar por tu trabajo**.
- Construir con ella el sitio de un cliente y facturárselo.
- Cambiar lo que quieras: colores, tipografía, componentes, estructura.
- Publicar en abierto el repositorio de *tu* sitio ya personalizado.

**No puedes**:

- Redistribuir o revender la plantilla como plantilla, tema o kit de inicio.
- Quitar el crédito del pie (`showCredit` en `site.config.ts`). Desactivarlo
  requiere una licencia Pro.

El resumen es orientativo; lo que obliga es el [texto de la licencia](LICENSE.md).
Las dependencias, los iconos y la tipografía tienen sus propias licencias, todas
compatibles con el uso comercial: están en [THIRD-PARTY.md](THIRD-PARTY.md).
