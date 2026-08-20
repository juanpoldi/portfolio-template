# Reglas SEO y GEO del proyecto

Cómo funcionan el SEO, el Open Graph y los datos estructurados en este portfolio, y qué mantener al añadir contenido. Cubre tanto el SEO clásico como GEO (*Generative Engine Optimization*): que Google AI Overviews, ChatGPT o Perplexity entiendan de quién es el sitio y de qué habla.

**En una frase:** todas las páginas pasan por `Seo.astro`, que genera título, descripción, canonical, Open Graph, Twitter y Schema.org a partir del frontmatter y de `site.config.ts`; las URLs van **sin barra final**, las categorías son páginas reales, y el sitemap y el `robots.txt` se generan solos desde el dominio configurado.

---

## 1. Arquitectura de URLs

El sitio es estático y se sirve **sin barra final** (`trailingSlash: 'never'`).

| Tipo | URL | Origen |
|---|---|---|
| Home | `/` | `src/pages/index.astro` |
| Páginas | `/acerca-de`, `/servicios` | `src/content/pages/*.md` + envoltorio |
| Legales | `/legal/privacidad`, … | `src/content/pages/*.md` + envoltorio |
| Categorías | `/proyectos/producto` | `src/pages/proyectos/[categoria].astro` |
| Proyectos | `/proyectos/<slug>` | `src/content/projects/*.md` |
| Galería | `/componentes` | `src/pages/componentes.astro` (oculta) |

### Reglas

- **Nunca con barra final.** El canonical, el sitemap, el RSS y los enlaces internos coinciden en esto. Ninguna de las dos formas es mejor para Google; lo que penaliza es mezclarlas.
- El nombre del `.md` de un proyecto **es** su slug. Renombrarlo rompe la URL publicada.
- Las categorías viven bajo `/proyectos/` y sus identificadores son **nombres reservados** para los proyectos.
- El dominio se define en un único sitio: `url` de `site.config.ts`.

> **Limitación:** `url` debe ser un origen, sin subcarpeta. `https://midominio.com` sirve; `https://midominio.com/portfolio` no, porque las URLs se construyen desde la raíz del dominio y la subcarpeta se perdería.

---

## 2. De dónde salen los datos

Todo se genera en `src/components/Seo.astro`. `BaseLayout.astro` solo le pasa las props.

| Campo | Obligatorio | Origen | Uso |
|---|---|---|---|
| `title` | Sí | Frontmatter | Título visible y base del `<title>`. |
| `description` | Sí | Frontmatter | Meta description. |
| `seoTitle` | No | Frontmatter | Título alternativo solo para buscadores y redes. |
| `seoDescription` | No | Frontmatter | Descripción alternativa solo para buscadores. |
| `ogImage` | No | Frontmatter | Imagen al compartir. Idealmente 1200×630. |
| `cover` | Sí (proyectos) | Frontmatter | Portada; sirve de respaldo para `og:image`. |
| `coverAlt` | Sí (proyectos) | Frontmatter | Texto alternativo de la portada. |
| `date` | Sí (proyectos) | Frontmatter | `article:published_time` y `datePublished`. |
| `updated` | No | Frontmatter | `article:modified_time` y `dateModified`. |
| `category` | Sí (proyectos) | Frontmatter | `article:section` y breadcrumb. |
| `tags` | No | Frontmatter | `article:tag` y `keywords`. |
| `pageType` | No | Frontmatter | Tipo de Schema.org de la página. |
| `noindex` | No | Frontmatter | Saca la página del índice **y** del sitemap. |
| `nofollow` | No | Frontmatter | Impide que transmita autoridad a sus enlaces. |
| `sitemap` | No | Frontmatter | Equivalente heredado de `noindex`. Prefiere `noindex`. |

Lo que no depende de la página (nombre, rol, correo, redes, idioma, colores) sale de `site.config.ts`.

---

## 3. Cómo se resuelve cada etiqueta

| Etiqueta | Regla |
|---|---|
| `<title>` | `seoTitle` o `title`, más el sufijo `— <nombre>`, recortado a 60 caracteres. |
| `description` | `seoDescription` o `description`, recortada a 160. |
| `canonical` | Dominio + ruta, sin barra final. **Se omite** si la página es `noindex`. |
| `robots` | `index, follow`, o `noindex, follow` si `noindex: true` o `sitemap: false`. |
| `og:image` | `ogImage` → `cover` (proyectos) → `ogImage` de la configuración. |
| `og:image:alt` | `coverAlt` en proyectos; si no, la descripción. |
| `og:type` | `article` en proyectos, `website` en el resto. |
| `theme-color` | `themeColor` de la configuración, sincronizado con el tema activo. |

**Sobre el recorte.** Los límites viven en `seo.titleMaxLength` y `seo.descriptionMaxLength`. El recorte respeta las palabras: corta en el último espacio y añade `…`. Aun así es **silencioso**, así que no lo uses como red: escribe los textos a medida.

**Sobre las dimensiones de la imagen.** `og:image:width` y `og:image:height` solo se declaran cuando se conocen de verdad, es decir con la imagen por defecto (1200×630). Las portadas de proyecto son 4:3, y anunciarlas como 1200×630 sería mentirle al scraper. Por eso conviene definir un `ogImage` propio en los casos que quieras difundir.

---

## 4. Etiquetas que se generan

**Básicas:** `<title>`, `description`, `author`, `robots`, `theme-color` (claro y oscuro), `canonical`, favicon.

**Open Graph:** `og:type`, `og:locale`, `og:site_name`, `og:url`, `og:title`, `og:description`, `og:image`, `og:image:secure_url`, `og:image:alt` y, cuando procede, `og:image:type` y sus dimensiones.

