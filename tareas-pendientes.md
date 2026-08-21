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
  - [ ] **Pendiente**: el aplanado de URLs y la desambiguación de slugs están **sin commitear**. `src/lib/` es carpeta nueva sin seguimiento, así que `git commit -am` la dejaría fuera y el build rompería en otra máquina: hace falta `git add src/lib/`.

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

## Arquitectura de URLs ✅

Las categorías dejan de tener URL propia y pasan a ser un filtro de la home.

- [x] **URLs aplanadas** a `/`, `/acerca-de`, `/servicios` y `/proyectos/<slug>`, más legales, `/404`, `/componentes`, `/rss.xml` y `/robots.txt`. Eliminado `src/pages/proyectos/[categoria].astro`.
- [x] **Filtro por hash simple** (`/#investigacion`) en `CategoryTabs`, que ahora lee **y escribe** la URL: la vista filtrada es compartible y enlazable desde la ficha de un proyecto.
- [x] **Categoría movida del breadcrumb a la etiqueta**. El breadcrumb queda en `Inicio > Proyecto` y coincide con el `BreadcrumbList`, que es lo que pide Google; un nivel intermedio a `/#investigacion` habría dejado dos ítems resolviendo a `/`, porque Google normaliza los fragmentos.
- [x] **`ItemList` en la home** con los 13 proyectos, su URL y su tema, dentro del `@graph` existente. Compensa la señal temática que aportaban las páginas de categoría.
- [x] **URL de proyecto centralizada** en `src/lib/projects.ts`. Antes se construía a mano en cinco sitios (`index`, `[slug]` ×2, `[categoria]`, `rss`).
- [x] **Verificado**: `/proyectos/{producto,investigacion,sistemas}` devuelven 404 y salen del sitemap; el filtro funciona al pulsar, al cargar por URL y al llegar desde una ficha; `#contenido` (enlace de salto) se ignora y conserva el anclaje nativo.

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

- [x] **JSON-LD** con `@graph`: `WebSite` + `Person` (con `jobTitle` y `sameAs`) en todas las páginas, más `CreativeWork` en proyectos, `ProfilePage` en `/acerca-de`, `CollectionPage` + `ItemList` en la home y `BreadcrumbList` donde hay migas.
  - Adaptado: `Person` en lugar de `Organization` por ser un portfolio personal. Sin `SearchAction`: no hay buscador.
- [x] **Open Graph completo**: `og:locale`, `og:image:secure_url`, `og:image:alt` y dimensiones **solo cuando se conocen** (las portadas son 4:3 y el estándar OG es 1200×630; declararlas sería falso).
- [x] **`article:published_time` / `modified_time` / `section` / `tag`** en proyectos.
- [x] **`meta author` y `theme-color`**, este último sincronizado con el tema activo.
- [x] **Recorte de títulos (60) y descripciones (160)** por palabra completa, configurable en `seo.titleMaxLength` / `descriptionMaxLength`.
- [x] **`noindex` y `nofollow`** como campos propios del frontmatter, separados de `sitemap`.
- [x] ~~**Categorías indexables**: nuevas páginas `/proyectos/{producto,investigacion,sistemas}`.~~ **Revertido**: la arquitectura de URLs se aplanó a `/`, `/acerca-de`, `/servicios` y `/proyectos/<slug>`. Las categorías vuelven a ser un filtro de la home, ahora con hash simple (`/#investigacion`). A cambio, la home declara un `ItemList` con los 13 proyectos y su tema, que es una señal más fuerte para los motores generativos que cuatro páginas con poco contenido cada una. Al desaparecer `/proyectos/<categoria>` ya no hay nombres reservados.
- [x] **Coherencia `noindex` ↔ sitemap corregida**: el filtro del sitemap lee los frontmatter, así que `noindex: true` ya excluye de verdad. Antes la página llevaba la etiqueta robots pero seguía en el sitemap.
- [x] **`coverAlt` obligatorio** en proyectos, con descripciones reales de cada portada.
- [x] **Trailing slash**: se mantiene `'never'`, coherente en canonical, sitemap y RSS.
- [x] **Redirecciones 301**: descartadas (sitio nuevo, sin URLs antiguas). Documentadas en `docs/seo.md` por si se migra. Tampoco se añadieron al retirar `/proyectos/<categoria>`: nunca llegaron a publicarse fuera de localhost.
- [x] **Desambiguación de slugs**: si dos proyectos resuelven a la misma URL, el build publica el segundo con sufijo (`-2`) y avisa. Admite además `slug` en el frontmatter y subcarpetas en `src/content/projects/`. La lógica vive en `src/lib/slug.ts`, compartida con `astro.config.ts` para que el filtro del sitemap use exactamente las mismas URLs.

### Pendiente dentro de SEO
- [ ] **Sustituir `public/og/default.png`** por la imagen OG real del sitio (1200×630).
- [x] **Manejo de 404 en `/proyectos/[slug].astro`**: resuelto por construcción. La entrada llega por `props` desde `getStaticPaths`, así que ya no hay búsqueda que pueda fallar ni `throw` en el cuerpo del componente; un slug inexistente es simplemente una ruta que no se generó.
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

- [x] **`docs/proyectos.md`** — publicar un caso de estudio: frontmatter obligatorio y opcional, el nombre del archivo como slug, el campo `slug` y las subcarpetas, qué pasa si dos casos colisionan, imágenes remotas y locales, `coverAlt`, borradores, dónde aparece cada proyecto y checklist de publicación.
- [x] **`docs/paginas.md`** — páginas estáticas: el patrón de **dos archivos** (`.md` + envoltorio `.astro`), los dos valores que hay que ajustar a mano en el envoltorio (`getEntry` y `currentPath`), y el tercer paso de enlazarla desde `site.config.ts`.
- [x] **`docs/seo.md`** — adaptación completa de las reglas SEO/GEO: arquitectura de URLs, cascada de resolución de cada etiqueta, mapa de todas las URLs con su schema, sitemap y robots, GEO, checklist de publicación y notas de despliegue.
- [x] **`PERSONALIZAR.md` + `.claude/commands/personalizar.md`** — formulario y slash command para personalizar el portfolio tras clonar.
- [x] **`README.md`** reescrito como índice.

