# Prompt — Landing de producto de «Portfolio UX»

> Copia todo lo que hay debajo de la línea y pásaselo al agente.

---

## Qué hay que construir

Una **landing page independiente** para promocionar **Portfolio UX**, una plantilla de portfolio para diseñadores UX que la gente puede clonar o descargar y publicar como sitio propio.

**Es una página suelta, no forma parte del producto.** Nada de Astro, npm, frameworks, build ni dependencias externas. Tres archivos y punto:

```
index.html
styles.css
main.js
```

Se abre con doble clic y se publica subiendo la carpeta a cualquier hosting estático. Todo el CSS es plano y escrito a mano: la estética del portfolio se **imita**, no se importa.

## El producto que promociona (ficha verificada — usa solo estos hechos)

**Portfolio UX** es una plantilla de portfolio en **Astro 7**, de salida estática y en español, para diseñadores UX que quieren publicar sus casos de estudio sin programar.

- **Un solo archivo de configuración** (`site.config.ts`): dominio, idioma, identidad, contacto, imágenes, navegación, redes, textos del hero, categorías y ajustes SEO. No hay ni una URL escrita a mano en el código.
- **Personalización asistida por IA**: rellenas el formulario de `PERSONALIZAR.md`, ejecutas `/personalizar` en Claude Code y el agente escribe la configuración, las páginas legales y el README. También se puede hacer a mano.
- **Casos de estudio en Markdown** con frontmatter tipado: título, descripción, categoría, portada, texto alternativo, fecha, etiquetas, borradores y ajustes de SEO propios. El nombre del archivo es la URL.
- **Portada con filtro por categoría** — Todo, Diseño de Producto, Investigación UX y Sistemas de Diseño — sobre una rejilla de tarjetas de proyecto.
- **Página de detalle** con miga de pan, portada optimizada, contenido y bloque de «Más proyectos» de la misma categoría.
- **Páginas de contenido en Markdown**: Acerca de, Servicios y las cuatro legales (aviso legal, privacidad, cookies, términos).
- **Modo claro / oscuro** con design tokens: respeta la preferencia del sistema y recuerda la elección.
- **SEO y GEO listos**: canonical, Open Graph, Twitter Cards y datos estructurados de Schema.org (`Person`, `CreativeWork`, `BreadcrumbList`, `ItemList`), con recorte automático de títulos y descripciones a los límites de Google.
- **RSS, sitemap.xml, robots.txt y webmanifest** generados a partir del dominio configurado.
- **Guía de componentes** (`guia-componentes.html`): catálogo del sistema de diseño con las props de cada componente, un ejemplo de uso y una previsualización en vivo, en un HTML autónomo que se abre sin servidor ni conexión. Se regenera en cada `npm run build`.
- **Página 404** propia, accesibilidad cuidada (foco visible, `alt` obligatorio, filtros anunciados a lectores de pantalla) y tipografía Geist Variable autoalojada.
- **Despliegue flexible**: dominio propio o subdirectorio; `PUBLIC_SITE_URL` permite previsualizaciones sin ensuciar el canonical.
- **Documentación en español**: `README.md`, `PERSONALIZAR.md`, `docs/proyectos.md`, `docs/paginas.md`, `docs/seo.md`.
- **Requisito**: Node.js 22.12 o superior. `npm install` → `npm run dev` → `localhost:4321`.
- Viene con **13 casos de estudio de ejemplo** y una identidad ficticia que se sustituyen al personalizar.

No añadas ninguna función que no esté en esta lista.

## Público

1. **Diseñador UX junior o en transición** que necesita portfolio ya y no sabe programar.
2. **Diseñador senior o freelance** que quiere un sitio rápido, sobrio y con buen SEO sin pagar Framer o Webflow todos los meses.
3. **Diseñador que ya usa IA** y quiere clonar, ejecutar `/personalizar` y publicarlo esa misma tarde.

Escribe para el primero sin aburrir al segundo.

## Tono

Español de España, directo y sin humo. Frases cortas, habla de tú. Nada de «revoluciona tu carrera» ni superlativos de agencia: esto se vende explicando qué hace y cuánto se tarda.

