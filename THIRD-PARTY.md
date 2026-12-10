# Third-party components

**English** · [Español](THIRD-PARTY.es.md)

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

