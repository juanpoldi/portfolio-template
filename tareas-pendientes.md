# Tareas pendientes — Portfolio UX

> Lista de tareas pendientes combinadas del análisis inicial del proyecto y las modificaciones solicitadas.

---

## Críticas / antes de producción

- [x] **Dominio configurable en un solo lugar**: `url` de `site.config.ts` (raíz). `astro.config.ts` lo lee y de ahí derivan canonical, OG, sitemap, RSS y `robots.txt`. Verificado con un dominio ficticio: cero restos en `dist/`.
  - [ ] **Pendiente al publicar**: sustituir el placeholder `https://portfolio-ux.example.com` por el dominio real.
- [x] **`robots.txt`** es un endpoint dinámico que usa `Astro.site` (domain-agnostic), más las reglas `Disallow` de la configuración.
- [x] **Typos corregidos** en `privacidad.md` (`holo@` → `hola@`) y `estudio-usuarios-mayores.md` ("botiones" → "botones").
- [x] **`README.md` reescrito** como índice del proyecto, enlazando `PERSONALIZAR.md` y las tres guías de `docs/`.
- [x] **Trabajo commiteado** en la rama `feat/config-central-seo`.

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
- [x] **Configuración ampliada y movida a `site.config.ts` (raíz)**, con: dominio, idioma y locale, email, teléfono, ubicación, redes sociales, `homeDescription`, `themeColor`, `remoteImageHosts`, navegación, enlaces legales, textos e imagen del hero, categorías y ajustes SEO. `src/config/site.ts` eliminado; se accede vía el alias `@config`.
- [x] **El dominio se define en un único lugar**: `url` de `site.config.ts`. `PUBLIC_SITE_URL` lo sobrescribe en despliegues de previsualización.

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

### SEO y GEO avanzado ✅

Adaptación de las reglas SEO/GEO al proyecto (ver `docs/seo.md`).

- [x] **JSON-LD** con `@graph`: `WebSite` + `Person` (con `jobTitle` y `sameAs`) en todas las páginas, más `CreativeWork` en proyectos, `ProfilePage` en `/acerca-de`, `CollectionPage` en categorías y `BreadcrumbList` donde hay migas.
  - Adaptado: `Person` en lugar de `Organization` por ser un portfolio personal. Sin `SearchAction`: no hay buscador.
- [x] **Open Graph completo**: `og:locale`, `og:image:secure_url`, `og:image:alt` y dimensiones **solo cuando se conocen** (las portadas son 4:3 y el estándar OG es 1200×630; declararlas sería falso).
- [x] **`article:published_time` / `modified_time` / `section` / `tag`** en proyectos.
- [x] **`meta author` y `theme-color`**, este último sincronizado con el tema activo.
- [x] **Recorte de títulos (60) y descripciones (160)** por palabra completa, configurable en `seo.titleMaxLength` / `descriptionMaxLength`.
- [x] **`noindex` y `nofollow`** como campos propios del frontmatter, separados de `sitemap`.
- [x] **Categorías indexables**: nuevas páginas `/proyectos/{producto,investigacion,sistemas}`. El breadcrumb deja de apuntar a `/#categoria=…` (un fragment que no se indexa). El build falla si un proyecto usa un nombre de categoría.
- [x] **Coherencia `noindex` ↔ sitemap corregida**: el filtro del sitemap lee los frontmatter, así que `noindex: true` ya excluye de verdad. Antes la página llevaba la etiqueta robots pero seguía en el sitemap.
- [x] **`coverAlt` obligatorio** en proyectos, con descripciones reales de cada portada.
- [x] **Trailing slash**: se mantiene `'never'`, coherente en canonical, sitemap y RSS.
- [x] **Redirecciones 301**: descartadas (sitio nuevo, sin URLs antiguas). Documentadas en `docs/seo.md` por si se migra.

### Pendiente dentro de SEO
- [ ] **Sustituir `public/og/default.png`** por la imagen OG real del sitio (1200×630).
- [ ] **Manejo de 404 en `/proyectos/[slug].astro`**: si el slug no existe, devolver `Astro.redirect('/404')` en lugar de lanzar `Error`.
- [ ] **Discrepancia menor**: las reglas mencionan Prism, pero el proyecto usa Shiki (default de Astro). Mantenido Shiki salvo preferencia contraria.

---

## Página de componentes reutilizables

