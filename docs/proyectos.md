# Publish a project

**English** · [Español](#espanol)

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

---

<a id="espanol"></a>

# Publicar un proyecto

**Español** · [English](#publish-a-project)

Un proyecto es un archivo Markdown en la carpeta de tu idioma: `src/content/projects/en/` o `src/content/projects/es/`, según `lang` en `site.config.ts`. Puedes tener tantos como quieras. No hay que tocar ningún `.astro`: la página, la URL, la entrada del RSS y la del sitemap se generan solas.

---

## 1. Crea el archivo

```
src/content/projects/es/mi-proyecto.md
```

**El nombre del archivo es la URL.** `mi-proyecto.md` se publica en `/projects/mi-proyecto`. Si lo renombras después de publicarlo, la URL antigua deja de existir y pierdes su posicionamiento.

Usa minúsculas, guiones y sin acentos: `identidad-festival.md`, no `Identidad Festival.md`.

### Subcarpetas

Puedes organizar los proyectos por año o por cliente sin que cambie la URL:

```
src/content/projects/es/2026/mi-proyecto.md   →  /projects/mi-proyecto
```

La URL es siempre plana. La carpeta es solo para tu orden interno.

### Si dos proyectos coinciden en el slug

El build no genera dos veces la misma URL: el segundo recibe un sufijo y avisa por consola.

```
[slug] "2026/mi-proyecto" resuelve al slug "mi-proyecto", que ya usa "mi-proyecto". Se publica como "mi-proyecto-2".
```

El que gana el slug base es el menos anidado, así que archivar un proyecto viejo en una subcarpeta nunca le quita la URL a uno que ya está publicado en la raíz.

> Es una red de seguridad, no una forma de nombrar. Una URL acabada en `-2` no le dice nada a nadie, y si más tarde renombras el archivo que se quedó con el slug base, el sufijo salta a otro proyecto y su URL cambia. Cuando veas el aviso, elige un nombre distinto o declara un `slug` propio.

---

## 2. Escribe el frontmatter

### Campos obligatorios

```yaml
---
title: Identidad visual para un festival
description: Logotipo, cartelería y piezas para redes de la edición 2026 de un festival de música.
category: category-1
cover: src/assets/festival-portada.jpg
coverAlt: Carteles del festival pegados en una pared de ladrillo
date: 2025-03-14
---
```

| Campo | Detalles |
|---|---|
| `title` | Título del proyecto. Aparece como `<h1>` y en el `<title>` de la pestaña. |
| `description` | Resumen de una o dos frases. Es la meta description, así que apunta a 150–160 caracteres. |
| `category` | Uno de los `id` de `categories` en `site.config.ts` (de serie, `category-1`, `category-2` y `category-3`). Cualquier otro valor detiene el build. |
| `date` | **Sin comillas**: `date: 2025-03-14`. Ordena la home y es la fecha de publicación en el RSS y en los datos estructurados. |

### La portada es opcional

`cover` y `coverAlt` puedes omitirlos: en su lugar se pinta un marcador del mismo
tamaño que ocupará la imagen, así que puedes publicar el proyecto y añadir la portada
después sin que nada se descoloque.

| Campo | Detalles |
|---|---|
| `cover` | Imagen de portada, recortada a 4:3. Sin ella, marcador. |
| `coverAlt` | Qué se ve en la imagen, para quien no puede verla. **Obligatorio en cuanto defines `cover`**: si pones portada sin describirla, el build para. |

Es a propósito que pare en lugar de inventarse un texto: un `alt` genérico como
«Portada del proyecto» es ruido para quien usa un lector de pantalla, y más vale
que lo escribas tú.

### Campos opcionales

```yaml
updated: 2025-06-01          # fecha de la última revisión
tags: [identidad, cartelería]  # temas del proyecto; aparecen en el RSS
slug: festival-2026           # URL propia, distinta del nombre del archivo
draft: true                  # ver más abajo
seoTitle: Título alternativo solo para Google
seoDescription: Descripción alternativa solo para buscadores y redes
ogImage: /og/mi-proyecto.png     # imagen al compartir, idealmente 1200×630
noindex: true                # oculta la página de los buscadores
```

Para entender cómo se combinan `seoTitle`, `ogImage` y el resto, consulta [seo.md](seo.md).

---

## 3. Sobre las imágenes

La plantilla no trae ninguna fotografía: mientras no pongas las tuyas verás el
marcador. Es deliberado — así el repositorio no depende de servicios ajenos ni
arrastra imágenes con licencia de terceros.

**Portada remota.** `remoteImageHosts` viene vacío, así que cualquier URL **rompe
el build** hasta que declares su dominio en `site.config.ts`:

```ts
remoteImageHosts: ['images.unsplash.com', 'otro-dominio.com'],
```

Piénsatelo antes: una portada remota deja tu sitio a merced de un servidor que no
controlas. Para un portfolio, lo sensato es alojar las imágenes tú.

**Portada local.** Déjala en `public/` y referénciala con ruta absoluta:

```yaml
cover: /images/mi-proyecto/portada.jpg
```

Las locales funcionan, pero Astro no las optimiza: guárdalas ya comprimidas y a un tamaño razonable (1200 px de ancho basta).

**Escribir un buen `coverAlt`.** Describe lo que se ve, no lo que significa. «Carteles del festival pegados en una pared de ladrillo», no «Imagen del proyecto del festival» ni «Portada».

**`ogImage` aparte.** La portada se recorta a 4:3, pero las redes sociales usan 1200×630. Si no defines `ogImage`, se comparte la portada y se recortará mal. Para los proyectos que quieras difundir, añade una imagen 1200×630.

---

## 4. Escribe el contenido

Debajo del frontmatter, Markdown normal. Empieza por `##` — el `#` de nivel 1 ya lo pone el título.

````markdown
## Contexto

El problema que había que resolver.

### Objetivo

Qué queríamos conseguir, con una cifra si la hay.

## Proceso

1. Qué hiciste primero
2. Y después

> Una cita de un cliente o colaborador.

```js
// Los bloques de código se resaltan solos
const ejemplo = true;
```
````

---

## 5. Comprueba y publica

```bash
npm run dev
```

Abre `http://localhost:4321/projects/mi-proyecto`. Antes de dar por bueno el proyecto:

- [ ] La portada se ve bien recortada a 4:3.
- [ ] La etiqueta de categoría muestra el nombre correcto y lleva a la home ya filtrada.
- [ ] Aparece en la home, y al filtrar por su categoría sigue apareciendo.
- [ ] El build no ha avisado de ninguna colisión de slug.
- [ ] La descripción no pasa de 160 caracteres (si se pasa, se recorta sola, pero es mejor escribirla a medida).

Y antes de desplegar:

```bash
npm run build
```

Si el build pasa, se ha generado `dist/projects/mi-proyecto/index.html`.

---

## Dónde aparece un proyecto publicado

| Sitio | Nota |
|---|---|
| Home | Ordenado por `date`, del más reciente al más antiguo. |
| Filtro de la home | Al pulsar su categoría (`/#category-2`). |
| «Más proyectos» | Al pie de los proyectos de su misma categoría, máximo 3. |
| `/rss.xml` | Con su título, descripción, fecha y tags. |
| `sitemap-0.xml` | Salvo que lleve `noindex: true`. |

---

## Borradores

```yaml
draft: true
```

Un borrador **no genera página**: además de desaparecer de la home, del RSS y del sitemap, su URL responde 404. No sirve para compartir un avance en privado; es para trabajo aún sin publicar.

Para publicarlo, cambia a `draft: false` o borra la línea.

---

## Preguntas frecuentes

**¿Cómo cambio el orden de los proyectos?**
Por la fecha. El campo `order` existe en el esquema pero hoy no se usa.

**¿Puedo añadir una categoría nueva?**
Sí: añádela a `categories` en `site.config.ts`, con un `id` sin espacios ni tildes, y úsalo en el `category` de tus proyectos. No hay que tocar nada más.

**¿Cómo borro los proyectos de ejemplo?**
Borra los `.md` que no quieras de `src/content/projects/<idioma>/`. Son proyectos de ejemplo que explican cómo se escribe uno. Si los borras todos, la home queda vacía hasta que publiques el primero.

**¿Y las categorías vacías?**
Su página sigue existiendo y muestra un aviso de que aún no hay proyectos.
