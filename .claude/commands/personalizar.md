---
description: Personaliza el portfolio con tus datos (dominio, nombre, correo, redes, hero, SEO)
argument-hint: "[pega el formulario de CUSTOMIZE.md o CUSTOMIZE.es.md, o nada para rellenarlo juntos]"
allowed-tools: Read, Edit, Write, Glob, Grep, Bash(npm run build), Bash(npx astro check)
---

Personaliza este portfolio de Astro sustituyendo los datos de ejemplo por los de la persona usuaria.

Datos recibidos: $ARGUMENTS

El formulario está en inglés (`CUSTOMIZE.md`) y en español (`CUSTOMIZE.es.md`): las claves pueden llegar en cualquiera de los dos idiomas (`domain` = `dominio`, `base_path` = `subruta`, `name` = `nombre`, `language` = `idioma`, `socials` = `redes`…). Trátalas como equivalentes y responde en el idioma en que te escriban.

## 1. Reunir los datos

Si `$ARGUMENTS` trae el formulario, úsalo. Si viene vacío, lee `CUSTOMIZE.md` y `CUSTOMIZE.es.md` y comprueba si alguno ya está relleno.

Si faltan datos **obligatorios** (`dominio`, `nombre`, `email`), pregúntalos **todos de una vez**, nunca de uno en uno. Si no viene `subruta`, asume `/` (la raíz del dominio); si no viene `idioma`, deja el que ya trae la configuración. El resto tiene valores razonables por defecto: no bloquees la ejecución por ellos.

## 2. Validar antes de escribir

- `dominio` empieza por `https://`, sin barra final y **sin subcarpeta**: la subcarpeta va aparte, en `subruta` → `basePath`. Si alguien pone `https://x.com/portfolio` en `dominio`, repártelo (`url: 'https://x.com'`, `basePath: '/portfolio'`) y dilo.
- `idioma` tiene que estar registrado en `src/i18n/` (de serie, `en` y `es`). Si piden otro, **no lo inventes a medias**: avisa de que hay que añadirlo siguiendo `docs/languages.md` (en español, `docs/languages.es.md`), porque un idioma sin traducir detiene el build.
- `nota_pie` es texto plano: sin HTML ni Markdown.
- `email` contiene `@`.
- Los iconos de redes existen en `@iconify-json/ph`. Los logos llevan sufijo `-logo`: `ph:linkedin-logo`, no `ph:linkedin`. Un icono inexistente **rompe el build**.
- `descripcion`, `descripcion_home` y `hero_titulo` dentro de sus límites (160/160/60). Si se pasan, avisa y sugiere un recorte, pero no bloquees: el sitio los recorta solo.

## 3. Escribir `site.config.ts`

Rellena todos los campos con los datos recibidos, respetando la interfaz `SiteConfig` y **conservando los comentarios explicativos** del archivo.

La configuración viene con textos de ejemplo: los campos valen `example.name`, `example.heroTitle`, `example.pages[0]`… Sustituye cada uno por el texto del formulario, entre comillas. Los que el formulario no traiga, déjalos como `example.…`: siguen mostrando el marcador en el idioma correcto. Las categorías se llaman `category-1`, `category-2` y `category-3`; si cambias sus `id`, cambia también el `category` de los proyectos.

`lang` es una constante justo encima de `export const site` (`const lang = 'en';`), no un campo del objeto. `basePath` sale de `subruta` (normalízalo a `/` o a `/algo`), `lang` de `idioma` y `footerNote` de `nota_pie`; si `nota_pie` viene vacío, deja el campo fuera y el pie no pinta nada. **`locale` déjalo sin declarar** salvo que lo pidan: se deriva solo de `lang`.

No toques `showCredit`: el crédito de la plantilla (la isla flotante de abajo a la derecha) es una condición de la licencia. Si preguntan por quitarlo, remítelos a `LICENSE.md`.

`siteName` sale de `nombre_portfolio`; si el formulario no lo trae, usa el mismo valor que `nombre`. Es el título de la home y el sufijo del resto de páginas, así que conviene que sea corto.

Al poner `avatar`, `icon`, `hero.image` u `ogImage`: si alguna es una URL remota, extrae su dominio y **añádelo a `remoteImageHosts`** si no está. Olvidarlo rompe el build.

