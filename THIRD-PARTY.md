# Third-party components

**English** · [Español](#espanol)

Portfolio Template includes third-party software and fonts. Each one is governed by
its own license, not by the [template's license](LICENSE.md). Their terms take
precedence over it where they are concerned.

None of them restricts commercial use or deployment of the site you build. The
only practical obligation comes from the font: if you redistribute the font
file, it must be accompanied by its license — which is already in its folder.

## Typography

### Geist Variable

- **License**: SIL Open Font License 1.1
- **Copyright**: 2024 The Geist Project Authors
- **Source**: https://github.com/vercel/geist-font
- **License text**: [`public/fonts/GEIST-OFL.txt`](public/fonts/GEIST-OFL.txt)

The OFL lets you bundle, redistribute and sell the font **as part of a larger
product**, and it doesn't require attribution on the published site. It sets two
conditions that matter here:

1. The font **can't be sold on its own**.
2. Every copy of the file must be accompanied by the copyright notice and the
   license text. That's why `GEIST-OFL.txt` lives next to the `.woff2` in
   `public/fonts/`.

**If you replace the font with another one, also delete its `GEIST-OFL.txt`** and add
the license of the one you put in its place.

## Icons

### Phosphor Icons

- **License**: MIT
- **Source**: https://github.com/phosphor-icons/core
- **Consumed via**: `@iconify-json/ph` (also MIT)

MIT doesn't require visible attribution on the published site. It's listed here as
a courtesy and to record where it comes from.

## Software

| Package | License | Source |
|---|---|---|
| `astro` | MIT | https://github.com/withastro/astro |
| `@astrojs/rss` | MIT | https://github.com/withastro/astro |
| `@astrojs/sitemap` | MIT | https://github.com/withastro/astro |
| `@astrojs/check` | MIT | https://github.com/withastro/astro |
| `astro-icon` | MIT | https://github.com/natemoo-re/astro-icon |
| `@iconify-json/ph` | MIT | https://github.com/iconify/icon-sets |
| `typescript` | Apache-2.0 | https://github.com/microsoft/TypeScript |

These are the dependencies declared in `package.json`. In turn, they pull in a
tree of about 275 packages, almost all MIT, ISC, BSD and Apache-2.0.

Two deserve a mention for being copyleft, although they don't affect what you publish:

- **`sharp`** (Apache-2.0 and LGPL-3.0-or-later) — optimizes images at
  build time.
- **`lightningcss`** (MPL-2.0) — processes CSS at build time.

Both are build tools: they're used unmodified and aren't
redistributed with the template, because `node_modules/` is in `.gitignore` and
each user installs them from npm. Their copyleft is file- or link-scoped
and reaches neither the template nor the static site it generates.

To review the full tree in your installation:

```bash
npx license-checker --summary
```

## Sample content

The sample projects and pages, in English and Spanish, the sample texts in the
configuration and the legal pages are placeholder material written for the template. They're distributed under the
same license as the template and are meant for you to delete.

The template **doesn't include third-party photographs**: covers show a
placeholder until you add your own.

---

<a id="espanol"></a>

# Componentes de terceros

**Español** · [English](#third-party-components)


Portfolio Template incorpora software y tipografías de terceros. Cada uno se rige por
su propia licencia, no por la [licencia de la plantilla](LICENSE.md). Sus
condiciones prevalecen sobre esta en lo que a ellos respecta.

Ninguno impone restricciones al uso comercial ni al despliegue del sitio que
construyas. La única obligación práctica es la de la tipografía: si redistribuyes
el archivo de fuente, tiene que ir acompañado de su licencia — que ya está en su
carpeta.

## Tipografía

### Geist Variable

- **Licencia**: SIL Open Font License 1.1
- **Copyright**: 2024 The Geist Project Authors
- **Origen**: https://github.com/vercel/geist-font
- **Texto de la licencia**: [`public/fonts/GEIST-OFL.txt`](public/fonts/GEIST-OFL.txt)

La OFL permite empaquetar, redistribuir y vender la fuente **como parte de un
producto mayor**, y no exige atribución en el sitio publicado. Impone dos
condiciones que aquí importan:

1. La fuente **no puede venderse por sí sola**.
2. Cada copia del archivo debe ir acompañada del aviso de copyright y del texto
   de la licencia. Por eso `GEIST-OFL.txt` vive junto al `.woff2` en
   `public/fonts/`.

**Si sustituyes la tipografía por otra, borra también su `GEIST-OFL.txt`** y añade
la licencia de la que pongas en su lugar.

## Iconos

### Phosphor Icons

- **Licencia**: MIT
- **Origen**: https://github.com/phosphor-icons/core
- **Se consume vía**: `@iconify-json/ph` (también MIT)

MIT no exige atribución visible en el sitio publicado. Se cita aquí por cortesía
y para dejar constancia de la procedencia.

## Software

| Paquete | Licencia | Origen |
|---|---|---|
| `astro` | MIT | https://github.com/withastro/astro |
| `@astrojs/rss` | MIT | https://github.com/withastro/astro |
| `@astrojs/sitemap` | MIT | https://github.com/withastro/astro |
| `@astrojs/check` | MIT | https://github.com/withastro/astro |
| `astro-icon` | MIT | https://github.com/natemoo-re/astro-icon |
| `@iconify-json/ph` | MIT | https://github.com/iconify/icon-sets |
| `typescript` | Apache-2.0 | https://github.com/microsoft/TypeScript |

Estas son las dependencias declaradas en `package.json`. Arrastran a su vez un
árbol de unos 275 paquetes, prácticamente todo MIT, ISC, BSD y Apache-2.0.

Dos merecen mención por ser copyleft, aunque no afectan a lo que publicas:

- **`sharp`** (Apache-2.0 y LGPL-3.0-or-later) — optimiza las imágenes al
  compilar.
- **`lightningcss`** (MPL-2.0) — procesa el CSS al compilar.

Ambas son herramientas de compilación: se usan sin modificarlas y no se
redistribuyen con la plantilla, porque `node_modules/` está en `.gitignore` y
cada usuario las instala desde npm. Su copyleft es de ámbito de archivo o de
enlace y no alcanza ni a la plantilla ni al sitio estático que genera.

Para revisar el árbol completo en tu instalación:

```bash
npx license-checker --summary
```

## Contenido de ejemplo

Los proyectos y páginas de ejemplo, en inglés y en español, los textos de
ejemplo de la configuración y las páginas legales son material de relleno escrito para la plantilla. Se distribuyen bajo la
misma licencia que la plantilla y están pensados para que los borres.

La plantilla **no incluye fotografías de terceros**: las portadas se muestran con
un marcador hasta que pongas las tuyas.
