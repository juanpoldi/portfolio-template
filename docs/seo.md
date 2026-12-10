# Project SEO and GEO rules

**English** · [Español](#espanol)

How SEO, Open Graph and structured data work in this portfolio, and what to keep in mind when you add content. It covers both classic SEO and GEO (*Generative Engine Optimization*): making sure Google AI Overviews, ChatGPT or Perplexity understand who the site belongs to and what it is about.

**In one sentence:** every page goes through `Seo.astro`, which generates the title, description, canonical, Open Graph, Twitter and Schema.org from the frontmatter and from `site.config.ts`; URLs have **no trailing slash** and are flat, and the sitemap and `robots.txt` are generated automatically from the configured domain.

---

## 1. URL architecture

The site is static and served **without a trailing slash** (`trailingSlash: 'never'`).

| Type | URL | Source |
|---|---|---|
| Home | `/` | `src/pages/index.astro` |
| Pages | `/about`, `/services` | `src/content/pages/<language>/*.md` + wrapper |
| Legal | `/legal/privacy`, … | `src/content/pages/<language>/*.md` + wrapper |
| Projects | `/projects/<slug>` | `src/content/projects/<language>/*.md` |

Categories do **not** have their own URL: they are a filter on the home page, expressed as a fragment (`/#category-2`). Fragments are not indexed separately, so the topical signal is carried by the home page's `ItemList` and by each project's `about` (see §6).

### Rules

- **Never with a trailing slash.** The canonical, the sitemap, the RSS feed and internal links all agree on this. Neither form is better for Google; what hurts you is mixing them.
- A project's `.md` filename is its slug, unless it declares its own with `slug:` in the frontmatter. Changing either one breaks the published URL.
- Projects can be organized in subfolders (`2026/my-project.md`), but the URL stays flat: `/projects/my-project`. If two projects resolve to the same slug, the build disambiguates the second one with a suffix (`-2`) and warns in the console.
- The domain is defined in a single place: `url` in `site.config.ts`.

> **Limitation:** `url` must be an origin, with no subfolder. `https://mydomain.com` works; `https://mydomain.com/portfolio` doesn't, because URLs are built from the domain root and the subfolder would be lost.

---

## 2. Where the data comes from

Everything is generated in `src/components/Seo.astro`. `BaseLayout.astro` only passes it the props.

| Field | Required | Source | Use |
|---|---|---|---|
| `title` | Yes | Frontmatter | Visible title and base of the `<title>`. The home page is the exception: it uses `siteName` from the configuration. |
| `description` | Yes | Frontmatter | Meta description. |
| `seoTitle` | No | Frontmatter | Alternative title for search engines and social networks only. |
| `seoDescription` | No | Frontmatter | Alternative description for search engines only. |
| `ogImage` | No | Frontmatter | Image used when sharing. Ideally 1200×630. |
| `cover` | No | Frontmatter | Cover image; serves as a fallback for `og:image`. Without it, a placeholder is drawn. |
| `coverAlt` | Yes, if there is a `cover` | Frontmatter | Alt text for the cover. |
| `date` | Yes (projects) | Frontmatter | `article:published_time` and `datePublished`. |
| `updated` | No | Frontmatter | `article:modified_time` and `dateModified`. |
| `category` | Yes (projects) | Frontmatter | `article:section` and breadcrumb. |
| `tags` | No | Frontmatter | `article:tag` and `keywords`. |
| `slug` | No | Frontmatter | URL slug. Defaults to the filename. |
| `pageType` | No | Frontmatter | Schema.org type of the page. |
| `noindex` | No | Frontmatter | Removes the page from the index **and** from the sitemap. |
| `nofollow` | No | Frontmatter | Stops it from passing authority to its links. |
| `sitemap` | No | Frontmatter | Legacy equivalent of `noindex`. Prefer `noindex`. |

Anything that doesn't depend on the page (name, role, email, social networks, language, colors) comes from `site.config.ts`.

**The portfolio's name** lives in `siteName`. It is the home page title, the suffix of every other page, the `og:site_name`, the `name` of the Schema.org `WebSite`, the manifest name and the RSS title: a single brand repeated across every signal, which is what lets search engines and models identify the site. It is different from `name`, which is the person and feeds `author` and the structured data's `Person`.

---

## 3. How each tag is resolved

| Tag | Rule |
|---|---|
| `<title>` | `seoTitle` or `title`, plus the suffix `- <portfolio name>`, trimmed to 60 characters. The suffix is omitted if the title already contains that name, which is what leaves the home page with just the portfolio name. |
| `description` | `seoDescription` or `description`, trimmed to 160. |
| `canonical` | Domain + path, no trailing slash. **Omitted** if the page is `noindex`. |
| `robots` | `index, follow`, or `noindex, follow` if `noindex: true` or `sitemap: false`. |
| `og:image` | `ogImage` → `cover` (projects) → `ogImage` from the configuration. |
| `og:image:alt` | `coverAlt` on projects; otherwise, the description. |
| `og:type` | `article` on projects, `website` everywhere else. |
| `theme-color` | `themeColor` from the configuration, synced with the active theme. |
| favicon and icons | Generated on every build from `avatar` (or from `icon`, if you define it): 32 px PNG for the tab, 180 px for iOS, and 192 and 512 px for the manifest. There are no files to replace in `public/`. |
| `manifest` | `/site.webmanifest`, generated by `src/pages/site.webmanifest.ts`: portfolio name, description, theme colors and icons. It's what Android reads when you add the site to the home screen. |

**About trimming.** The limits live in `seo.titleMaxLength` and `seo.descriptionMaxLength`. Trimming respects words: it cuts at the last space and adds `…`. Even so, it is **silent**, so don't rely on it as a safety net: write your texts to fit.

**About image dimensions.** `og:image:width` and `og:image:height` are only declared when they are actually known, that is, with the default image (1200×630). Project covers are 4:3, and announcing them as 1200×630 would be lying to the scraper. That's why it's a good idea to define your own `ogImage` on the projects you want to share widely.

---

## 4. Generated tags

**Basic:** `<title>`, `description`, `author`, `robots`, `theme-color` (light and dark), `canonical`, `icon` (32 px), `apple-touch-icon` (180 px) and `manifest`.

**Open Graph:** `og:type`, `og:locale`, `og:site_name`, `og:url`, `og:title`, `og:description`, `og:image`, `og:image:secure_url`, `og:image:alt` and, when applicable, `og:image:type` and its dimensions.

**Articles** (projects only): `article:published_time`, `article:modified_time`, `article:section`, `article:tag` (one per tag) and `article:author`.

**Twitter/X:** `summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`. If any network in `socials` has a `handle`, `twitter:site` and `twitter:creator` are added.

**Schema.org**, in a single JSON-LD block with `@graph`:

| Schema | Where | Content |
|---|---|---|
| `WebSite` | All | URL, portfolio name (`siteName`), language, publisher |
| `Person` | All | Name, `jobTitle`, email, avatar, location and `sameAs` to your social profiles |
| `CreativeWork` | Projects | Author, dates, category, keywords, image |
| `ProfilePage` | `/about` | Points to the `Person` |
| `CollectionPage` | Home | It's the portfolio index |
| `ItemList` | Home | Published projects, with their URL and topic |
| `WebPage` | Others | Or the `pageType` the page declares |
| `BreadcrumbList` | Where there are breadcrumbs | Full path to the page |

No `SearchAction` is declared: the site has no search, and announcing one would describe something that doesn't exist.

---

## 5. Sitemap and robots.txt

Both are generated on every build from the domain (`url`) and the base path (`basePath`) in `site.config.ts`. You don't need to maintain them by hand.

> **If you publish in a subfolder**, `robots.txt` is generated with the base path in `Allow:` and in the `Disallow:` lines, but crawlers only read `robots.txt` at the domain root: at `https://mydomain.com/portfolio/robots.txt` the file exists and nobody checks it. To actually control crawling, you have to publish it at the root, which is usually out of your reach if the domain is shared. The sitemap and canonicals do include the base path and work normally.

### Hiding a URL

**If it has frontmatter** (projects and pages), one line is enough:

```yaml
noindex: true
```

The page is still generated and reachable by its URL, but it carries `noindex, follow`, loses its canonical and disappears from the sitemap.

**If it has no frontmatter** (`/404`), add it to the configuration:

```ts
seo: {
  excludeFromSitemap: ['/404'],
  robotsDisallow: [],
}
```

> It's a single rule that does both things at once. The sitemap filter reads the frontmatter at build time, so marking `noindex` can't end up half-done — which is exactly what used to happen: the tag was set, but the URL still showed up in the sitemap.

Drafts (`draft: true`) are also left out of the sitemap, and they don't generate a page either.

---

## 6. GEO: helping generative search engines understand you

**E-E-A-T.** The `Person` schema declares who you are (`name`, `jobTitle`, `description`), how to contact you and `sameAs` to your profiles, which is the signal that connects the site to your identity on other platforms. Each project declares authorship and its publication and revision dates.

For this to work, fill in `socials` in `site.config.ts`: without `sameAs` there is nothing to link.

**One name.** The portfolio presents itself with the same name (`siteName`) in the `<title>`, the `og:title`, the `og:site_name`, the Schema.org `WebSite`, the manifest and the RSS feed. A generative engine recognizes an entity through consistent repetition: if each channel calls it something different —or if the name is mixed with a descriptor— the signal gets diluted. That's why the home page title is the bare name, with no suffix or additions, and every other page carries it at the end: `Page 1 - Your Name`.

**Entities and semantics.** The home page declares an `ItemList` with all published projects: their title, their URL and their topic (`about`). It's a machine-readable index of the whole portfolio, and it does the job that category pages used to split between them — with the advantage that a generative engine reads it in a single pass. Each project also contributes its own `about` (category) and `keywords` (tags), and the breadcrumbs declare the `Home > Project` hierarchy.

> The home page filters are fragments (`/#category-2`) and Google normalizes them: they are not indexable URLs and must not be declared as such. That's why the breadcrumb has two levels and not three — the visible one and the `BreadcrumbList` match, which is what Google asks for.

**Quality.** Semantic HTML (`<header>`, `<main>`, `<nav>`, `<article>`), a single `<h1>` per page, descriptive `alt` on every image and accessible contrast in both themes.

---

## 7. Where everything lives

| File | Responsibility |
|---|---|
| `site.config.ts` | Domain, identity (`siteName` for the portfolio, `name` for the person), social networks, language, SEO limits and exclusions. |
| `src/components/Seo.astro` | Generates every tag and the JSON-LD. |
| `src/layouts/BaseLayout.astro` | Includes `<Seo>`, the language and the theme. |
| `src/content.config.ts` | SEO fields allowed in the frontmatter. |
| `src/lib/slug.ts` | Resolves each content item's slug and disambiguates collisions. |
| `src/lib/projects.ts` | Single source of a project's URL. |
| `src/lib/brand.ts` | Resolves the avatar and generates the icon sizes. |
| `src/components/Favicon.astro` | Links to the favicon, the iOS icon and the manifest. |
| `src/pages/site.webmanifest.ts` | Generates the manifest. |
| `astro.config.ts` | Effective domain, `trailingSlash` and sitemap filter. |
| `src/pages/robots.txt.ts` | Generates `robots.txt`. |
| `src/pages/rss.xml.js` | Generates the feed. |
| `src/components/Breadcrumb.astro` | Visible breadcrumbs (the schema ones are separate). |

---

## 8. Before publishing

- [ ] The `<title>` makes sense and stays under 60 characters, counting the suffix ` - <portfolio name>`.
- [ ] The meta description is unique and around 150–160.
- [ ] `coverAlt` describes the image, not the project.
- [ ] If it's a featured project, it has its own 1200×630 `ogImage`.
- [ ] The canonical is absolute and has no trailing slash.
- [ ] `npm run build` finishes without errors.
- [ ] The URL appears in `dist/sitemap-0.xml` (or doesn't, if that's intended).
- [ ] The JSON-LD validates at [validator.schema.org](https://validator.schema.org/).
- [ ] There are no broken internal links.

Quick check on the build:

```bash
npm run build && grep -o '<title>[^<]*</title>' dist/index.html
```

---

## 9. Deployment notes

**When you publish for the first time.** Change `url` in `site.config.ts` to the real domain and rebuild. Everything else adjusts itself. Then add the site to Google Search Console and submit `https://yourdomain.com/sitemap-index.xml`.

**Previews.** Netlify and Vercel generate a different domain per branch. To make canonicals point there instead of to production, set `PUBLIC_SITE_URL` in the preview environment: it takes priority over `site.config.ts`. If the preview also lives in a subfolder, `PUBLIC_BASE_PATH` does the same for `basePath`. Both let you publish the same branch somewhere else without touching the repository.

**If you change the domain or migrate from another site**, you'll need 301 redirects from the old URLs to the new ones. Astro doesn't run them: your hosting applies them, each with its own format (`_redirects` on Netlify and Cloudflare, `vercel.json` on Vercel, `.htaccess` on Apache). Without them you lose the ranking you've built up.

**After editing `site.config.ts`**, restart `npm run dev` if you changed the domain, the base path, the language, the image hosts or the sitemap exclusions: `astro.config.ts` reads those values at startup and they aren't hot-reloaded.

---

<a id="espanol"></a>

# Reglas SEO y GEO del proyecto

**Español** · [English](#project-seo-and-geo-rules)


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