**Artículos** (solo proyectos): `article:published_time`, `article:modified_time`, `article:section`, `article:tag` (uno por tag) y `article:author`.

**Twitter/X:** `summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`. Si alguna red de `socials` tiene `handle`, se añaden `twitter:site` y `twitter:creator`.

**Schema.org**, en un solo bloque JSON-LD con `@graph`:

| Esquema | Dónde | Contenido |
|---|---|---|
| `WebSite` | Todas | URL, nombre, idioma, editor |
| `Person` | Todas | Nombre, `jobTitle`, correo, avatar, ubicación y `sameAs` a tus redes |
| `CreativeWork` | Proyectos | Autor, fechas, categoría, keywords, imagen |
| `ProfilePage` | `/acerca-de` | Apunta a la `Person` |
| `CollectionPage` | Categorías | — |
| `WebPage` | Resto | O el `pageType` que declare la página |
| `BreadcrumbList` | Donde hay migas | Ruta completa hasta la página |

No se declara `SearchAction`: el sitio no tiene buscador, y anunciarlo sería describir algo que no existe.

---

## 5. Sitemap y robots.txt

Ambos se generan en cada build a partir del dominio de `site.config.ts`. No hay que mantenerlos a mano.

### Ocultar una URL

**Si tiene frontmatter** (proyectos y páginas), basta una línea:

```yaml
noindex: true
```

La página se sigue generando y es accesible por su URL, pero lleva `noindex, follow`, pierde el canonical y desaparece del sitemap.

**Si no tiene frontmatter** (`/componentes`, `/404`), añádela a la configuración:

```ts
seo: {
  excludeFromSitemap: ['/404', '/componentes'],
  robotsDisallow: ['/componentes'],
}
```

> Es una sola regla y hace las dos cosas a la vez. El filtro del sitemap lee los frontmatter al construir, así que marcar `noindex` no puede quedar a medias — antes ocurría justo eso: la etiqueta se ponía, pero la URL seguía apareciendo en el sitemap.

Los borradores (`draft: true`) también quedan fuera del sitemap, y además no generan página.

---

## 6. GEO: que los buscadores generativos te entiendan

**E-E-A-T.** El esquema `Person` declara quién eres (`name`, `jobTitle`, `description`), cómo contactarte y `sameAs` a tus perfiles, que es la señal que permite conectar el sitio con tu identidad en otras plataformas. Cada proyecto declara autoría y fechas de publicación y revisión.

Para que funcione, rellena `socials` en `site.config.ts`: sin `sameAs` no hay nada que enlazar.

**Entidades y semántica.** Las categorías son URLs reales con descripción propia, no filtros de JavaScript, así que pueden indexarse y citarse. Los breadcrumbs declaran la jerarquía en cada página. Los proyectos aportan `about` (categoría) y `keywords` (tags).

**Calidad.** HTML semántico (`<header>`, `<main>`, `<nav>`, `<article>`), un solo `<h1>` por página, `alt` descriptivo en todas las imágenes y contraste accesible en ambos temas.

---

## 7. Dónde está cada cosa

| Archivo | Responsabilidad |
|---|---|
| `site.config.ts` | Dominio, identidad, redes, idioma, límites SEO y exclusiones. |
| `src/components/Seo.astro` | Genera todas las etiquetas y el JSON-LD. |
| `src/layouts/BaseLayout.astro` | Incluye `<Seo>`, el idioma y el tema. |
| `src/content.config.ts` | Campos SEO admitidos en el frontmatter. |
| `astro.config.ts` | Dominio efectivo, `trailingSlash` y filtro del sitemap. |
| `src/pages/robots.txt.ts` | Genera el `robots.txt`. |
| `src/pages/rss.xml.js` | Genera el feed. |
| `src/components/Breadcrumb.astro` | Migas visibles (las del schema van aparte). |

---

## 8. Antes de publicar

- [ ] El `<title>` tiene sentido y no llega a 60 caracteres.
- [ ] La meta description es única y ronda los 150–160.
- [ ] `coverAlt` describe la imagen, no el proyecto.
- [ ] Si es un caso destacado, tiene `ogImage` propia de 1200×630.
- [ ] El canonical es absoluto y sin barra final.
- [ ] `npm run build` termina sin errores.
- [ ] La URL aparece en `dist/sitemap-0.xml` (o no, si es intencionado).
- [ ] El JSON-LD valida en [validator.schema.org](https://validator.schema.org/).
- [ ] No hay enlaces internos rotos.

Comprobación rápida sobre el build:

```bash
npm run build && grep -o '<title>[^<]*</title>' dist/index.html
```

---

## 9. Notas de despliegue

**Al publicar por primera vez.** Cambia `url` en `site.config.ts` al dominio real y reconstruye. Todo lo demás se ajusta solo. Después, da de alta el sitio en Google Search Console y envía `https://tudominio.com/sitemap-index.xml`.

**Previsualizaciones.** Netlify y Vercel generan un dominio distinto por rama. Para que los canonical apunten ahí en vez de a producción, define `PUBLIC_SITE_URL` en el entorno de la previsualización: tiene prioridad sobre `site.config.ts`.

**Si cambias el dominio o migras desde otro sitio**, necesitarás redirecciones 301 de las URLs antiguas a las nuevas. Astro no las ejecuta: las aplica el hosting, cada uno con su formato (`_redirects` en Netlify y Cloudflare, `vercel.json` en Vercel, `.htaccess` en Apache). Sin ellas se pierde el posicionamiento acumulado.

**Tras tocar `site.config.ts`**, reinicia `npm run dev` si has cambiado el dominio, los hosts de imagen o las exclusiones del sitemap: esos valores los lee `astro.config.ts` al arrancar y no se recargan en caliente.
