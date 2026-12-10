# Customize the portfolio

**English** · [Español](#espanol)

This portfolio ships with generic sample text —"Your Name", "Category 1", "Page 1", "Link 1"— that marks where everything goes. To make it yours, replace it with your own.

**Two ways to do it:**

- **With an agent.** Fill in the form below and run `/personalizar` in Claude Code. It takes care of everything: the configuration, the legal pages and the README.
- **By hand.** Fill in the form as a reference and copy the values into `site.config.ts`. Then go through the list in the "What to edit" section.

---

## Your domain

The project isn't tied to any domain: it works on whichever one you use. You declare it **in a single place**, the `url` field in `site.config.ts`, and from there everything else follows: each page's canonical, the Open Graph tags, `sitemap.xml`, the RSS feed and `robots.txt`. There isn't a single hardcoded URL in the code.

```ts
// site.config.ts
url: 'https://mydomain.com',   // yours, no trailing slash
```

**`url` must be an origin, with no subfolder.** `https://mydomain.com`, `https://www.mydomain.com` and `https://portfolio.mydomain.com` all work. The subfolder, if there is one, goes separately, in `basePath`.

### If you publish in a subfolder

When the site doesn't hang from the domain root —GitHub Pages served under `/repo-name`, for example—, declare that subpath in `basePath`:

```ts
// site.config.ts
url: 'https://myuser.github.io',
basePath: '/my-portfolio',      // '/' if it hangs from the root
```

From there, every link, image, canonical, the sitemap, the manifest and `robots.txt` get the right prefix. It doesn't matter how you write it (`my-portfolio`, `/my-portfolio/`, `my/portfolio`): it's normalized automatically.

In preview deployments you can set the `PUBLIC_BASE_PATH` environment variable, which takes precedence over `basePath`, just as `PUBLIC_SITE_URL` does over `url`.

> Two caveats about subfolders: crawlers only read `robots.txt` at the domain root (in a subfolder it's generated but not honored), and **you have to restart `npm run dev`** after changing `basePath`.

**If you don't know it yet.** Leave the sample value and keep working: the site builds and looks the same in `npm run dev`. The only things that stay wrong until you set it are the absolute URLs —canonical, share images, sitemap—, so just change it before you actually publish.

**If you change it later**, it's a single value: edit it and rebuild. Nothing else needs touching.

**In preview deployments** (Netlify, Vercel, test branches), set the `PUBLIC_SITE_URL` environment variable to the temporary URL: it takes precedence over `site.config.ts`, so previews don't pollute the real site's canonical.

> After changing the domain, **restart `npm run dev`**: that value is read at startup and isn't hot-reloaded.

---

## Your language

The template comes **in English**. The language is declared on a single line, right above the configuration:

```ts
// site.config.ts
const lang = 'en';   // 'en' and 'es' are included
```

That value sets the language of the whole portfolio:

- **The sample content.** Pages and projects live in one folder per language (`src/content/pages/en/`, `src/content/pages/es/`, and the same in `projects/`), and only the one for the chosen language is published. The sample text in `site.config.ts` —name, headline, categories, menu, footer— also comes in that language.
- **The interface.** It sets the `lang` of `<html>`, picks the text the template writes on its own (menu labels, "All", the error page, screen reader labels) and, if you don't declare `locale`, derives `og:locale` (`en` → `en_US`, `pt-BR` → `pt_BR`).

When you customize, you write your content yourself, in your language: the text in `site.config.ts` and the Markdown files in your folder. You can delete the folders for the other languages.

For a language that isn't included, copy the `en/` folders in `src/content/pages/` and `src/content/projects/` using your language code (`fr/`, `pt/`…). If the folder is missing, the build stops and tells you.

If you set a language that isn't in `src/i18n/`, the build stops with instructions instead of publishing a half-translated site. Adding one means copying a file: it's explained in [docs/idiomas.md](docs/idiomas.md), along with how to translate the URLs too.

---

## Form

Copy this block, fill it in and hand it to the agent (or keep it next to you while you edit).

```yaml
# ─── Required ───────────────────────────────────────────────────
domain: https://yourdomain.com    # where you'll publish it; no trailing slash or subfolder (see "Your domain")
base_path: /                      # '/' if it hangs from the root; '/my-portfolio' if it lives in a subfolder
name: Your Name
portfolio_name: Your Name         # the home page title and the suffix for the rest; can differ from "name"
email: hello@yourdomain.com

# ─── Optional ───────────────────────────────────────────────────
short_name:                       # for the mobile home screen shortcut; Android truncates around 12 characters

# ─── Identity ───────────────────────────────────────────────────
role: Photographer                # your profession (developer, illustrator, architect…); shows up in the structured data
tagline: Portfolio Template       # short descriptor; handy for your own copy, doesn't feed any tag
description: >                    # footer and SEO fallback (max. 160 characters)
  Product and portrait photographer for small brands.
home_description: >               # home page meta description (max. 160 characters)
  Photographer in Madrid: product, portrait and campaigns for small brands and studios.

# ─── Contact (optional) ─────────────────────────────────────────
phone:                            # leave it empty if you don't want to publish it
location: Madrid, Spain

# ─── Language ───────────────────────────────────────────────────
# The template includes 'en' and 'es'. Any other language has to be
# added to src/i18n/ (see docs/idiomas.md), or the build stops with
# instructions.
language: en
locale:                           # optional: if left empty it's derived from the language (en → en_US)

# ─── Socials ────────────────────────────────────────────────────
# Format: platform | url | handle (the handle only for X/Twitter)
# Valid icons below. Delete the ones you don't use.
socials:
  - linkedin | https://www.linkedin.com/in/your-profile
  - github   | https://github.com/your-user
  - instagram | https://www.instagram.com/your-user

# ─── Hero (the top of the home page) ────────────────────────────
hero_title: Photography that shows what your brand does   # max. 60
hero_intro: >
  Two sentences about what you do and who for.
hero_image: src/assets/my-cover.jpg   # optional: if blank, a placeholder is drawn
hero_image_alt: What the image shows
hero_cta_1: About | /about | ph:arrow-right | primary
hero_cta_2: Services | /services | ph:briefcase | secondary

# ─── Images ─────────────────────────────────────────────────────
avatar: src/assets/avatar.jpg     # your photo: square, 512 px or larger.
                                  # A file in src/assets/ or a URL (https://…).
                                  # The favicon and mobile icons are generated from it too.
icon:                             # optional: a different image for the favicon, if you don't want your photo
og_image: /og/default.png         # share image, 1200×630
light_color: '#fafafa'            # browser bar color
dark_color: '#0a0a0a'

# ─── Header navigation ──────────────────────────────────────────
# Format: label | path | icon | primary|secondary
navigation:
  - About    | /about    | ph:user      | primary
  - Services | /services | ph:briefcase | secondary

# ─── Footer text (optional) ─────────────────────────────────────
# Goes below the legal links. Plain text, no HTML or Markdown.
# It doesn't replace the template credit, which lives in the floating island.
footer_note: 

# ─── Project categories ─────────────────────────────────────────
# The identifier is what you write in each project's `category`.
# No spaces or accents. Have as many as you like.
categories:
  category-1: Product | SEO description for the category.
  category-2: Portrait | SEO description for the category.
  category-3: Campaigns | SEO description for the category.

# ─── Legal details (for the legal notice and privacy policy) ────
owner: Your Full Name
tax_id:                           # optional
hosting_provider:                 # optional, e.g. Netlify

# ─── Analytics (optional) ───────────────────────────────────────
analytics_provider:               # plausible | umami | empty
analytics_script:
analytics_domain:

# ─── Sample content ─────────────────────────────────────────────
delete_example_projects: no       # yes | no — there are 6 sample projects per language
```

### Available icons for socials

They come from [Phosphor](https://phosphoricons.com). **An icon that doesn't exist breaks the build**, and logos have a `-logo` suffix:

`ph:linkedin-logo` · `ph:github-logo` · `ph:x-logo` · `ph:dribbble-logo` · `ph:behance-logo` · `ph:instagram-logo` · `ph:medium-logo` · `ph:mastodon-logo` · `ph:figma-logo` · `ph:read-cv-logo` · `ph:youtube-logo` · `ph:threads-logo` · `ph:tiktok-logo`

Email and phone are added automatically from `email` and `phone`: no need to list them here.

---

## What to edit

| File | What it contains |
|---|---|
| `site.config.ts` | Everything in the form above. |
| `src/content/pages/<language>/about.md` | "Page 1": a free-form Markdown page (bio, experience…). |
| `src/content/pages/<language>/services.md` | "Page 2": another free-form Markdown page (services, process…). |
| `src/content/pages/<language>/legal-notice.md` | Generic legal template, with visible placeholders. |
| `src/content/pages/<language>/privacy.md` | Generic legal template, with visible placeholders. |
| `src/content/pages/<language>/cookies.md` | Generic legal template, with visible placeholders. |
| `src/content/pages/<language>/terms.md` | Generic legal template, with visible placeholders. |
| `src/content/projects/<language>/*.md` | 6 sample projects. Add as many as you want. |

`<language>` is `en` or `es`, depending on `lang`. Each sample file explains in its own text how to write it.

**The four legal pages are a starting point, not legal advice.** They're written neutrally, with visible placeholders like `[your company]` and a notice at the top of each one. You need to fill in those gaps and check what your country's regulations require before publishing.

**Your email appears inside the text of the legal pages and "Page 2".** It isn't replaced automatically: you have to edit it (or let `/personalizar` do it).

---

## After customizing

1. **Add your avatar.** Copy your photo into `src/assets/` (square, 512 px or larger) and point `avatar` to it. The browser favicon and the iOS and Android icons are generated from that image too: no need to prepare any sizes by hand.
2. **Replace `public/og/default.png`** (1200×630), which is what shows up when the site is shared, and **change the hero image**. If any image is a URL, add its domain to `remoteImageHosts` or **the build will fail**.
3. **Replace the sample projects** with your own, following [docs/proyectos.md](docs/proyectos.md). They're placeholders: delete them once you have yours.
4. **Check that everything works:**

   ```bash
   npm run build
   ```

5. **Publish**: upload the contents of `dist/` to your hosting and point the domain you set in `url` there. If you end up publishing somewhere else, change that value and rebuild.

---

## Good to know

**After changing `site.config.ts`, restart `npm run dev`** if you touched the domain, `remoteImageHosts` or the sitemap exclusions: those values are read at startup and aren't hot-reloaded.

**Where each image goes.** Yours go in `src/assets/`: Astro optimizes them and can generate the icons from there. The ones in `public/` are served as-is, unoptimized, and can't be used as the avatar. And any domain you load images from by URL must be in `remoteImageHosts`, or the build fails.

**Everything about the domain is in the ["Your domain"](#your-domain) section**: which formats work, what to do if you don't have one yet and how to use `PUBLIC_SITE_URL` in previews.

---

<a id="espanol"></a>

# Personalizar el portfolio

**Español** · [English](#customize-the-portfolio)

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

Si pones un idioma que no está en `src/i18n/`, el build se detiene con instrucciones en vez de publicar un sitio a medio traducir. Añadirlo es copiar un archivo: está explicado en [docs/idiomas.md](docs/idiomas.md), junto con cómo traducir también las URLs.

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
# a src/i18n/ (ver docs/idiomas.md), o el build se detiene con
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
3. **Sustituye los proyectos de ejemplo** por los tuyos, siguiendo [docs/proyectos.md](docs/proyectos.md). Son marcadores: bórralos cuando tengas los tuyos.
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
