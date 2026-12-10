# Languages

**English** · [Español](#espanol)

The template comes in English and includes Spanish, sample content included. Nothing
language-related is written inside the components: it all comes from `site.config.ts`,
`src/i18n/` and each language's content folder.

---

## 1. The only field that decides the language

```ts
// site.config.ts
const lang = 'en';
```

That value does five things:

| What | Where you see it |
|---|---|
| The document attribute | `<html lang="en">` |
| The text the template writes | menu, "All", 404 page, screen reader labels |
| The Open Graph `og:locale` | derived from `lang` if you don't declare `locale` |
| The content that gets published | `src/content/pages/<language>/` and `src/content/projects/<language>/` |
| The configuration's sample text | "Your Name" / "Tu nombre", "Category 1" / "Categoría 1"… (`src/i18n/examples.ts`) |

It accepts regional codes: `es-MX`, `pt-BR`, `en-GB`. The text uses the base language
(`es-MX` uses Spanish), so you don't need one file per region.

## 2. `lang` and `locale`

`locale` is the format Open Graph tags expect (`en_US`, `es_ES`) and it's
**optional**. If you don't declare it, it's derived from `lang`:

```
'en'     → en_US
'es'     → es_ES
'pt-BR'  → pt_BR
'en-GB'  → en_GB
```

Only declare it if you want a different country than the one the template assumes — for
example `const lang = 'es'` with `locale: 'es_AR'`.

## 3. What `lang` translates and what it doesn't

**`lang` translates:** the labels the template adds on its own. They live in
`src/i18n/` and aren't edited from the configuration.

**You write, in your language:**

- `site.config.ts`: `name`, `role`, `tagline`, `description`, `homeDescription`, the
  `nav` and `legalLinks` labels, the whole `hero` block, the `label` and
  `description` of `categories`, and `footerNote`. They come with sample text
  (`example.…`) in the `lang` language: replace it with your own.
- `src/content/pages/<language>/*.md`: the six pages.
- `src/content/projects/<language>/*.md`: the projects, as many as you want.

You can delete the folders for the languages you don't use.

## 4. Adding a language

If you set a `lang` that isn't registered, **the build stops** with a message
explaining what to do. That's on purpose: better not to publish than to publish half-translated.

It takes four steps:

1. Copy `src/i18n/en.ts` to `src/i18n/<code>.ts` (for example `fr.ts`) and translate the
   values. Don't change the keys or the `${…}` inside them: they're the slots where the
   template inserts the name, the title or the number.

2. Register it in `src/i18n/index.ts`:

   ```ts
   import { fr } from './fr';

   const translations: Record<string, UiStrings> = {
     en,
     es,
     fr,        // ← new
   };
   ```

3. Copy the `src/content/pages/en/` and `src/content/projects/en/` folders as
   `fr/` and write your content there. Without them, the build stops too.

4. Set `const lang = 'fr';` in `site.config.ts` and restart `npm run dev`.

The text contract is in `src/i18n/types.ts`, documented key by key. If
you forget one, TypeScript warns you: `npx astro check`.

## 5. Translating the URLs too

The template's routes are files, so you translate them by renaming them. To change
`/about` to `/sobre-mi`:

1. Rename `src/pages/about.astro` → `src/pages/sobre-mi.astro`.
2. Rename `src/content/pages/es/about.md` → `src/content/pages/es/sobre-mi.md`
   (the file name is the key the page is looked up by).
3. Open the renamed `.astro` and change the `getEntry` so it points to the new
   key.
4. Change the `href` in `site.config.ts` (`nav`, `legalLinks`, `hero.ctas`).
5. Change the route in the `pageRoutes` map in `astro.config.ts`, which the sitemap
   filter uses.

Projects are simpler: **the file name in `src/content/projects/<language>/` is the
URL slug**, and the route is built in a single place (`src/lib/projects.ts`). If you
want `/proyectos/` instead of `/projects/`, rename the `src/pages/projects/` folder and
change that line.

> After renaming routes, build (`npm run build`) and check there are no broken
> links left: the build doesn't warn you about an `href` pointing to a route that no longer exists.

## 6. One language per site

The template publishes **one language**. There are no per-language routes (`/en/`, `/es/`) or switcher.
If you need a bilingual portfolio, the sensible option is to publish the same
repository twice with different `lang` and `basePath`, or to set up Astro's i18n, which is an
architecture change, not a configuration tweak.

---

<a id="espanol"></a>

# Idiomas

**Español** · [English](#languages)

La plantilla viene en inglés y trae el español incluido, también en el contenido de
ejemplo. Nada del idioma está escrito dentro de los componentes: todo sale de
`site.config.ts`, de `src/i18n/` y de la carpeta de contenido de cada idioma.

---

## 1. El único campo que decide el idioma

```ts
// site.config.ts
const lang = 'en';
```

Ese valor hace cinco cosas:

| Qué | Dónde se ve |
|---|---|
| El atributo del documento | `<html lang="en">` |
| Los textos que escribe la plantilla | menú, «All», página 404, etiquetas para lectores de pantalla |
| El `og:locale` de Open Graph | derivado de `lang` si no declaras `locale` |
| El contenido que se publica | `src/content/pages/<idioma>/` y `src/content/projects/<idioma>/` |
| Los textos de ejemplo de la configuración | «Your Name» / «Tu nombre», «Category 1» / «Categoría 1»… (`src/i18n/examples.ts`) |

Acepta códigos regionales: `es-MX`, `pt-BR`, `en-GB`. Para los textos se usa la raíz
(`es-MX` usa el español), así que no hace falta un archivo por región.

## 2. `lang` y `locale`

`locale` es el formato que piden las etiquetas Open Graph (`en_US`, `es_ES`) y es
**opcional**. Si no lo declaras, se deriva de `lang`:

```
'en'     → en_US
'es'     → es_ES
'pt-BR'  → pt_BR
'en-GB'  → en_GB
```

Decláralo solo si quieres otro país del que la plantilla supone — por ejemplo
`const lang = 'es'` con `locale: 'es_AR'`.

## 3. Qué traduce `lang` y qué no

**Lo traduce `lang`:** los rótulos que la plantilla pone por su cuenta. Están en
`src/i18n/` y no se editan desde la configuración.

**Lo escribes tú, en tu idioma:**

- `site.config.ts`: `name`, `role`, `tagline`, `description`, `homeDescription`, las
  etiquetas de `nav` y `legalLinks`, el bloque `hero` entero, los `label` y
  `description` de `categories` y el `footerNote`. Vienen con textos de ejemplo
  (`example.…`) en el idioma de `lang`: sustitúyelos por los tuyos.
- `src/content/pages/<idioma>/*.md`: las seis páginas.
- `src/content/projects/<idioma>/*.md`: los proyectos, tantos como quieras.

Las carpetas de los idiomas que no uses puedes borrarlas.

## 4. Añadir un idioma

Si pones un `lang` que no está registrado, **el build se detiene** con un mensaje que
explica qué hacer. Es deliberado: más vale no publicar que publicar a medio traducir.

Son cuatro pasos:

1. Copia `src/i18n/en.ts` a `src/i18n/<código>.ts` (por ejemplo `fr.ts`) y traduce los
   valores. No cambies las claves ni los `${…}` de dentro: son los huecos donde la
   plantilla mete el nombre, el título o el número.

2. Regístralo en `src/i18n/index.ts`:

   ```ts
   import { fr } from './fr';

   const translations: Record<string, UiStrings> = {
     en,
     es,
     fr,        // ← nuevo
   };
   ```

3. Copia las carpetas `src/content/pages/en/` y `src/content/projects/en/` como
   `fr/` y escribe ahí tu contenido. Sin ellas, el build también se detiene.

4. Pon `const lang = 'fr';` en `site.config.ts` y reinicia `npm run dev`.

El contrato de los textos está en `src/i18n/types.ts`, documentado clave a clave. Si
olvidas una, TypeScript avisa: `npx astro check`.

## 5. Traducir también las URLs

Las rutas de la plantilla son archivos, así que se traducen renombrándolos. Para pasar
`/about` a `/sobre-mi`:

1. Renombra `src/pages/about.astro` → `src/pages/sobre-mi.astro`.
2. Renombra `src/content/pages/es/about.md` → `src/content/pages/es/sobre-mi.md`
   (el nombre del archivo es la clave con la que la página se busca).
3. Abre el `.astro` recién renombrado y cambia el `getEntry` para que apunte a la nueva
   clave.
4. Cambia el `href` en `site.config.ts` (`nav`, `legalLinks`, `hero.ctas`).
5. Cambia la ruta en el mapa `pageRoutes` de `astro.config.ts`, que usa el filtro del
   sitemap.

Para los proyectos es más simple: **el nombre del archivo en
`src/content/projects/<idioma>/` es el slug de la URL**, y la ruta se construye en un solo sitio
(`src/lib/projects.ts`). Si quieres `/proyectos/` en vez de `/projects/`, renombra la
carpeta `src/pages/projects/` y cambia esa línea.

> Después de renombrar rutas, compila (`npm run build`) y comprueba que no quedan
> enlaces rotos: el build no avisa de un `href` que apunte a una ruta que ya no existe.

## 6. Un solo idioma por sitio

La plantilla publica **un idioma**. No hay rutas por idioma (`/en/`, `/es/`) ni selector.
Si necesitas un portfolio bilingüe, lo razonable es publicar dos veces el mismo
repositorio con `lang` y `basePath` distintos, o montar la i18n de Astro, que es un
cambio de arquitectura y no un ajuste de configuración.
