# Tareas pendientes — Portfolio UX

> Lista de tareas pendientes combinadas del análisis inicial del proyecto y las modificaciones solicitadas.

---

## Críticas / antes de producción

- [ ] **Definir el dominio real** en `astro.config.mjs` (`site`).
  - Actual: `https://portfolio-ux.example.com` (placeholder). Ya no está hardcodeado en ningún otro sitio; canonical, OG, sitemap, RSS y `robots.txt` lo derivan de `Astro.site`.
- [x] **`robots.txt`** ahora es un endpoint dinámico que usa `Astro.site` (domain-agnostic).
- [ ] **Corregir typos en contenido Markdown:**
  - `src/content/pages/privacidad.md`: `[holo@marialopez.ux]` → `[hola@marialopez.ux]`.
  - `src/content/projects/estudio-usuarios-mayores.md`: "botiones" → "botones".
- [ ] **Actualizar `README.md`** para reflejar el proyecto real (actualmente es el template por defecto de Astro).
- [ ] **Hacer commit del trabajo realizado** en Git.
  - Actualmente solo existe el commit inicial del template y todo el desarrollo está sin trackear.

---

## Home — Rediseño del Hero / Header

- [x] **Convertir el `Hero` de la home en un bloque semántico `<header>`**.
  - `<section class="hero">` → `<header class="hero">` en `src/components/Hero.astro:14`.
- [x] **Añadir el hero dentro de un bloque llamado `header`** (coherencia con el punto anterior).
- [x] **Mover el nombre debajo del avatar** en la home.
  - `.hero__avatar` cambiado a `flex-direction: column` con `align-items: flex-start`; el nombre queda debajo del avatar.
- [x] **Eliminar el `hero__pretitle`**.
  - Borrado `<p class="hero__pretitle text-lead">Diseñadora UX senior</p>` y su regla `.hero__pretitle`.
- [x] **Reubicar el toggle de tema claro/oscuro** en la home.
  - Toggle alineado a la derecha del contenido del header, coincidiendo con el margin-right de la imagen del hero, en todos los breakpoints (mobile, tablet y desktop).
  - Movido fuera de `.hero__content` al primer hijo de `.hero__inner`; `.hero__theme` con `grid-column: 1 / -1` + `justify-content: flex-end`. Desktop: grid de 2 filas (toggle arriba, contenido+imagen debajo). Mobile/tablet: grid de 1 columna, toggle a ancho completo alineado a la derecha.
- [x] **Imagen del Hero de la home en proporción 4:3**.
  - `width=1200 height=900` + `aspect-ratio: 4 / 3` con `object-fit: cover` en `.hero__image`.

---

## Detalle de proyecto

- [x] **Agrandar el gap entre el badge y el breadcrumb** en el detalle de un proyecto.
  - Breadcrumb envuelto en `.content-header__breadcrumb` con `margin-bottom: var(--space-3)` en `src/components/ContentHeader.astro`.
- [x] **Imagen predeterminada del detalle de proyecto en proporción 4:3**.
  - `width=1200 height=900` + `aspect-ratio: 4 / 3` con `object-fit: cover` en `.featured-image img` (`src/pages/proyectos/[slug].astro:97`).

---

## Configuración central del perfil ✅ (parcial)

- [x] **Crear `src/config/site.ts`** con `name`, `tagline`, `description`, `avatar`, `ogImage`.
- [x] **Usar ese archivo en:**
  - `src/components/Hero.astro` → nombre del hero.
  - `src/components/Header.astro` → nombre del header en pantallas interiores.
  - `src/components/Footer.astro` → nombre y descripción del footer.
  - `src/components/Seo.astro` → `og:site_name` y sufijo del `<title>`.
  - `src/pages/index.astro` → título de la home.
  - `src/pages/rss.xml.js` → título y descripción del feed.
