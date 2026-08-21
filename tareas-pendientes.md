# Tareas pendientes — Portfolio UX

> Lista de tareas pendientes combinadas del análisis inicial del proyecto y las modificaciones solicitadas.

---

## Críticas / antes de producción

- [x] **Dominio configurable en un solo lugar**: `url` de `site.config.ts` (raíz). `astro.config.ts` lo lee y de ahí derivan canonical, OG, sitemap, RSS y `robots.txt`. Verificado con un dominio ficticio: cero restos en `dist/`.
  - El proyecto es **agnóstico del dominio**: funciona en el que sea y no hay URLs escritas a mano. `https://portfolio-ux.example.com` es el valor de ejemplo, no una tarea abierta — quien instale el proyecto pone el suyo siguiendo la sección «Tu dominio» de `PERSONALIZAR.md`, que cubre qué formatos valen, qué hacer si aún no lo tiene y `PUBLIC_SITE_URL` para previsualizaciones.
- [x] **`robots.txt`** es un endpoint dinámico que usa `Astro.site` (domain-agnostic), más las reglas `Disallow` de la configuración.
- [x] **Typos corregidos** en `privacidad.md` (`holo@` → `hola@`) y `estudio-usuarios-mayores.md` ("botiones" → "botones").
- [x] **`README.md` reescrito** como índice del proyecto, enlazando `PERSONALIZAR.md` y las tres guías de `docs/`.
- [x] **Trabajo commiteado** en la rama `feat/config-central-seo`.
  - [x] **Aplanado de URLs, desambiguación de slugs y arreglo de `npm audit` commiteados** en tres commits sobre la misma rama. Verificado clonando el repositorio desde el HEAD y compilando de cero: `src/lib/` viaja en el commit.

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
- [x] **El avatar alimenta también los iconos del sitio**: `src/lib/brand.ts` genera en cada compilación el PNG de 32 px de la pestaña, el de 180 px de iOS y los de 192/512 px del manifiesto a partir de `avatar` (o de `icon`, si se define). `avatar` admite ya una imagen de `src/assets/` además de una URL. Se eliminaron `public/favicon.svg` y `public/favicon.ico`: eran placeholders con la inicial de la persona de ejemplo.
- [ ] **`analytics` y `legal` están declarados en `SiteConfig` y no los consume nadie.** El formulario de `PERSONALIZAR.md` pide proveedor de analítica, titular, NIF y hosting, y esos datos no llegan a ninguna parte: los textos legales los llevan escritos a mano los `.md` de `src/content/pages/`. Hay que implementarlos (inyectar el script en `BaseLayout`, alimentar las páginas legales) o retirarlos de la interfaz y del formulario. Una configuración que promete lo que no cumple es peor que no tenerla.

---

## SEO — Implementar seo-rules ✅

Implementación domain-agnostic y name-agnostic: ni el dominio ni el nombre del sitio están hardcodeados en el SEO.

- [x] **Crear `src/components/Seo.astro`** que genera todas las etiquetas SEO.
  - `<title>` = `seoTitle || \`${title} — ${site.name}\`` (sufijo desde la config central).
  - `<meta name="description">` = `seoDescription || description`.
  - Favicon derivado del avatar de la configuración (PNG 32/180 e iconos del manifiesto).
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
- [x] **Convertida en `guia-componentes.html`, fuera del sitio publicado.** Un HTML autónomo —estilos, fuente en base64 e imágenes en data URI— que se abre con doble clic, sin servidor ni conexión. Lo genera `scripts/guia-componentes.mjs` al final de cada `npm run build` desde `src/pages/componentes.astro`, que sigue siendo la fuente para que la guía no se quede atrás; después borra `dist/componentes/`. Los enlaces internos absolutos se desactivan (en `file://` apuntarían a la raíz del disco) y un aviso al principio explica qué es el archivo. Verificado: cero peticiones externas al abrirlo.
  - `/componentes` sigue en `excludeFromSitemap` aunque no se publique: el sitemap se escribe antes de que el empaquetador borre la página. En `robotsDisallow` ya no hace falta.
  - Desapareció el enlace del pie y con él el campo `showComponentsLink` de la configuración.
- [x] **La guía se monta sin cabecera de navegación ni pie**: variante `guia` de `BaseLayout` y prop `nav` de `Header`. Arriba queda solo la marca y el cambio de tema; el catálogo no compite con el chrome del sitio.
- [x] **Enlaces de navegación sin subrayado**, en el pie y en el breadcrumb: default `--fg-2`, hover y focus `--fg-0`, página actual `--fg-0` con peso 500. Son filas dentro de un `<nav>`, no texto corrido, así que la señal la lleva el color; el subrayado se mantiene en `prose.css`, donde nada más distingue al enlace del párrafo. Contraste del estado por defecto: 7,8:1 en oscuro y 4,54:1 en claro, ajustado pero sobre el mínimo AA.
  - Documentados una sola vez en la galería, en la sección **Enlaces de navegación**, con los tres estados en vivo; `Footer` y `Breadcrumb` remiten a ella.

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
- [x] **Mejorar accesibilidad:**
  - [x] **Theme toggle**: `aria-label="Modo oscuro"` + `aria-pressed` sincronizado con el tema. Antes decía «Cambiar entre modo claro y oscuro» sin revelar cuál estaba activo, así que el estado solo se podía saber viéndolo. El valor arranca en `false` y lo corrige el script nada más cargar, para no anunciar un estado falso desde el HTML estático.
  - [x] **`CategoryTabs`**: resuelto al revés de como estaba planteado. En vez de completar el patrón de pestañas se retiraron `role="tablist"` y `role="tab"`: ese patrón exige un `role="tabpanel"` con `aria-controls`, y aquí no hay paneles que intercambiar, sino una sola rejilla que se filtra — el lector anunciaba «pestaña» y buscaba un panel inexistente. Quedan como botones de alternancia dentro de un `role="group"`, que es justo donde `aria-pressed` corresponde, y cada uno entra en el orden de tabulación en lugar de compartir un `tabindex` móvil. Se añadió además una región `role="status"` que anuncia el resultado del filtrado, que antes solo se percibía viendo desaparecer tarjetas.
  - [x] **Avatar del header**: `loading="eager"` en cabecera y hero, que están sobre el pliegue; el pie se queda en `lazy`. Diferir una imagen visible de entrada solo retrasa el LCP.
