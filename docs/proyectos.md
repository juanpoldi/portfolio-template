# Publicar un proyecto

Un caso de estudio es un archivo Markdown en `src/content/projects/`. No hay que tocar ningún `.astro`: la página, la URL, la entrada del RSS y la del sitemap se generan solas.

---

## 1. Crea el archivo

```
src/content/projects/mi-caso.md
```

**El nombre del archivo es la URL.** `mi-caso.md` se publica en `/proyectos/mi-caso`. Si lo renombras después de publicarlo, la URL antigua deja de existir y pierdes su posicionamiento.

Usa minúsculas, guiones y sin acentos: `rediseno-checkout.md`, no `Rediseño Checkout.md`.

> **Nombres reservados:** `producto.md`, `investigacion.md` y `sistemas.md` no se pueden usar. Esas rutas ya son las páginas de categoría, y el build se detiene con un aviso si hay colisión.

---

## 2. Escribe el frontmatter

### Campos obligatorios

```yaml
---
title: Rediseño del checkout
description: Cómo reducimos el abandono del carrito un 23 % simplificando el proceso de pago a dos pasos.
category: producto
cover: https://images.unsplash.com/photo-xxxxx?w=1200&q=80&fit=crop
coverAlt: Persona comprando desde el móvil con la pantalla de pago abierta
date: 2025-03-14
---
```

| Campo | Detalles |
|---|---|
| `title` | Título del caso. Aparece como `<h1>` y en el `<title>` de la pestaña. |
| `description` | Resumen de una o dos frases. Es la meta description, así que apunta a 150–160 caracteres. |
| `category` | **Solo** `producto`, `investigacion` o `sistemas`. Cualquier otro valor detiene el build. |
| `cover` | Imagen de portada. Se muestra recortada a 4:3. |
| `coverAlt` | Qué se ve en la imagen, para quien no puede verla. Obligatorio. |
| `date` | **Sin comillas**: `date: 2025-03-14`. Ordena la home y es la fecha de publicación en el RSS y en los datos estructurados. |

### Campos opcionales

```yaml
updated: 2025-06-01          # fecha de la última revisión
tags: [checkout, ecommerce]  # temas del caso; aparecen en el RSS
draft: true                  # ver más abajo
seoTitle: Título alternativo solo para Google
seoDescription: Descripción alternativa solo para buscadores y redes
ogImage: /og/mi-caso.png     # imagen al compartir, idealmente 1200×630
noindex: true                # oculta la página de los buscadores
```

Para entender cómo se combinan `seoTitle`, `ogImage` y el resto, consulta [seo.md](seo.md).

---

## 3. Sobre las imágenes

**Portada remota.** Si la URL no es de un dominio ya declarado, **el build falla**. Añádelo primero a `remoteImageHosts` en `site.config.ts`:

```ts
remoteImageHosts: ['images.unsplash.com', 'otro-dominio.com'],
```

**Portada local.** Déjala en `public/` y referénciala con ruta absoluta:

```yaml
cover: /images/mi-caso/portada.jpg
```

Las locales funcionan, pero Astro no las optimiza: guárdalas ya comprimidas y a un tamaño razonable (1200 px de ancho basta).

**Escribir un buen `coverAlt`.** Describe lo que se ve, no lo que significa. «Persona comprando desde el móvil con la pantalla de pago abierta», no «Imagen del proyecto de checkout» ni «Portada».

**`ogImage` aparte.** La portada se recorta a 4:3, pero las redes sociales usan 1200×630. Si no defines `ogImage`, se comparte la portada y se recortará mal. Para los casos que quieras difundir, añade una imagen 1200×630.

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

> Una cita del cliente o de una persona usuaria.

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

Abre `http://localhost:4321/proyectos/mi-caso`. Antes de dar por bueno el caso:

- [ ] La portada se ve bien recortada a 4:3.
- [ ] El breadcrumb muestra la categoría correcta.
- [ ] Aparece en la home y en `/proyectos/<categoria>`.
- [ ] La descripción no pasa de 160 caracteres (si se pasa, se recorta sola, pero es mejor escribirla a medida).

Y antes de desplegar:

```bash
npm run build
```

Si el build pasa, se ha generado `dist/proyectos/mi-caso/index.html`.

---

## Dónde aparece un proyecto publicado

| Sitio | Nota |
|---|---|
| Home | Ordenado por `date`, del más reciente al más antiguo. |
| `/proyectos/<categoria>` | En la categoría que le corresponda. |
| «Más proyectos» | Al pie de los casos de su misma categoría, máximo 3. |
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
Sí, pero hay que tocar dos sitios: `categories` en `site.config.ts` y el enum `category` en `src/content.config.ts`. Deben coincidir.

**¿Cómo borro los proyectos de ejemplo?**
Borra los `.md` que no quieras de `src/content/projects/`. Son casos ficticios de demostración. Si los borras todos, la home queda vacía hasta que publiques el primero.

**¿Y las categorías vacías?**
Su página sigue existiendo y muestra un aviso de que aún no hay proyectos.
