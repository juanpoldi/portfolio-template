# Personalizar el portfolio

[English](CUSTOMIZE.md) · **Español**

Este portfolio viene con textos de ejemplo genéricos —«Your Name», «Category 1», «Page 1», «Link 1»— que marcan dónde va cada cosa. Para hacerlo tuyo hay que sustituirlos por los tuyos.

**Dos formas de hacerlo:**

- **Con un agente.** Rellena el formulario de abajo y ejecuta `/personalizar` en Claude Code. Se encarga de todo: la configuración, las páginas legales y el README.
- **A mano.** Rellena el formulario como referencia y copia los valores a `site.config.ts`. Luego repasa la lista de la sección «Qué hay que tocar».

---

## Tu dominio

El proyecto no está atado a ningún dominio: funciona en el que sea. Lo declaras **en un solo sitio**, el campo `url` de `site.config.ts`, y de ahí salen solos el canonical de cada página, las etiquetas Open Graph, el `sitemap.xml`, el feed RSS y el `robots.txt`. No hay ninguna URL escrita a mano en el código.

```ts
// site.config.ts
url: 'https://midominio.com',   // el tuyo, sin barra final
```

**`url` tiene que ser un origen, sin subcarpeta.** Sirven `https://midominio.com`, `https://www.midominio.com` y `https://portfolio.midominio.com`. La subcarpeta, si la hay, va aparte, en `basePath`.

### Si publicas en una subcarpeta

Cuando el sitio no cuelga de la raíz del dominio —GitHub Pages servido bajo `/nombre-del-repo`, por ejemplo—, declara esa subruta en `basePath`:

```ts
// site.config.ts
url: 'https://miusuario.github.io',
basePath: '/mi-portfolio',      // '/' si cuelga de la raíz
```

De ahí salen con el prefijo correcto todos los enlaces, las imágenes, el canonical, el sitemap, el manifiesto y el `robots.txt`. Da igual cómo lo escribas (`mi-portfolio`, `/mi-portfolio/`, `mi/portfolio`): se normaliza solo.

En despliegues de previsualización puedes definir la variable de entorno `PUBLIC_BASE_PATH`, que tiene prioridad sobre `basePath`, igual que `PUBLIC_SITE_URL` la tiene sobre `url`.

> Dos avisos sobre las subcarpetas: `robots.txt` solo lo leen los rastreadores en la raíz del dominio (en una subcarpeta se genera, pero no se respeta), y **hay que reiniciar `npm run dev`** después de cambiar `basePath`.

**Si todavía no sabes cuál será.** Deja el valor de ejemplo y sigue trabajando: el sitio compila y se ve igual en `npm run dev`. Lo único que queda mal hasta que lo pongas son las URLs absolutas —canonical, imágenes al compartir, sitemap—, así que basta con cambiarlo antes de publicar de verdad.

**Si lo cambias más adelante**, es un único valor: edítalo y vuelve a compilar. Nada más hay que tocar.

**En despliegues de previsualización** (Netlify, Vercel, ramas de prueba), define la variable de entorno `PUBLIC_SITE_URL` con la URL temporal: tiene prioridad sobre `site.config.ts`, así que las previews no ensucian el canonical del sitio real.

> Después de cambiar el dominio, **reinicia `npm run dev`**: ese valor se lee al arrancar y no se recarga en caliente.

---

## Tu idioma

La plantilla viene **en inglés**. El idioma se declara en una sola línea, justo encima de la configuración:

```ts
// site.config.ts
const lang = 'en';   // 'en' y 'es' vienen incluidos
```

Ese valor elige el idioma de todo el portfolio:

- **El contenido de ejemplo.** Las páginas y los proyectos viven en una carpeta por idioma (`src/content/pages/en/`, `src/content/pages/es/`, y lo mismo en `projects/`), y solo se publica la del idioma elegido. Los textos de ejemplo de `site.config.ts` —nombre, titular, categorías, menú, pie— también salen en ese idioma.
- **La interfaz.** Pone el `lang` del `<html>`, elige los textos que la plantilla escribe por su cuenta (los rótulos del menú, «All», la página de error, las etiquetas para lectores de pantalla) y, si no declaras `locale`, deriva el `og:locale` (`en` → `en_US`, `pt-BR` → `pt_BR`).

Al personalizar, tu contenido lo escribes tú en tu idioma: los textos de `site.config.ts` y los Markdown de tu carpeta. Las carpetas de los otros idiomas puedes borrarlas.