- [ ] **Ampliar la configuración con:** email, redes sociales, descripción SEO por defecto de la home.
- [ ] **El dominio del sitio** se define en un único lugar: `site` de `astro.config.mjs` (lo lee `Astro.site`). Sustituir el placeholder por el dominio real al publicar.

---

## SEO — Implementar seo-rules ✅

Implementación domain-agnostic y name-agnostic: ni el dominio ni el nombre del sitio están hardcodeados en el SEO.

- [x] **Crear `src/components/Seo.astro`** que genera todas las etiquetas SEO.
  - `<title>` = `seoTitle || \`${title} — ${site.name}\`` (sufijo desde la config central).
  - `<meta name="description">` = `seoDescription || description`.
  - Favicon siempre `/favicon.svg` (+ `.ico` legacy).
  - Canonical = `new URL(pathname, Astro.site)` **sin barra final**.
  - Si `sitemap === false` → `<meta name="robots" content="noindex, nofollow">` (sin canonical).
  - Open Graph: `og:type`, `og:site_name` (`${tagline} — ${name}`), `og:title`, `og:description`, `og:url`, `og:image` (`ogImage` || `/og/default.png`).
  - Twitter: `summary_large_image`, `twitter:title/description/image` = mismo que OG.
- [x] **`lang="es"`** en `<html>` (ya estaba).
- [x] **Sitemap automático** con `@astrojs/sitemap`; `/404` excluido vía `filter`.
- [x] **Actualizar `content.config.ts`**: añadidos `seoTitle`, `seoDescription`, `ogImage`, `sitemap` a `projects` y `pages`.
- [x] **Refactorizar `BaseLayout.astro`** para usar `<Seo>` en vez del SEO inline.
- [x] **Actualizar todas las páginas** (`index`, `acerca-de`, `servicios`, `legal/*`, `proyectos/[slug]`, `404`) pasando props SEO desde el frontmatter.
  - `404.astro` → `sitemap={false}` (noindex).
  - Quitado el sufijo `— María López` hardcodeado (lo gestiona `Seo.astro`).
- [x] **`astro.config.mjs`**: `trailingSlash: 'never'` + `filter` del sitemap.
- [x] **Unificar enlaces sin barra final**: canonical, sitemap y RSS (`trailingSlash: false` en `@astrojs/rss`).
- [x] **`robots.txt`** convertido en endpoint dinámico `src/pages/robots.txt.ts` que usa `Astro.site` (domain-agnostic).
- [x] **Crear `public/og/default.png`** (1200×630) como imagen OG por defecto (placeholder reemplazable).
- [x] **`rss.xml.js`** usa `context.site` y la config central para título/descripción.
- [x] **Config central del perfil** (`src/config/site.ts`): `name`, `tagline`, `description`, `avatar`, `ogImage`. Consumida por `Seo.astro`, `Header`, `Footer`, `Hero`, `index`, `rss`.

### Pendiente dentro de SEO
- [ ] **Definir dominio real de publicación** en `astro.config.mjs` (`site`). Actualmente placeholder `https://portfolio-ux.example.com`.
- [ ] **Sustituir `public/og/default.png`** por la imagen OG real del sitio.
- [ ] **Manejo de 404 en `/proyectos/[slug].astro`**: si el slug no existe, devolver `Astro.redirect('/404')` en lugar de lanzar `Error`.
- [ ] **Discrepancia menor**: las reglas mencionan Prism, pero el proyecto usa Shiki (default Astro 6). Mantenido Shiki salvo preferencia contraria.

---

## Página de componentes reutilizables

- [x] **Crear una página `/componentes`** que muestra todos los componentes reutilizables del proyecto.
  - `src/pages/componentes.astro` con secciones por grupo: Avatar, Badge, Botones (Primary/Secondary/IconButton), Breadcrumb, CategoryTabs, ContentHeader, ProjectCard, ProseContent, ThemeToggle y Componentes estructurales (Header, Footer, Hero, BaseLayout, Seo).
  - Cada componente con variantes, estados y descripción de props.
  - Página marcada como `noindex` (`sitemap={false}`) → `<meta name="robots" content="noindex, nofollow">`.
  - Excluida del sitemap vía `filter` en `astro.config.mjs` (pathname exacto `/componentes`).