---

## Deuda técnica y mejoras

- [x] **Eliminar o usar dependencias instaladas en desuso:**
  - [x] `@fontsource-variable/inter` → eliminada (se usa la fuente local de `public/fonts`).
  - [x] `remark-gfm` → eliminada (nunca llegó a configurarse en `astro.config.ts`).
  - [x] `@phosphor-icons/web` → eliminada. `global.css` importaba su hoja completa sin que
        el proyecto usara ninguna clase `.ph-*`: 1530 reglas y ~62 kB de CSS bloqueante en
        las 25 páginas. Los iconos ya venían de `astro-icon` + `@iconify-json/ph` como SVG
        en línea, así que era un segundo sistema de iconos cargado en vano.
- [x] **Versión de TypeScript revisada**: se mantiene `^6.0.3`. `npx astro check` da 0 errores sobre 37 archivos con Astro 7.2, así que la sospecha de inestabilidad no se confirma y bajar a `^5` sería un cambio sin motivo.
- [x] **Vulnerabilidades de `npm audit` resueltas**: de 13 (1 crítica, 8 altas, 4 moderadas) a **0**, con `npm audit fix`. Todas estaban en la cadena de build y ninguna llegaba a `dist/`, así que no había riesgo en el sitio publicado, pero el arreglo salió gratis: `package.json` no cambia, solo dependencias transitivas dentro de los rangos ya declarados.
  - El salto de `@iconify/tools` 4→5 mueve el `viewBox` del `<symbol>` al `<svg>`. Comparado el `dist` completo antes y después: las 22 páginas son idénticas salvo esa reubicación, y los iconos miden exactamente lo mismo en el navegador.
- [x] **Carpeta `src/icons/` creada**: el nuevo `astro-icon` avisaba en cada build de que no existía. No era cosmético — el `catch` que emite ese aviso envuelve también `generateIconTypeDefinitions`, así que `.astro/icon.d.ts` había dejado de generarse y con él la validación de nombres de icono. Verificado: con la carpeta presente, un `ph:` inexistente vuelve a detener el build.
- [x] **`public/images/` ya no existe**: la carpeta se eliminó y todas las imágenes son remotas (Unsplash) salvo la fuente y la OG por defecto. Tarea sin objeto.
- [ ] **Mejorar accesibilidad:**
  - [ ] Theme toggle: añadir `aria-pressed` o texto descriptivo del estado.
  - [ ] `CategoryTabs`: usar solo `aria-selected`, quitar `aria-pressed`. Sigue pendiente: al reescribir el filtro por hash se conservó el patrón existente a propósito, para no mezclar un cambio de accesibilidad con uno de arquitectura de URLs.
  - [ ] Avatar del header: cambiar `loading="lazy"` a `loading="eager"`.
- [x] **Consistencia del filtro de categorías**: el filtro vive solo en la home. `CategoryTabs` lee y **escribe** el hash (`/#investigacion`), así que la vista filtrada es compartible, y escucha `hashchange` para responder a los enlaces internos. Un hash que no es una categoría (`#contenido`) se ignora y conserva el anclaje nativo. El `Breadcrumb` pasa a dos niveles (`Inicio > Proyecto`) para que coincida con el `BreadcrumbList`, y la categoría se muestra como etiqueta enlazada al filtro.
- [x] **Badge de categoría unificado**: `ProjectCard` y `ContentHeader` muestran ya la etiqueta de `site.config.ts` (`Investigación UX`), no el identificador crudo. `data-category` conserva el id porque es lo que filtra `CategoryTabs`. Medido en la tarjeta más estrecha (375 px): el badge ocupa 141 px de 343 y no provoca scroll horizontal.
- [x] **`text-transform: capitalize` retirado del `Badge`**: existía para maquillar el id (`producto` → `Producto`), pero con etiquetas escritas a mano estropeaba el resultado (`Sistemas De Diseño`). El texto se muestra tal cual llega.
- [ ] **Evaluar campo `order` del schema de proyectos**:
  - Actualmente no se usa; se ordena por `date`. Eliminar del schema o implementar ordenación personalizada.
- [ ] **Evaluar campo `tags`**:
  - Actualmente solo se usa en RSS. Considerar añadir página de etiquetas o filtros por tag.

---

## Notas

- Hecho: rediseño Hero/Header, detalle de proyecto, configuración central, SEO/GEO completo, arquitectura de URLs aplanada con filtro por hash, desambiguación de slugs, galería de componentes y documentación.
- Queda: contenido real (proyectos e imágenes de marca), accesibilidad, dependencias y los ajustes previos a publicar.
- **Nada de lo pendiente bloquea un despliegue funcional**: el sitio compila, valida y se sirve correctamente tal cual.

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

3. **Commitear el trabajo pendiente**, sin olvidar `git add src/lib/`. El árbol mezcla el
   aplanado de URLs con ediciones anteriores (`package.json`, `tokens.css`, `Avatar.astro`,
   `Hero.astro`), así que conviene separarlo en dos commits.

~~**Limpiar dependencias**~~: hecho. Las tres se han desinstalado y el CSS de producción
pasó de 75,9 kB a 13,6 kB por página. Junto con esto se activó `prefetch` en
`astro.config.ts` y se añadió `srcset`/`sizes` al hero y a las portadas de proyecto.