## Enlaces

- **Demo en vivo**: `https://juanpol.dev/proyectos/portfolio-ux`
- **Repositorio y descarga**: aún sin URL pública. Pon `href="#"` y deja un comentario `<!-- TODO: URL del repo -->`.
- **Autoría (pie)**: Juanpol (`https://www.juanpol.dev`) y la Comunidad UX Fomo (`https://www.uxfomo.com`).

## Estética

Copia a mano el sistema de diseño del producto — que la landing se parezca al portfolio es parte del argumento de venta:

```css
/* Neutros (escala Tailwind) */
--neutral-50:#fafafa; --neutral-100:#f5f5f5; --neutral-200:#e5e5e5; --neutral-300:#d4d4d4;
--neutral-400:#a3a3a3; --neutral-500:#737373; --neutral-600:#525252; --neutral-700:#404040;
--neutral-800:#262626; --neutral-900:#171717; --neutral-950:#0a0a0a;

/* Oscuro: fondo #0a0a0a, superficie #171717, texto #fafafa, borde #262626
   Claro:  fondo #fafafa, superficie #f5f5f5, texto #0a0a0a, borde #e5e5e5 */

--radius-sm:8px; --radius-md:16px; --radius-full:999px;
--max-width:1536px; --reading-width:768px;
/* Espaciado en rem: 0.25 0.5 0.75 1 1.25 1.5 2 2.5 3.5 4 */
```

- **Sin color de acento.** Todo neutro. El botón primario es sólido invertido (fondo oscuro sobre claro, y al revés en modo oscuro); el secundario, transparente con borde de 1 px.
- **Tipografía**: Geist Variable si puedes servirla, con `system-ui` de respaldo. Titular del hero `clamp(2.5rem, 5vw, 3.4375rem)`, peso 600, `line-height` 1.1. Cuerpo 1rem / 1.6.
- **Modo claro y oscuro** con conmutador en la cabecera, misma pieza que el portfolio: se respeta `prefers-color-scheme` y la elección se guarda en `localStorage`.
- Bordes de 1 px en lugar de sombras, mucho aire, jerarquía tipográfica fuerte.
- La referencia del hero (sketch.com) sirve por su **composición**, no por su color: **no copies el degradado rosa**. Como mucho, un lavado neutro muy sutil detrás del hero.

## Bloque 1 — Hero

Composición tipo sketch.com:

- Izquierda: **`h1` enorme a dos líneas**, con la promesa concreta (un portfolio UX publicado hoy, sin programar).
- Derecha, alineado arriba: **párrafo de una o dos frases** explicando qué es Portfolio UX, y debajo el **botón primario de descarga** (`Descargar` o `Clonar el repositorio`) con icono. Bajo el botón, en letra pequeña y gris: `Requiere Node.js 22.12 o superior`. Junto al primario, un secundario `Ver la demo`.
- En móvil, todo a una columna: titular, párrafo, botón.
- **Debajo, ocupando el ancho completo, va una maqueta interactiva del portfolio que se construirá aparte.** En este encargo **no la construyas**: deja su hueco montado y vacío (siguiente apartado).

### El hueco de la maqueta (no lo rellenes)

Bajo el hero va a ir una recreación interactiva de la portada del portfolio, con sus filtros funcionando. **La construiremos en un segundo encargo.** Aquí lo único que hay que dejar es el sitio, correctamente dimensionado, para que después entre sin rehacer nada:

```html
<!-- Maqueta interactiva de la portada del portfolio. Se añade en un segundo
     encargo: no rellenar este contenedor. -->
<div id="hero-mockup" class="hero-mockup" aria-hidden="true"></div>
```

Cómo debe quedar el hueco:

- **A ancho completo**, sin los márgenes del contenido, y **recortado por el borde inferior de la pantalla**: se ve la parte de arriba y el resto se corta, como en la referencia.
- **Proporción 16:10** y `max-width` de 1400 px, centrado. En móvil, la misma proporción con los cantos redondeados más pequeños.
- Marcado como marco de navegador: radio de 16 px arriba, borde de 1 px y una sombra suave que lo despegue del fondo. Ligera perspectiva o inclinación si queda bien.
- Relleno con un **color de superficie plano** (`--surface`) y nada más: ni texto de relleno, ni «placeholder», ni imagen de sustitución.
- El `min-height` no puede depender del contenido: el hueco tiene que reservar su espacio aunque esté vacío, para que el hero se vea igual antes y después.
- `aria-hidden="true"` mientras esté vacío. Cuando se llene, se quitará.

