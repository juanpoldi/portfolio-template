# Publicar un proyecto

[English](projects.md) · **Español**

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

Para entender cómo se combinan `seoTitle`, `ogImage` y el resto, consulta [seo.es.md](seo.es.md).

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
