# Personalizar el portfolio

Este portfolio viene con los datos de una diseñadora ficticia. Para hacerlo tuyo hay que sustituirlos por los tuyos.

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

**Tiene que ser un origen, no una subcarpeta.** Sirven `https://midominio.com`, `https://www.midominio.com` y `https://portfolio.midominio.com`. No sirve `https://midominio.com/portfolio`: las rutas se construyen desde la raíz (`/proyectos/…`, `/legal/…`) y la subcarpeta se perdería por el camino. Si publicas en GitHub Pages, eso significa un repositorio `tuusuario.github.io`, no un proyecto servido bajo `/nombre-del-repo`.

**Si todavía no sabes cuál será.** Deja el valor de ejemplo y sigue trabajando: el sitio compila y se ve igual en `npm run dev`. Lo único que queda mal hasta que lo pongas son las URLs absolutas —canonical, imágenes al compartir, sitemap—, así que basta con cambiarlo antes de publicar de verdad.

**Si lo cambias más adelante**, es un único valor: edítalo y vuelve a compilar. Nada más hay que tocar.

**En despliegues de previsualización** (Netlify, Vercel, ramas de prueba), define la variable de entorno `PUBLIC_SITE_URL` con la URL temporal: tiene prioridad sobre `site.config.ts`, así que las previews no ensucian el canonical del sitio real.

> Después de cambiar el dominio, **reinicia `npm run dev`**: ese valor se lee al arrancar y no se recarga en caliente.

---

## Formulario

Copia este bloque, rellénalo y pásaselo al agente (o tenlo al lado mientras editas).

```yaml
# ─── Obligatorio ────────────────────────────────────────────────
dominio: https://tudominio.com    # dónde vas a publicarlo; sin barra final ni subcarpeta (ver «Tu dominio»)
nombre: Tu Nombre
nombre_portfolio: Tu Nombre       # el título de la home y el sufijo del resto; puede ser distinto de «nombre»
email: hola@tudominio.com

# ─── Opcional ───────────────────────────────────────────────────
nombre_corto:                     # para el acceso directo del móvil; Android corta sobre los 12 caracteres

# ─── Identidad ──────────────────────────────────────────────────
rol: Diseñador UX                 # tu profesión; aparece en los datos estructurados
tagline: Portfolio UX             # descriptor corto; a mano para tus textos, no alimenta ninguna etiqueta
descripcion: >                    # pie de página y respaldo SEO (máx. 160 caracteres)
  Diseñador UX enfocado en productos digitales claros y accesibles.
descripcion_home: >               # meta description de la home (máx. 160 caracteres)
  Diseñador UX especializado en producto digital, investigación y sistemas de diseño.

# ─── Contacto (opcional) ────────────────────────────────────────
telefono:                         # déjalo vacío si no quieres publicarlo
ubicacion: Madrid, España

# ─── Idioma ─────────────────────────────────────────────────────
idioma: es
locale: es_ES

# ─── Redes ──────────────────────────────────────────────────────
# Formato: plataforma | url | handle (el handle solo para X/Twitter)
# Iconos válidos abajo. Borra las que no uses.
redes:
  - linkedin | https://www.linkedin.com/in/tu-perfil
  - github   | https://github.com/tu-usuario
  - dribbble | https://dribbble.com/tu-usuario

# ─── Hero (la portada de la home) ───────────────────────────────
hero_titulo: Diseño experiencias digitales centradas en las personas   # máx. 60
hero_intro: >
  Dos frases sobre lo que haces y para quién.
hero_imagen: src/assets/mi-portada.jpg   # opcional: en blanco se pinta un marcador
hero_imagen_alt: Qué se ve en la imagen
hero_cta_1: Acerca de | /acerca-de | ph:arrow-right | primary
hero_cta_2: Servicios | /servicios | ph:briefcase   | secondary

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
  - Acerca de | /acerca-de | ph:user      | primary
  - Servicios | /servicios | ph:briefcase | secondary

# ─── Categorías de proyectos ────────────────────────────────────
# Los identificadores (producto, investigacion, sistemas) son fijos:
# cambiarlos obliga a tocar también src/content.config.ts.
categorias:
  producto: Diseño de Producto | Descripción para el SEO de la categoría.
  investigacion: Investigación UX | Descripción para el SEO de la categoría.
  sistemas: Sistemas de Diseño | Descripción para el SEO de la categoría.

# ─── Datos legales (para el aviso legal y la privacidad) ────────
titular: Tu Nombre Completo
nif_cif:                          # opcional
proveedor_hosting:                # opcional, p. ej. Netlify

# ─── Analítica (opcional) ───────────────────────────────────────
analytics_proveedor:              # plausible | umami | vacío
analytics_script:
analytics_dominio:

# ─── Contenido de ejemplo ───────────────────────────────────────
borrar_proyectos_ejemplo: no      # si | no — hay 13 casos ficticios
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
| `src/content/pages/acerca-de.md` | Tu biografía, experiencia y herramientas. |
| `src/content/pages/servicios.md` | Los servicios que ofreces. |
| `src/content/pages/aviso-legal.md` | Titular, NIF y proveedor de hosting. |
| `src/content/pages/privacidad.md` | Responsable del tratamiento y correo. |
| `src/content/pages/cookies.md` | Correo de contacto. |
| `src/content/pages/terminos.md` | Nombre en la descripción. |
| `src/content/projects/*.md` | 13 casos de estudio ficticios. |

**El nombre y el correo aparecen dentro del texto de las páginas legales.** No se sustituyen solos: hay que editarlos (o dejar que `/personalizar` lo haga).

---

## Después de personalizar

1. **Pon tu avatar.** Copia tu foto en `src/assets/` (cuadrada, 512 px o más) y apunta `avatar` a ella. De esa imagen salen también el favicon del navegador y los iconos de iOS y Android: no hay que preparar ningún tamaño a mano.
2. **Sustituye `public/og/default.png`** (1200×630), que es lo que se ve al compartir el sitio, y **cambia la imagen del hero**. Si alguna imagen es una URL, añade su dominio a `remoteImageHosts` o **el build fallará**.
3. **Revisa los proyectos de ejemplo**: son ficticios. Bórralos o sustitúyelos siguiendo [docs/proyectos.md](docs/proyectos.md).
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
