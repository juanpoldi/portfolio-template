# Páginas estáticas

[English](pages.md) · **Español**

Son las páginas fijas del sitio: «Page 1», «Page 2» y las cuatro legales. Su contenido vive en la carpeta de tu idioma, `src/content/pages/en/` o `src/content/pages/es/`, según `lang` en `site.config.ts`. A diferencia de los proyectos, **una página son dos archivos**.

Este es el punto que no se adivina leyendo el código: crear solo el Markdown no publica nada.

---

## Las páginas actuales

| Contenido | Envoltorio | URL |
|---|---|---|
| `src/content/pages/<idioma>/about.md` | `src/pages/about.astro` | `/about` |
| `src/content/pages/<idioma>/services.md` | `src/pages/services.astro` | `/services` |
| `src/content/pages/<idioma>/legal-notice.md` | `src/pages/legal/legal-notice.astro` | `/legal/legal-notice` |
| `src/content/pages/<idioma>/privacy.md` | `src/pages/legal/privacy.astro` | `/legal/privacy` |
| `src/content/pages/<idioma>/cookies.md` | `src/pages/legal/cookies.astro` | `/legal/cookies` |
| `src/content/pages/<idioma>/terms.md` | `src/pages/legal/terms.astro` | `/legal/terms` |

**Solo editar el texto:** abre el `.md` y escribe. No hace falta nada más.

---

## Crear una página nueva

### Paso 1 — El contenido

`src/content/pages/es/contacto.md`

```yaml
---
title: Contacto
description: Escríbeme para hablar de tu próximo proyecto.
pageType: ContactPage
updated: 2025-03-14
---

## Hablemos

El texto de la página, en Markdown.
```

| Campo | Detalles |
|---|---|
| `title` | Obligatorio. Es el `<h1>` y la base del `<title>`. |
| `description` | Obligatoria. Es la meta description: apunta a 150–160 caracteres. |
| `pageType` | Tipo de página para los buscadores: `WebPage` (por defecto), `AboutPage`, `ContactPage`, `ProfilePage` o `FAQPage`. |
| `updated` | Opcional. Fecha de última revisión; útil en las páginas legales. |

También acepta `seoTitle`, `seoDescription`, `ogImage`, `noindex` y `nofollow` — ver [seo.es.md](seo.es.md).

### Paso 2 — El envoltorio

`src/pages/contacto.astro`. Copia `about.astro` y cambia **dos cosas**:

```astro
---
import { getEntry, render } from 'astro:content';
import BaseLayout from '../layouts/BaseLayout.astro';
import ContentHeader from '../components/ContentHeader.astro';
import ProseContent from '../components/ProseContent.astro';

const entry = await getEntry('pages', 'contacto');   // ← 1. nombre del .md, sin extensión
if (!entry) throw new Error('Página no encontrada');

const { Content } = await render(entry);
---

<BaseLayout
  title={entry.data.title}
  description={entry.data.description}
  seoTitle={entry.data.seoTitle}
  seoDescription={entry.data.seoDescription}
  ogImage={entry.data.ogImage}
  sitemap={entry.data.sitemap}
  noindex={entry.data.noindex}
  nofollow={entry.data.nofollow}
  pageType={entry.data.pageType}
  modifiedTime={entry.data.updated}
  breadcrumbs={[
    { label: 'Inicio', href: '/' },
    { label: entry.data.title },
  ]}
  currentPath="/contacto"                            // ← 2. la URL de esta página
>
  <article class="container section">
    <ContentHeader title={entry.data.title} />
    <ProseContent>
      <Content />
    </ProseContent>
  </article>
</BaseLayout>
```

1. **El identificador de `getEntry`** debe coincidir exactamente con el nombre del `.md`. Si no coincide, la página lanza «Página no encontrada» al construir.
2. **`currentPath`** es lo que marca el enlace como activo en el pie. Si te lo saltas, la página funciona pero su enlace nunca aparece resaltado.

> Para una página dentro de una carpeta, como `src/pages/legal/algo.astro`, los imports suben un nivel más: `../../layouts/…`. Copia `legal/privacy.astro` como plantilla.

### Paso 3 — Enlázala

Una página que nadie enlaza es una página que nadie encuentra. Añádela en `site.config.ts`:

```ts
// Navegación principal, en la cabecera
nav: [
  { href: '/contacto', label: 'Contacto', icon: 'ph:envelope', variant: 'secondary' },
],

// O enlaces del pie
legalLinks: [
  { href: '/legal/algo', label: 'Algo' },
],
```

Los iconos son de [Phosphor](https://phosphoricons.com) con el prefijo `ph:`. Un icono que no existe rompe el build.

---

## Comprobar

```bash
npm run dev
```

- [ ] La página carga en su URL.
- [ ] Su enlace aparece en la cabecera o en el pie.
- [ ] Estando en ella, su enlace del pie se ve como activo.
- [ ] El breadcrumb muestra `Inicio > Título`.

---

## Preguntas frecuentes

**¿Por qué dos archivos y no uno?**
El `.md` guarda el contenido y el `.astro` decide cómo se monta la página. Separarlos permite que una página tenga una estructura distinta (secciones extra, componentes propios) sin ensuciar el texto.

**¿Puedo cambiar la URL de una página?**
Sí: renombra el `.astro` y actualiza su `currentPath` y los enlaces en `site.config.ts`. El `.md` puede conservar su nombre siempre que el `getEntry` siga apuntando a él.

**¿Cómo oculto una página de los buscadores?**
`noindex: true` en su frontmatter. Sigue siendo accesible por su URL, pero desaparece del sitemap y pide a los buscadores que no la indexen.

**¿Puedo borrar las páginas legales?**
Técnicamente sí: borra el `.md`, el `.astro` y su entrada en `legalLinks`. Pero si el sitio recoge cualquier dato personal o usa analítica, comprueba antes qué te exige la normativa de tu país.