El resto de la landing tiene que verse terminada con ese hueco vacío: no dependas de la maqueta para explicar nada.

## Bloques siguientes

Cada bloque lleva su ancla, y **casi todos llevan una pieza de interfaz recreada en HTML y CSS** — mini-maquetas estáticas, no capturas. Estas sí van en este encargo: son lo que da a entender el producto sin instalarlo.

### 2. ¿Para qué usar Portfolio UX? (`#para-que`)

El problema y la solución en dos frases, y una rejilla de seis tarjetas. Cada tarjeta: icono, título de dos a cuatro palabras, dos líneas de texto y **una micro-maqueta**:

- *Se configura en un archivo* → fragmento de `site.config.ts` en un bloque de código con resaltado sobrio y las líneas clave marcadas (`url`, `name`, `email`).
- *Casos de estudio en Markdown* → fragmento de un `.md` con su frontmatter.
- *SEO listo de fábrica* → las etiquetas `<meta>` y un `<script type="application/ld+json">` recortado.
- *Claro y oscuro* → dos rectángulos gemelos, uno en cada tema, o un conmutador que alterna una tarjeta de ejemplo.
- *Guía de componentes* → miniatura del catálogo: un botón con sus props al lado.
- *Sin cuota mensual* → nada, o un simple `0 €/mes` grande.

### 3. ¿Para quién es? (`#para-quien`)

Tres columnas con los tres perfiles del apartado «Público»: a quién le sirve y qué consigue. Debajo, un bloque corto y honesto de **«Para quién no es»**: quien quiera un editor visual de arrastrar y soltar, un blog con backend o una tienda. Filtra expectativas y ahorra soporte.

### 4. Cómo instalarlo (`#instalacion`)

Cuatro pasos numerados junto a una **ventana de terminal falsa** (barra de tres puntos, fondo oscuro, texto monoespaciado, prompt `$`) donde se ven los comandos ejecutándose:

1. Requisitos: Node.js ≥ 22.12.
2. Clonar el repositorio o descargar el ZIP.
3. `npm install` y `npm run dev` → `localhost:4321`.
4. Hacerlo tuyo: editar `site.config.ts`, o rellenar `PERSONALIZAR.md` y ejecutar `/personalizar` en Claude Code.

Cada bloque de código con **botón de copiar** (`navigator.clipboard`, con confirmación visual de dos segundos). Cierra con el despliegue: `npm run build` genera `dist/`, que se sube a Netlify, Vercel, GitHub Pages o cualquier hosting estático. Da un tiempo realista de puesta en marcha, sin adornarlo.

### 5. Documentación (`#documentacion`)

Seis tarjetas con aspecto de archivo (icono de documento, nombre en monoespaciado) y una línea de para qué sirve cada una: `README.md`, `PERSONALIZAR.md`, `docs/proyectos.md`, `docs/paginas.md`, `docs/seo.md` y `guia-componentes.html`. Destaca esta última con una miniatura de la guía y la frase de que se abre con doble clic, sin servidor ni conexión. Menciona que todo está en español.

### 6. Casos de uso (`#casos-de-uso`)

Tres o cuatro escenarios, cada uno con su maqueta pequeña de la pantalla que lo resuelve:

- **Buscar trabajo** → la portada con los casos de estudio.
- **Escaparate de freelance** → la página de Servicios.
- **Repositorio de investigación** → el filtro de Investigación UX activo.
- **Sitio de un estudio pequeño** → la ficha de proyecto con su miga de pan.

Sin testimonios ni logotipos: no hay clientes que enseñar todavía.

### 7. Preguntas frecuentes (`#faq`)

