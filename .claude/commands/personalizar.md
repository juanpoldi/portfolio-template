---
description: Personaliza el portfolio con tus datos (dominio, nombre, correo, redes, hero, SEO)
argument-hint: "[pega el formulario de PERSONALIZAR.md, o nada para rellenarlo juntos]"
allowed-tools: Read, Edit, Write, Glob, Grep, Bash(npm run build), Bash(npx astro check)
---

Personaliza este portfolio de Astro sustituyendo los datos de ejemplo por los de la persona usuaria.

Datos recibidos: $ARGUMENTS

## 1. Reunir los datos

Si `$ARGUMENTS` trae el formulario, úsalo. Si viene vacío, lee `PERSONALIZAR.md` y comprueba si ya está relleno.

Si faltan datos **obligatorios** (`dominio`, `nombre`, `email`), pregúntalos **todos de una vez**, nunca de uno en uno. El resto tiene valores razonables por defecto: no bloquees la ejecución por ellos.

## 2. Validar antes de escribir

- `dominio` empieza por `https://`, sin barra final y **sin subcarpeta** (`https://x.com/portfolio` no vale: las URLs se construyen desde la raíz).
- `email` contiene `@`.
- Los iconos de redes existen en `@iconify-json/ph`. Los logos llevan sufijo `-logo`: `ph:linkedin-logo`, no `ph:linkedin`. Un icono inexistente **rompe el build**.
- `descripcion`, `descripcion_home` y `hero_titulo` dentro de sus límites (160/160/60). Si se pasan, avisa y sugiere un recorte, pero no bloquees: el sitio los recorta solo.

## 3. Escribir `site.config.ts`

Rellena todos los campos con los datos recibidos, respetando la interfaz `SiteConfig` y **conservando los comentarios explicativos** del archivo.

`siteName` sale de `nombre_portfolio`; si el formulario no lo trae, usa el mismo valor que `nombre`. Es el título de la home y el sufijo del resto de páginas, así que conviene que sea corto.

Al poner `avatar`, `icon`, `hero.image` u `ogImage`: si alguna es una URL remota, extrae su dominio y **añádelo a `remoteImageHosts`** si no está. Olvidarlo rompe el build.

`avatar` e `icon` admiten también un archivo de `src/assets/` (`'src/assets/avatar.jpg'`), que es lo recomendable: de ahí salen el favicon y los iconos de móvil, y una ruta local no depende de un servidor ajeno. Si el formulario da una ruta de `public/`, avisa: el build falla a propósito, porque de `public/` no se pueden generar los tamaños del icono.

Si el formulario no trae redes, deja `socials: []` — el componente no renderiza nada y no queda un hueco vacío.

## 4. Actualizar las páginas de contenido

El nombre y el correo están escritos dentro del texto de estas páginas. Sustitúyelos **todos**:

| Archivo | Qué contiene |
|---|---|
| `src/content/pages/acerca-de.md` | `description` del frontmatter, nombre en el cuerpo, correo en el enlace de contacto |
| `src/content/pages/aviso-legal.md` | `description`, nombre como titular, correo, mención de propiedad intelectual |
| `src/content/pages/cookies.md` | `description`, correo de contacto |
| `src/content/pages/privacidad.md` | `description`, responsable del tratamiento, correo (aparece dos veces) |
| `src/content/pages/servicios.md` | `description`, correo de contacto |
| `src/content/pages/terminos.md` | `description` |

En `aviso-legal.md` y `privacidad.md`, rellena titular, NIF y proveedor de hosting si se aportaron. Si no, deja el texto coherente sin inventar datos legales.

**En `acerca-de.md`, pregunta antes de tocar** la biografía, los años de experiencia, la tabla de trayectoria y las herramientas. Son afirmaciones sobre una persona real: no las inventes. Si no te dan esos datos, sustituye solo el nombre y el correo y avisa de que el resto sigue siendo texto de ejemplo.

## 5. Proyectos de ejemplo

Los 13 archivos de `src/content/projects/` son casos ficticios con imágenes de stock.

- Si `borrar_proyectos_ejemplo: si`, bórralos y avisa de que la home quedará vacía hasta que publiquen el primero (`docs/proyectos.md` explica cómo).
- Si no, déjalos **intactos** y recuérdales que son ficticios.

**Nunca los reescribas por tu cuenta**: inventar casos de estudio atribuidos a una persona real no es aceptable.

## 6. README

Revisa que la sección «Configuración» y el árbol de estructura siguen siendo correctos tras los cambios. Actualiza solo lo que haya quedado desfasado.

## 7. Comprobar

```bash
npx astro check
npm run build
```

Después, busca restos de los datos de ejemplo:

```bash
grep -rn "María López\|marialopez\|example.com" dist/ src/
```

No debería quedar ninguno. Si alguno persiste, corrígelo y repite.

## 8. Resumen

Termina con:

- Los archivos que has modificado.
- Lo que queda **por hacer a mano**: copiar el avatar en `src/assets/` (de él salen el favicon y los iconos de móvil, no hay nada más que preparar), sustituir `public/og/default.png` (1200×630), subir la imagen del hero, apuntar el dominio en el hosting y validar el JSON-LD en validator.schema.org.
- Si dejaste texto de ejemplo en `acerca-de.md`, dilo claramente.

## Reglas

- **Idempotente**: volver a ejecutarlo con datos nuevos debe converger al resultado correcto, no acumular cambios.
- **No toques** `src/styles/`, `src/components/` ni `package.json`.
- **No hagas commit** salvo que te lo pidan.
- Si algo no cuadra (un icono que no existe, un dominio mal formado), dilo y para. Es mejor preguntar que dejar el sitio sin construir.
