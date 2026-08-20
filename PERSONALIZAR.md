# Personalizar el portfolio

Este portfolio viene con los datos de una diseñadora ficticia. Para hacerlo tuyo hay que sustituirlos por los tuyos.

**Dos formas de hacerlo:**

- **Con un agente.** Rellena el formulario de abajo y ejecuta `/personalizar` en Claude Code. Se encarga de todo: la configuración, las páginas legales y el README.
- **A mano.** Rellena el formulario como referencia y copia los valores a `site.config.ts`. Luego repasa la lista de la sección «Qué hay que tocar».

---

## Formulario

Copia este bloque, rellénalo y pásaselo al agente (o tenlo al lado mientras editas).

```yaml
# ─── Obligatorio ────────────────────────────────────────────────
dominio: https://tudominio.com    # sin barra final, sin subcarpeta
nombre: Tu Nombre
email: hola@tudominio.com

# ─── Identidad ──────────────────────────────────────────────────
rol: Diseñador UX                 # tu profesión; aparece en los datos estructurados
tagline: Portfolio UX             # título de la home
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
hero_imagen: https://images.unsplash.com/photo-xxxxx?w=1200&q=80&fit=crop
hero_imagen_alt: Qué se ve en la imagen
hero_cta_1: Acerca de | /acerca-de | ph:arrow-right | primary
hero_cta_2: Servicios | /servicios | ph:briefcase   | secondary

# ─── Imágenes ───────────────────────────────────────────────────
avatar: https://…                 # tu foto, cuadrada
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
mostrar_galeria_componentes: si   # si | no — el enlace a /componentes del pie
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

1. **Sustituye las imágenes** de `public/`:
   - `og/default.png` — 1200×630, la que se ve al compartir el sitio.
   - `favicon.svg` y `favicon.ico`.
2. **Cambia el avatar y la imagen del hero** por las tuyas. Si son de otro dominio, añádelo a `remoteImageHosts` o **el build fallará**.
3. **Revisa los proyectos de ejemplo**: son ficticios. Bórralos o sustitúyelos siguiendo [docs/proyectos.md](docs/proyectos.md).
4. **Comprueba que todo va bien:**

   ```bash
   npm run build
   ```

5. **Publica** y apunta tu dominio al hosting.

---

## Cosas que conviene saber

**El dominio debe ser un origen, sin subcarpeta.** `https://midominio.com` sirve; `https://midominio.com/portfolio` no, porque las URLs se construyen desde la raíz y la subcarpeta se perdería.

**Tras cambiar `site.config.ts`, reinicia `npm run dev`** si has tocado el dominio, `remoteImageHosts` o las exclusiones del sitemap: esos valores se leen al arrancar y no se recargan en caliente.

**Las imágenes remotas necesitan permiso.** Cualquier dominio del que cargues imágenes debe estar en `remoteImageHosts`, o el build falla. Las imágenes locales en `public/` funcionan siempre, pero no se optimizan.

**Para publicar en un dominio de previsualización** (Netlify, Vercel), define la variable de entorno `PUBLIC_SITE_URL`: tiene prioridad sobre `site.config.ts`.
