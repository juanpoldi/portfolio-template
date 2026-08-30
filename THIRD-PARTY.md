# Componentes de terceros

Portfolio UX incorpora software y tipografías de terceros. Cada uno se rige por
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
- **Texto de la licencia**: [`public/fonts/GEIST-OFL.txt`](public/fonts/GEIST-OFL.txt),
  [`landing/fonts/GEIST-OFL.txt`](landing/fonts/GEIST-OFL.txt) y
  [`guia-componentes/GEIST-OFL.txt`](guia-componentes/GEIST-OFL.txt)

La OFL permite empaquetar, redistribuir y vender la fuente **como parte de un
producto mayor**, y no exige atribución en el sitio publicado. Impone dos
condiciones que aquí importan:

1. La fuente **no puede venderse por sí sola**.
2. Cada copia del archivo debe ir acompañada del aviso de copyright y del texto
   de la licencia. Por eso `GEIST-OFL.txt` vive junto a cada `.woff2` —y también
   en `guia-componentes/`, donde la fuente va incrustada dentro de `styles.css`
   en lugar de como archivo suelto.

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

Los 13 casos de estudio, la identidad ficticia y los textos de las páginas
legales son material de relleno escrito para la plantilla. Se distribuyen bajo la
misma licencia que la plantilla y están pensados para que los borres.

La plantilla **no incluye fotografías de terceros**: las portadas se muestran con
un marcador hasta que pongas las tuyas.
