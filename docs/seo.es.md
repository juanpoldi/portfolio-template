# Reglas SEO y GEO del proyecto

[English](seo.md) · **Español**


Cómo funcionan el SEO, el Open Graph y los datos estructurados en este portfolio, y qué mantener al añadir contenido. Cubre tanto el SEO clásico como GEO (*Generative Engine Optimization*): que Google AI Overviews, ChatGPT o Perplexity entiendan de quién es el sitio y de qué habla.

**En una frase:** todas las páginas pasan por `Seo.astro`, que genera título, descripción, canonical, Open Graph, Twitter y Schema.org a partir del frontmatter y de `site.config.ts`; las URLs van **sin barra final** y son planas, y el sitemap y el `robots.txt` se generan solos desde el dominio configurado.

---

## 1. Arquitectura de URLs

El sitio es estático y se sirve **sin barra final** (`trailingSlash: 'never'`).

| Tipo | URL | Origen |
|---|---|---|
| Home | `/` | `src/pages/index.astro` |
| Páginas | `/about`, `/services` | `src/content/pages/<idioma>/*.md` + envoltorio |
| Legales | `/legal/privacy`, … | `src/content/pages/<idioma>/*.md` + envoltorio |
| Proyectos | `/projects/<slug>` | `src/content/projects/<idioma>/*.md` |

Las categorías **no** tienen URL propia: son un filtro de la home, expresado como fragmento (`/#category-2`). Los fragmentos no se indexan por separado, así que la señal temática la llevan el `ItemList` de la home y el `about` de cada proyecto (ver §6).

### Reglas

- **Nunca con barra final.** El canonical, el sitemap, el RSS y los enlaces internos coinciden en esto. Ninguna de las dos formas es mejor para Google; lo que penaliza es mezclarlas.
- El nombre del `.md` de un proyecto es su slug, salvo que declare uno propio con `slug:` en el frontmatter. Cambiar cualquiera de los dos rompe la URL publicada.
- Los proyectos pueden organizarse en subcarpetas (`2026/mi-proyecto.md`), pero la URL sigue siendo plana: `/projects/mi-proyecto`. Si dos proyectos resuelven al mismo slug, el build desambigua el segundo con un sufijo (`-2`) y avisa por consola.
- El dominio se define en un único sitio: `url` de `site.config.ts`.

> **Limitación:** `url` debe ser un origen, sin subcarpeta. `https://midominio.com` sirve; `https://midominio.com/portfolio` no, porque las URLs se construyen desde la raíz del dominio y la subcarpeta se perdería.

---

## 2. De dónde salen los datos

Todo se genera en `src/components/Seo.astro`. `BaseLayout.astro` solo le pasa las props.

| Campo | Obligatorio | Origen | Uso |
|---|---|---|---|
| `title` | Sí | Frontmatter | Título visible y base del `<title>`. La home es la excepción: usa `siteName` de la configuración. |
| `description` | Sí | Frontmatter | Meta description. |
| `seoTitle` | No | Frontmatter | Título alternativo solo para buscadores y redes. |
| `seoDescription` | No | Frontmatter | Descripción alternativa solo para buscadores. |
| `ogImage` | No | Frontmatter | Imagen al compartir. Idealmente 1200×630. |
| `cover` | No | Frontmatter | Portada; sirve de respaldo para `og:image`. Sin ella se pinta un marcador. |
| `coverAlt` | Sí, si hay `cover` | Frontmatter | Texto alternativo de la portada. |
| `date` | Sí (proyectos) | Frontmatter | `article:published_time` y `datePublished`. |
| `updated` | No | Frontmatter | `article:modified_time` y `dateModified`. |
| `category` | Sí (proyectos) | Frontmatter | `article:section` y breadcrumb. |
| `tags` | No | Frontmatter | `article:tag` y `keywords`. |
| `slug` | No | Frontmatter | Slug de la URL. Por defecto, el nombre del archivo. |
| `pageType` | No | Frontmatter | Tipo de Schema.org de la página. |
| `noindex` | No | Frontmatter | Saca la página del índice **y** del sitemap. |
| `nofollow` | No | Frontmatter | Impide que transmita autoridad a sus enlaces. |
| `sitemap` | No | Frontmatter | Equivalente heredado de `noindex`. Prefiere `noindex`. |

Lo que no depende de la página (nombre, rol, correo, redes, idioma, colores) sale de `site.config.ts`.

**El nombre del portfolio** vive en `siteName`. Es el título de la home, el sufijo del resto de páginas, el `og:site_name`, el `name` del `WebSite` de Schema.org, el nombre del manifiesto y el título del RSS: una sola marca repetida en todas las señales, que es lo que permite a buscadores y modelos identificar el sitio. Es distinto de `name`, que es la persona y alimenta `author` y la `Person` de los datos estructurados.

---

## 3. Cómo se resuelve cada etiqueta