- [x] **Crear una página `/componentes`** que muestra todos los componentes reutilizables del proyecto.
  - `src/pages/componentes.astro` con secciones por grupo: Avatar, Badge, Botones (Primary/Secondary/IconButton), Breadcrumb, CategoryTabs, ContentHeader, ProjectCard, ProseContent, ThemeToggle y Componentes estructurales (Header, Footer, Hero, BaseLayout, Seo).
  - Cada componente con variantes, estados y descripción de props.
  - Página marcada como `noindex` (`sitemap={false}`) → `<meta name="robots" content="noindex, nofollow">`.
  - Excluida del sitemap vía `filter` en `astro.config.mjs` (pathname exacto `/componentes`).

---

## Documentación ✅

- [x] **`docs/proyectos.md`** — publicar un caso de estudio: frontmatter obligatorio y opcional, el nombre del archivo como slug, nombres reservados por las categorías, imágenes remotas y locales, `coverAlt`, borradores, dónde aparece cada proyecto y checklist de publicación.
- [x] **`docs/paginas.md`** — páginas estáticas: el patrón de **dos archivos** (`.md` + envoltorio `.astro`), los dos valores que hay que ajustar a mano en el envoltorio (`getEntry` y `currentPath`), y el tercer paso de enlazarla desde `site.config.ts`.
- [x] **`docs/seo.md`** — adaptación completa de las reglas SEO/GEO: arquitectura de URLs, cascada de resolución de cada etiqueta, mapa de todas las URLs con su schema, sitemap y robots, GEO, checklist de publicación y notas de despliegue.
- [x] **`PERSONALIZAR.md` + `.claude/commands/personalizar.md`** — formulario y slash command para personalizar el portfolio tras clonar.
- [x] **`README.md`** reescrito como índice.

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
- [x] **Consistencia del filtro de categorías**: resuelto creando páginas reales `/proyectos/<categoria>`. El `Breadcrumb` ya no enlaza a un fragment. `CategoryTabs` mantiene el filtro en cliente en la home y sigue aceptando `#categoria=…`, ahora validando el identificador contra los tabs del DOM en vez de contra una lista fija.
- [ ] **Badge de categoría**: `ProjectCard` y `ContentHeader` muestran el identificador crudo (`producto`) en lugar de la etiqueta (`Diseño de Producto`), que sí usan el breadcrumb y los tabs. Decidir si unificarlo.
- [ ] **Evaluar campo `order` del schema de proyectos**:
  - Actualmente no se usa; se ordena por `date`. Eliminar del schema o implementar ordenación personalizada.
- [ ] **Evaluar campo `tags`**:
  - Actualmente solo se usa en RSS. Considerar añadir página de etiquetas o filtros por tag.

---

## Notas

- Hecho: rediseño Hero/Header, detalle de proyecto, configuración central, SEO/GEO completo, categorías indexables, galería de componentes y documentación.
- Queda: deuda técnica, accesibilidad y dependencias, más los ajustes previos a publicar.

---

## Antes de publicar

1. **Poner el dominio real** en `url` de `site.config.ts`.
2. **Sustituir las imágenes de marca**: `public/og/default.png` (1200×630), `favicon.svg`, `favicon.ico`, el avatar y la imagen del hero.
3. **Decidir qué hacer con los 13 proyectos de ejemplo**: son ficticios y varias portadas no representan su contenido (ver abajo).
4. **Poner `showComponentsLink: false`** para quitar del pie el enlace a la galería.
5. Ejecutar `/personalizar` hace los pasos 1 y 4, y sustituye nombre y correo en las páginas legales.

---

## Próximas 3 tareas propuestas

1. **Revisar las portadas de los proyectos de ejemplo.**
   - Dos no corresponden a su caso: `libreria-figma-startup.md` usa el logotipo de una marca registrada y `estudio-usuarios-mayores.md` una escena de cocina.
   - Si los proyectos se van a sustituir por casos reales, esto se resuelve solo.

2. **Accesibilidad**: `aria-pressed` del ThemeToggle, quitar `aria-pressed` de `CategoryTabs` (con `role="tab"` basta `aria-selected`) y avatar del header a `loading="eager"`.

3. **Limpiar dependencias**: `@fontsource-variable/inter` y `remark-gfm` están instaladas sin usarse, y `@phosphor-icons/web` genera avisos de fuentes no resueltas en cada build.