Para un idioma que no viene incluido, copia las carpetas `en/` de `src/content/pages/` y `src/content/projects/` con el código de tu idioma (`fr/`, `pt/`…). Si falta la carpeta, el build se detiene y te lo dice.

Si pones un idioma que no está en `src/i18n/`, el build se detiene con instrucciones en vez de publicar un sitio a medio traducir. Añadirlo es copiar un archivo: está explicado en [docs/languages.es.md](docs/languages.es.md), junto con cómo traducir también las URLs.

---

## Formulario

Copia este bloque, rellénalo y pásaselo al agente (o tenlo al lado mientras editas).

```yaml
# ─── Obligatorio ────────────────────────────────────────────────
dominio: https://tudominio.com    # dónde vas a publicarlo; sin barra final ni subcarpeta (ver «Tu dominio»)
subruta: /                        # '/' si cuelga de la raíz; '/mi-portfolio' si va en una subcarpeta
nombre: Tu Nombre
nombre_portfolio: Tu Nombre       # el título de la home y el sufijo del resto; puede ser distinto de «nombre»
email: hola@tudominio.com

# ─── Opcional ───────────────────────────────────────────────────
nombre_corto:                     # para el acceso directo del móvil; Android corta sobre los 12 caracteres

# ─── Identidad ──────────────────────────────────────────────────
rol: Fotógrafa                    # tu profesión (desarrolladora, ilustrador, arquitecta…); aparece en los datos estructurados
tagline: Portfolio Template       # descriptor corto; a mano para tus textos, no alimenta ninguna etiqueta
descripcion: >                    # pie de página y respaldo SEO (máx. 160 caracteres)
  Fotógrafa de producto y retrato para marcas pequeñas.
descripcion_home: >               # meta description de la home (máx. 160 caracteres)
  Fotógrafa en Madrid: producto, retrato y campañas para marcas pequeñas y estudios.

# ─── Contacto (opcional) ────────────────────────────────────────
telefono:                         # déjalo vacío si no quieres publicarlo
ubicacion: Madrid, España

# ─── Idioma ─────────────────────────────────────────────────────
# La plantilla trae 'en' y 'es'. Para otro idioma hay que añadirlo
# a src/i18n/ (ver docs/languages.es.md), o el build se detiene con
# instrucciones.
idioma: en
locale:                           # opcional: si lo dejas vacío se deriva del idioma (en → en_US)

# ─── Redes ──────────────────────────────────────────────────────
# Formato: plataforma | url | handle (el handle solo para X/Twitter)
# Iconos válidos abajo. Borra las que no uses.
redes:
  - linkedin | https://www.linkedin.com/in/tu-perfil
  - github   | https://github.com/tu-usuario
  - instagram | https://www.instagram.com/tu-usuario

# ─── Hero (la portada de la home) ───────────────────────────────
hero_titulo: Fotografía que cuenta lo que hace tu marca   # máx. 60
hero_intro: >
  Dos frases sobre lo que haces y para quién.
hero_imagen: src/assets/mi-portada.jpg   # opcional: en blanco se pinta un marcador
hero_imagen_alt: Qué se ve en la imagen
hero_cta_1: About | /about | ph:arrow-right | primary
hero_cta_2: Services | /services | ph:briefcase | secondary

# ─── Imágenes ───────────────────────────────────────────────────
avatar: src/assets/avatar.jpg     # tu foto: cuadrada y de 512 px o más.
                                  # Un archivo en src/assets/ o una URL (https://…).
                                  # De aquí sale también el favicon y los iconos de móvil.
icono:                            # opcional: otra imagen para el favicon, si no quieres tu foto
og_image: /og/default.png         # imagen al compartir, 1200×630
color_claro: '#fafafa'            # color de la barra del navegador
color_oscuro: '#0a0a0a'

# ─── Navegación de la cabecera ──────────────────────────────────
# Formato: etiqueta | ruta | icono | primary|secondary
navegacion:
  - About    | /about    | ph:user      | primary
  - Services | /services | ph:briefcase | secondary

# ─── Texto del pie (opcional) ───────────────────────────────────
# Va debajo de los enlaces legales. Texto plano, sin HTML ni Markdown.
# No sustituye al crédito de la plantilla, que vive en la isla flotante.
nota_pie: 

# ─── Categorías de proyectos ────────────────────────────────────
# El identificador es lo que escribes en el `category` de cada
# proyecto. Sin espacios ni tildes. Puedes tener las que quieras.
categorias:
  category-1: Producto | Descripción para el SEO de la categoría.
  category-2: Retrato | Descripción para el SEO de la categoría.
  category-3: Campañas | Descripción para el SEO de la categoría.

# ─── Datos legales (para el aviso legal y la privacidad) ────────
titular: Tu Nombre Completo
nif_cif:                          # opcional
proveedor_hosting:                # opcional, p. ej. Netlify

# ─── Analítica (opcional) ───────────────────────────────────────
analytics_proveedor:              # plausible | umami | vacío
analytics_script:
analytics_dominio:

# ─── Contenido de ejemplo ───────────────────────────────────────
borrar_proyectos_ejemplo: no      # si | no — hay 6 proyectos de ejemplo por idioma
```