| Etiqueta | Regla |
|---|---|
| `<title>` | `seoTitle` o `title`, más el sufijo `- <nombre del portfolio>`, recortado a 60 caracteres. El sufijo se omite si el título ya contiene ese nombre, que es lo que deja la home solo con el nombre del portfolio. |
| `description` | `seoDescription` o `description`, recortada a 160. |
| `canonical` | Dominio + ruta, sin barra final. **Se omite** si la página es `noindex`. |
| `robots` | `index, follow`, o `noindex, follow` si `noindex: true` o `sitemap: false`. |
| `og:image` | `ogImage` → `cover` (proyectos) → `ogImage` de la configuración. |
| `og:image:alt` | `coverAlt` en proyectos; si no, la descripción. |
| `og:type` | `article` en proyectos, `website` en el resto. |
| `theme-color` | `themeColor` de la configuración, sincronizado con el tema activo. |
| favicon e iconos | Generados en cada compilación a partir de `avatar` (o de `icon`, si lo defines): PNG de 32 px para la pestaña, 180 px para iOS, y 192 y 512 px para el manifiesto. No hay archivos que sustituir en `public/`. |
| `manifest` | `/site.webmanifest`, generado por `src/pages/site.webmanifest.ts`: nombre del portfolio, descripción, colores del tema e iconos. Es lo que lee Android al añadir el sitio a la pantalla de inicio. |

**Sobre el recorte.** Los límites viven en `seo.titleMaxLength` y `seo.descriptionMaxLength`. El recorte respeta las palabras: corta en el último espacio y añade `…`. Aun así es **silencioso**, así que no lo uses como red: escribe los textos a medida.

**Sobre las dimensiones de la imagen.** `og:image:width` y `og:image:height` solo se declaran cuando se conocen de verdad, es decir con la imagen por defecto (1200×630). Las portadas de proyecto son 4:3, y anunciarlas como 1200×630 sería mentirle al scraper. Por eso conviene definir un `ogImage` propio en los proyectos que quieras difundir.

---

## 4. Etiquetas que se generan

**Básicas:** `<title>`, `description`, `author`, `robots`, `theme-color` (claro y oscuro), `canonical`, `icon` (32 px), `apple-touch-icon` (180 px) y `manifest`.

**Open Graph:** `og:type`, `og:locale`, `og:site_name`, `og:url`, `og:title`, `og:description`, `og:image`, `og:image:secure_url`, `og:image:alt` y, cuando procede, `og:image:type` y sus dimensiones.

**Artículos** (solo proyectos): `article:published_time`, `article:modified_time`, `article:section`, `article:tag` (uno por tag) y `article:author`.

**Twitter/X:** `summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`. Si alguna red de `socials` tiene `handle`, se añaden `twitter:site` y `twitter:creator`.

**Schema.org**, en un solo bloque JSON-LD con `@graph`:

| Esquema | Dónde | Contenido |
|---|---|---|
| `WebSite` | Todas | URL, nombre del portfolio (`siteName`), idioma, editor |
| `Person` | Todas | Nombre, `jobTitle`, correo, avatar, ubicación y `sameAs` a tus redes |
| `CreativeWork` | Proyectos | Autor, fechas, categoría, keywords, imagen |
| `ProfilePage` | `/about` | Apunta a la `Person` |
| `CollectionPage` | Home | Es el índice del portfolio |
| `ItemList` | Home | Los proyectos publicados, con su URL y su tema |
| `WebPage` | Resto | O el `pageType` que declare la página |
| `BreadcrumbList` | Donde hay migas | Ruta completa hasta la página |

No se declara `SearchAction`: el sitio no tiene buscador, y anunciarlo sería describir algo que no existe.

---

## 5. Sitemap y robots.txt

Ambos se generan en cada build a partir del dominio (`url`) y de la subruta (`basePath`) de `site.config.ts`. No hay que mantenerlos a mano.

> **Si publicas en una subcarpeta**, el `robots.txt` se genera con la subruta en el `Allow:` y en los `Disallow:`, pero los rastreadores solo leen `robots.txt` en la raíz del dominio: en `https://midominio.com/portfolio/robots.txt` el archivo existe y nadie lo consulta. Para controlar el rastreo de verdad hay que publicarlo en la raíz, que suele estar fuera de tu alcance si el dominio es compartido. El sitemap y los canonical sí llevan la subruta y funcionan con normalidad.

### Ocultar una URL

**Si tiene frontmatter** (proyectos y páginas), basta una línea:

```yaml
noindex: true
```

La página se sigue generando y es accesible por su URL, pero lleva `noindex, follow`, pierde el canonical y desaparece del sitemap.

**Si no tiene frontmatter** (`/404`), añádela a la configuración:

```ts
seo: {
  excludeFromSitemap: ['/404'],
  robotsDisallow: [],
}
```

> Es una sola regla y hace las dos cosas a la vez. El filtro del sitemap lee los frontmatter al construir, así que marcar `noindex` no puede quedar a medias — antes ocurría justo eso: la etiqueta se ponía, pero la URL seguía apareciendo en el sitemap.