---

## Documentación de publicación de proyectos

- [ ] **Crear una guía de pasos para crear y publicar un proyecto**.
  - Puede ser un archivo `docs/como-publicar-un-proyecto.md` o una sección en `README.md`.
  - Incluir:
    1. Crear archivo Markdown en `src/content/projects/`.
    2. Estructura del frontmatter obligatorio (`title`, `description`, `category`, `cover`, `date`).
    3. Campos opcionales (`tags`, `draft`, `order`).
    4. Cómo añadir imágenes (Unsplash o locales).
    5. Cómo marcar como borrador (`draft: true`).
    6. Cómo ordenar / fechas.
    7. Cómo verificar el build (`npm run build`).
    8. Cómo desplegar el sitio estático (`dist/`).

---

## Deuda técnica y mejoras

- [ ] **Eliminar o usar dependencias instaladas en desuso:**
  - [ ] `@fontsource-variable/inter` → eliminar si se usa la fuente local.
  - [ ] `remark-gfm` → configurar en `astro.config.mjs` o eliminar.
- [ ] **Revisar versión de TypeScript** (`^6.0.3`). Considerar bajar a `^5.0.0` para mayor estabilidad con Astro.
- [ ] **Revisar vulnerabilidades de seguridad** reportadas por `npm audit` (`esbuild`, `yaml`).
- [ ] **Eliminar `public/images/`** si finalmente no se usa, o mover ahí las imágenes locales.
- [ ] **Mejorar accesibilidad:**
  - [ ] Theme toggle: añadir `aria-pressed` o texto descriptivo del estado.
  - [ ] `CategoryTabs`: usar solo `aria-selected`, quitar `aria-pressed`.
  - [ ] Avatar del header: cambiar `loading="lazy"` a `loading="eager"`.
- [ ] **Mejorar consistencia del filtro de categorías:**
  - Actualmente `Breadcrumb` enlaza a `/#categoria=...` pero `CategoryTabs` no actualiza el hash al hacer clic.
  - Sincronizar ambos comportamientos.
- [ ] **Evaluar campo `order` del schema de proyectos**:
  - Actualmente no se usa; se ordena por `date`. Eliminar del schema o implementar ordenación personalizada.
- [ ] **Evaluar campo `tags`**:
  - Actualmente solo se usa en RSS. Considerar añadir página de etiquetas o filtros por tag.

---

## Notas

- Prioridad inmediata: dominio real, typos, commit, README.
- Segunda tanda: rediseño del Hero/Header home, configuración central del perfil.
- Tercera tanda: SEO completo, página de componentes, guía de publicación.
- Cuarta tanda: deuda técnica, accesibilidad y dependencias.

---

## Próximas 3 tareas propuestas

> Candidatas a abordar a continuación, ordenadas por impacto y dependencia.

1. **Mover el nombre debajo del avatar en la home** + **reubicar el ThemeToggle**.
   - Cierra el rediseño del Hero/Header de la home (solo quedan estos dos puntos pendientes).
   - Cambiar `.hero__avatar` a columna y decidir la nueva posición del toggle dentro del `<header class="hero">`.

2. **Agrandar el gap entre el badge y el breadcrumb** en el detalle de proyecto.
   - Ajuste puntual en `src/components/ContentHeader.astro` (gap del flexbox).
   - Cierra por completo la sección "Detalle de proyecto".

3. **Corregir los typos en contenido Markdown** (`privacidad.md` y `estudio-usuarios-mayores.md`).
   - Tarea crítica rápida que faltaba antes de producción.
   - Sin dependencias, se puede hacer de inmediato.