`avatar` e `icon` admiten también un archivo de `src/assets/` (`'src/assets/avatar.jpg'`), que es lo recomendable: de ahí salen el favicon y los iconos de móvil, y una ruta local no depende de un servidor ajeno. Si el formulario da una ruta de `public/`, avisa: el build falla a propósito, porque de `public/` no se pueden generar los tamaños del icono.

Si el formulario no trae redes, deja `socials: []` — el componente no renderiza nada y no queda un hueco vacío.

## 4. Actualizar las páginas de contenido

Las páginas están en la carpeta del idioma de `lang`: `src/content/pages/<idioma>/` (`en` o `es`). Las de los otros idiomas no se publican: no las toques. El correo de ejemplo aparece dentro del texto: sustitúyelo **siempre**.

| Archivo | Qué contiene |
|---|---|
| `src/content/pages/<idioma>/about.md` | «Page 1»: página de ejemplo que explica cómo se escribe |
| `src/content/pages/<idioma>/services.md` | «Page 2»: página de ejemplo, con el correo de ejemplo al final |
| `src/content/pages/<idioma>/legal-notice.md` | `description`, marcadores entre corchetes |
| `src/content/pages/<idioma>/privacy.md` | `description`, marcadores entre corchetes |
| `src/content/pages/<idioma>/cookies.md` | `description`, marcadores entre corchetes |
| `src/content/pages/<idioma>/terms.md` | `description`, marcadores entre corchetes |

**Las cuatro páginas legales son plantillas neutras**, con marcadores visibles (`[your name]`, `[your country or region]`…) y un aviso al principio de que no son asesoramiento legal. Rellena solo los marcadores para los que tengas el dato (nombre, correo, NIF, proveedor de hosting, país). **Deja los demás como están y no borres el aviso**: no inventes datos legales ni des por hecha una jurisdicción. Al terminar, di qué marcadores siguen sin rellenar.

**En `about.md` y `services.md`, no inventes contenido.** Son páginas de ejemplo que explican cómo se escriben. Si te dan su texto (biografía, servicios…), escríbelo; si no, déjalas como están y avisa de que siguen siendo de ejemplo. Una biografía inventada son afirmaciones falsas sobre una persona real.

## 5. Proyectos de ejemplo

Los 6 archivos de `src/content/projects/<idioma>/` son proyectos de ejemplo («Project 1»…) que explican cómo se escribe uno.

- Si `borrar_proyectos_ejemplo: si`, bórralos y avisa de que la home quedará vacía hasta que publiquen el primero (`docs/projects.md` y `docs/projects.es.md` explican cómo).
- Si no, déjalos **intactos** y recuérdales que son de ejemplo.

**Nunca los reescribas por tu cuenta**: inventar proyectos atribuidos a una persona real no es aceptable.

## 6. README

Revisa en `README.md` y `README.es.md` que la sección de configuración y el árbol de estructura siguen siendo correctos tras los cambios. Actualiza solo lo que haya quedado desfasado.

## 7. Comprobar

```bash
npx astro check
npm run build
```

Después, busca restos de los datos de ejemplo:

```bash
grep -rn "example.com\|Your Name\|Tu nombre" dist/ src/content/
```

No debería quedar ninguno, salvo en las páginas y proyectos de ejemplo que la persona decidió conservar. Si alguno persiste, corrígelo y repite.

## 8. Resumen

Termina con:

- Los archivos que has modificado.
- Los marcadores `[placeholder]` que siguen sin rellenar en las páginas legales.
- Lo que queda **por hacer a mano**: copiar el avatar en `src/assets/` (de él salen el favicon y los iconos de móvil, no hay nada más que preparar), sustituir `public/og/default.png` (1200×630), subir la imagen del hero, apuntar el dominio en el hosting y validar el JSON-LD en validator.schema.org.
- Si dejaste texto de ejemplo en `about.md`, `services.md` o en `site.config.ts` (`example.…`), dilo claramente.

## Reglas

- **Idempotente**: volver a ejecutarlo con datos nuevos debe converger al resultado correcto, no acumular cambios.
- **No toques** `src/styles/`, `src/components/` ni `package.json`.
- **No hagas commit** salvo que te lo pidan.
- Si algo no cuadra (un icono que no existe, un dominio mal formado), dilo y para. Es mejor preguntar que dejar el sitio sin construir.