Los borradores (`draft: true`) también quedan fuera del sitemap, y además no generan página.

---

## 6. GEO: que los buscadores generativos te entiendan

**E-E-A-T.** El esquema `Person` declara quién eres (`name`, `jobTitle`, `description`), cómo contactarte y `sameAs` a tus perfiles, que es la señal que permite conectar el sitio con tu identidad en otras plataformas. Cada proyecto declara autoría y fechas de publicación y revisión.

Para que funcione, rellena `socials` en `site.config.ts`: sin `sameAs` no hay nada que enlazar.

**Un solo nombre.** El portfolio se presenta con el mismo nombre (`siteName`) en el `<title>`, el `og:title`, el `og:site_name`, el `WebSite` de Schema.org, el manifiesto y el RSS. Un motor generativo reconoce una entidad por repetición coherente: si cada canal la llama de una forma —o si el nombre viene mezclado con un descriptor— la señal se diluye. Por eso el título de la home es el nombre a secas, sin sufijo ni añadidos, y el resto de páginas lo llevan al final: `Page 1 - Your Name`.

**Entidades y semántica.** La home declara un `ItemList` con todos los proyectos publicados: su título, su URL y su tema (`about`). Es un índice legible por máquina de todo el portfolio, y hace el trabajo que antes repartían las páginas de categoría — con la ventaja de que un motor generativo lo lee de una sola pasada. Cada proyecto aporta además su propio `about` (categoría) y `keywords` (tags), y los breadcrumbs declaran la jerarquía `Inicio > Proyecto`.

> Los filtros de la home son fragmentos (`/#category-2`) y Google los normaliza: no son URLs indexables ni deben declararse como tales. Por eso el breadcrumb tiene dos niveles y no tres — el visible y el del `BreadcrumbList` coinciden, que es lo que pide Google.

**Calidad.** HTML semántico (`<header>`, `<main>`, `<nav>`, `<article>`), un solo `<h1>` por página, `alt` descriptivo en todas las imágenes y contraste accesible en ambos temas.

---

## 7. Dónde está cada cosa

| Archivo | Responsabilidad |
|---|---|
| `site.config.ts` | Dominio, identidad (`siteName` para el portfolio, `name` para la persona), redes, idioma, límites SEO y exclusiones. |
| `src/components/Seo.astro` | Genera todas las etiquetas y el JSON-LD. |
| `src/layouts/BaseLayout.astro` | Incluye `<Seo>`, el idioma y el tema. |
| `src/content.config.ts` | Campos SEO admitidos en el frontmatter. |
| `src/lib/slug.ts` | Resuelve el slug de cada contenido y desambigua colisiones. |
| `src/lib/projects.ts` | Única fuente de la URL de un proyecto. |
| `src/lib/brand.ts` | Resuelve el avatar y genera los tamaños del icono. |
| `src/components/Favicon.astro` | Enlaces al favicon, al icono de iOS y al manifiesto. |
| `src/pages/site.webmanifest.ts` | Genera el manifiesto. |
| `astro.config.ts` | Dominio efectivo, `trailingSlash` y filtro del sitemap. |
| `src/pages/robots.txt.ts` | Genera el `robots.txt`. |
| `src/pages/rss.xml.js` | Genera el feed. |
| `src/components/Breadcrumb.astro` | Migas visibles (las del schema van aparte). |

---

## 8. Antes de publicar

- [ ] El `<title>` tiene sentido y no llega a 60 caracteres, contando el sufijo ` - <nombre del portfolio>`.
- [ ] La meta description es única y ronda los 150–160.
- [ ] `coverAlt` describe la imagen, no el proyecto.
- [ ] Si es un proyecto destacado, tiene `ogImage` propia de 1200×630.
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

**Previsualizaciones.** Netlify y Vercel generan un dominio distinto por rama. Para que los canonical apunten ahí en vez de a producción, define `PUBLIC_SITE_URL` en el entorno de la previsualización: tiene prioridad sobre `site.config.ts`. Si la previsualización además cuelga de una subcarpeta, `PUBLIC_BASE_PATH` hace lo mismo con `basePath`. Las dos permiten publicar la misma rama en otro sitio sin tocar el repositorio.

**Si cambias el dominio o migras desde otro sitio**, necesitarás redirecciones 301 de las URLs antiguas a las nuevas. Astro no las ejecuta: las aplica el hosting, cada uno con su formato (`_redirects` en Netlify y Cloudflare, `vercel.json` en Vercel, `.htaccess` en Apache). Sin ellas se pierde el posicionamiento acumulado.

**Tras tocar `site.config.ts`**, reinicia `npm run dev` si has cambiado el dominio, la subruta, el idioma, los hosts de imagen o las exclusiones del sitemap: esos valores los lee `astro.config.ts` al arrancar y no se recargan en caliente.