Acordeón con `<details>`/`<summary>` (accesible con teclado de serie) y marcado `FAQPage` de Schema.org en un `<script type="application/ld+json">`. Como mínimo: ¿hay que saber programar?; ¿puedo usar mi propio dominio?; ¿cómo añado un caso de estudio?; ¿puedo cambiar colores y tipografía?; ¿funciona sin Claude Code?; ¿dónde lo publico y cuánto cuesta el hosting?; ¿qué licencia tiene?; ¿se puede quitar el crédito del pie?; ¿recibe actualizaciones? Respuestas de tres líneas como mucho, basadas en la ficha.

### 8. Descarga (`#descarga`)

El bloque de conversión, a ancho completo y con contraste invertido respecto al resto de la página. Dos vías, en dos tarjetas: **clonar** (`git clone …` copiable) y **descargar el ZIP** (botón primario grande). Debajo, en pequeño: qué te llevas, el requisito de Node y la licencia.

### 9. Soporte personalizado (`#soporte`)

Qué se ofrece más allá del repositorio: puesta en marcha, migración de contenidos, personalización visual y revisión del portfolio. Qué incluye cada cosa y cómo se contrata. Sin precio todavía: pon `A consultar` y un CTA de contacto con `href="#"` más `<!-- TODO: contacto de soporte -->`. Distínguelo con claridad de lo gratuito para que nadie se sienta engañado.

### 10. Tutoriales (`#tutoriales`)

Rejilla de vídeos o artículos con miniatura, título y duración. **Todavía no existen**: monta el estado vacío honesto — «En preparación» — con un enlace para avisar cuando salgan, y deja la rejilla lista en el HTML comentada para cuando haya contenido. Nada de tarjetas falsas.

### 11. CTA final y pie

Repite la descarga en una franja final. Pie con la autoría (Juanpol y la Comunidad UX Fomo, enlazados), el repositorio, la demo y la licencia.

### Navegación

Cabecera fija y discreta con anclas a `#para-que`, `#instalacion`, `#documentacion`, `#faq` y `#tutoriales`, el conmutador de tema y un botón `Descargar` siempre visible. En móvil se reduce a marca, tema y descarga.

## Requisitos técnicos

- **Cero dependencias**: nada de CDN, frameworks ni fuentes de terceros salvo, como mucho, el archivo de Geist. Los iconos, en SVG en línea.
- **Responsive** de 320 px a 1536 px. Sin scroll horizontal. Las maquetas de interfaz se simplifican en móvil (menos columnas), no se encogen hasta ser ilegibles.
- **Accesible**: contraste AA, un solo `h1`, jerarquía de encabezados correcta, foco visible, todo lo interactivo manejable con teclado, `alt` en todas las imágenes, `prefers-reduced-motion` respetado. Las mini-maquetas de interfaz son decorativas: `aria-hidden`.
- **SEO**: `title`, `description`, canonical, Open Graph y Twitter Card con imagen de 1200×630, y datos estructurados `SoftwareApplication` más `FAQPage`.
- **Rendimiento**: `main.js` por debajo de las 100 líneas (tema, copiar al portapapeles y aparición al hacer scroll; el acordeón no necesita JS). Imágenes con `width` y `height`, `loading="lazy"` fuera del hero.
- **Animación sutil**: aparición al hacer scroll con `IntersectionObserver` y poco más.
- CSS ordenado por bloques y comentado en español, para que se pueda tocar sin herramientas.

## Criterios de aceptación

- La página funciona abriendo `index.html` con doble clic, sin servidor ni instalación.
- El hueco de la maqueta está montado, vacío y con su espacio reservado: la página se ve terminada sin él.
- Claro y oscuro revisados los dos, incluidas las maquetas de interfaz.
- Cada afirmación se corresponde con algo de la ficha. Cero funciones inventadas.
- Los once bloques están, con sus anclas, y la navegación lleva a ellos.
- Los enlaces que aún no existen son `href="#"` con su `<!-- TODO -->`.

## Entrega

1. `index.html`, `styles.css` y `main.js`.
2. Los textos finales de cada bloque, escritos (nada de *lorem ipsum*).
3. La lista de pendientes: URL del repositorio, contacto de soporte, licencia, precio y vídeos.