### Iconos disponibles para las redes

Son de [Phosphor](https://phosphoricons.com). **Un icono que no existe rompe el build**, y los logos llevan sufijo `-logo`:

`ph:linkedin-logo` · `ph:github-logo` · `ph:x-logo` · `ph:dribbble-logo` · `ph:behance-logo` · `ph:instagram-logo` · `ph:medium-logo` · `ph:mastodon-logo` · `ph:figma-logo` · `ph:read-cv-logo` · `ph:youtube-logo` · `ph:threads-logo` · `ph:tiktok-logo`

El correo y el teléfono se añaden solos desde `email` y `telefono`: no hace falta ponerlos aquí.

---

## Qué hay que tocar

| Archivo | Qué contiene |
|---|---|
| `site.config.ts` | Todo el formulario de arriba. |
| `src/content/pages/<idioma>/about.md` | «Page 1»: una página libre en Markdown (biografía, experiencia…). |
| `src/content/pages/<idioma>/services.md` | «Page 2»: otra página libre en Markdown (servicios, proceso…). |
| `src/content/pages/<idioma>/legal-notice.md` | Plantilla legal genérica, con marcadores visibles. |
| `src/content/pages/<idioma>/privacy.md` | Plantilla legal genérica, con marcadores visibles. |
| `src/content/pages/<idioma>/cookies.md` | Plantilla legal genérica, con marcadores visibles. |
| `src/content/pages/<idioma>/terms.md` | Plantilla legal genérica, con marcadores visibles. |
| `src/content/projects/<idioma>/*.md` | 6 proyectos de ejemplo. Añade tantos como quieras. |

`<idioma>` es `en` o `es`, según `lang`. Cada archivo de ejemplo explica en su propio texto cómo se escribe.

**Las cuatro páginas legales son un punto de partida, no asesoramiento legal.** Están escritas en neutro, con marcadores visibles del tipo `[your company]` y un aviso al principio de cada una. Hay que rellenar esos huecos y comprobar qué exige la normativa de tu país antes de publicar.

**El correo aparece dentro del texto de las páginas legales y de «Page 2».** No se sustituye solo: hay que editarlo (o dejar que `/personalizar` lo haga).

---

## Después de personalizar

1. **Pon tu avatar.** Copia tu foto en `src/assets/` (cuadrada, 512 px o más) y apunta `avatar` a ella. De esa imagen salen también el favicon del navegador y los iconos de iOS y Android: no hay que preparar ningún tamaño a mano.
2. **Sustituye `public/og/default.png`** (1200×630), que es lo que se ve al compartir el sitio, y **cambia la imagen del hero**. Si alguna imagen es una URL, añade su dominio a `remoteImageHosts` o **el build fallará**.
3. **Sustituye los proyectos de ejemplo** por los tuyos, siguiendo [docs/projects.es.md](docs/projects.es.md). Son marcadores: bórralos cuando tengas los tuyos.
4. **Comprueba que todo va bien:**

   ```bash
   npm run build
   ```

5. **Publica**: sube el contenido de `dist/` a tu hosting y apunta ahí el dominio que pusiste en `url`. Si acabas publicando en otro, cambia ese valor y vuelve a compilar.

---

## Cosas que conviene saber

**Tras cambiar `site.config.ts`, reinicia `npm run dev`** si has tocado el dominio, `remoteImageHosts` o las exclusiones del sitemap: esos valores se leen al arrancar y no se recargan en caliente.

**Dónde va cada imagen.** Las tuyas, en `src/assets/`: Astro las optimiza y de ahí puede generar los iconos. Las de `public/` se sirven tal cual, sin optimizar, y no valen como avatar. Y cualquier dominio del que cargues imágenes por URL debe estar en `remoteImageHosts`, o el build falla.

**El dominio va todo en la sección [«Tu dominio»](#tu-dominio)**: qué formatos valen, qué hacer si aún no lo tienes y cómo usar `PUBLIC_SITE_URL` en las previsualizaciones.