- [x] **Consistencia del filtro de categorías**: el filtro vive solo en la home. `CategoryTabs` lee y **escribe** el hash (`/#investigacion`), así que la vista filtrada es compartible, y escucha `hashchange` para responder a los enlaces internos. Un hash que no es una categoría (`#contenido`) se ignora y conserva el anclaje nativo. El `Breadcrumb` pasa a dos niveles (`Inicio > Proyecto`) para que coincida con el `BreadcrumbList`, y la categoría se muestra como etiqueta enlazada al filtro.
- [x] **Badge de categoría unificado**: `ProjectCard` y `ContentHeader` muestran ya la etiqueta de `site.config.ts` (`Investigación UX`), no el identificador crudo. `data-category` conserva el id porque es lo que filtra `CategoryTabs`. Medido en la tarjeta más estrecha (375 px): el badge ocupa 141 px de 343 y no provoca scroll horizontal.
- [x] **`text-transform: capitalize` retirado del `Badge`**: existía para maquillar el id (`producto` → `Producto`), pero con etiquetas escritas a mano estropeaba el resultado (`Sistemas De Diseño`). El texto se muestra tal cual llega.
- [ ] **Evaluar campo `order` del schema de proyectos**: comprobado, **cero usos** en `src/`; se ordena siempre por `date`. O se implementa la ordenación manual o se quita del esquema, porque hoy invita a rellenar un campo que no hace nada.
- [ ] **Evaluar campo `tags`**: la nota anterior decía que solo se usaba en RSS, pero alimenta también `article:tag` y las `keywords` del JSON-LD (`Seo.astro`) y se muestra en la ficha del proyecto. Lo que falta es navegación: no hay página de etiquetas ni filtro por tag. Decisión pendiente, no arreglo.

---

## Notas

- Hecho: rediseño Hero/Header, detalle de proyecto, configuración central, SEO/GEO completo, arquitectura de URLs aplanada con filtro por hash, desambiguación de slugs, iconos derivados del avatar, guía de componentes como HTML autónomo, accesibilidad y documentación.
- Queda: contenido real (los 13 proyectos ficticios y la imagen OG), los dos campos huérfanos de la configuración, dos decisiones menores de esquema y los ajustes previos a publicar.
- **Nada de lo pendiente bloquea un despliegue funcional**: el sitio compila, valida y se sirve correctamente tal cual.

---

## Antes de publicar

> Pasos de quien instala el proyecto, no deuda pendiente del repositorio.

1. **Poner el dominio de destino** en `url` de `site.config.ts` — el que sea; ver «Tu dominio» en `PERSONALIZAR.md`.
2. **Sustituir las imágenes de marca**: `public/og/default.png` (1200×630), el avatar y la imagen del hero. El favicon y los iconos de móvil salen del avatar, así que no hay que preparar nada más.
3. **Decidir qué hacer con los 13 proyectos de ejemplo**: son ficticios y varias portadas no representan su contenido (ver abajo).
4. Ejecutar `/personalizar` hace el paso 1 y sustituye nombre y correo en las páginas legales.

---

## Próximas 3 tareas propuestas

1. **Commitear el trabajo pendiente.** El árbol acumula tres tandas sin commitear —
   accesibilidad, iconos derivados del avatar y guía de componentes— y conviene separarlas.
   Sin olvidar los archivos nuevos: `git add src/lib/brand.ts src/components/Favicon.astro
   src/pages/site.webmanifest.ts scripts/ src/assets/ guia-componentes.html`, más el borrado
   de `public/favicon.svg` y `public/favicon.ico`.

2. **Resolver `analytics` y `legal`**: implementarlos o retirarlos de `SiteConfig` y del
   formulario. Es lo único de la configuración que promete algo que el sitio no cumple.

3. **Revisar las portadas de los proyectos de ejemplo.**
   - Dos no corresponden a su caso: `libreria-figma-startup.md` usa el logotipo de una marca registrada y `estudio-usuarios-mayores.md` una escena de cocina.
   - Si los proyectos se van a sustituir por casos reales, esto se resuelve solo.

~~**Limpiar dependencias**~~: hecho. Las tres se han desinstalado y el CSS de producción
pasó de 75,9 kB a 13,6 kB por página. Junto con esto se activó `prefetch` en
`astro.config.ts` y se añadió `srcset`/`sizes` al hero y a las portadas de proyecto.
