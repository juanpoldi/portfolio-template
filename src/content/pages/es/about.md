---
title: Página 1
description: Una página de ejemplo escrita en Markdown. Sustituye este texto por el tuyo.
updated: 2026-12-09
pageType: ProfilePage
---

Esta es una página de ejemplo. **Todo su contenido es un archivo Markdown** que puedes reescribir como quieras: una biografía, tu experiencia, tus herramientas, una página de contacto… lo que necesite tu portfolio.

## Dónde está

| Qué | Dónde |
|-----|-------|
| El texto de esta página | `src/content/pages/es/about.md` |
| Su nombre en el menú y en la portada | `nav` y `hero.ctas` en `site.config.ts` |
| Su dirección | `/about` |

La segunda página funciona exactamente igual, en `src/content/pages/es/services.md`.

## Cómo se escribe

Arriba del archivo, entre las dos líneas `---`, hay unos campos que no se muestran como texto:

- `title`: el título de la página, y su título en los buscadores.
- `description`: el resumen que muestran los buscadores y las redes sociales.
- `updated`: la fecha de tu última revisión.

Debajo va el contenido, en Markdown. Puedes usar:

1. Títulos con `##` y `###`.
2. **Negrita**, *cursiva* y [enlaces](https://www.markdownguide.org/basic-syntax/).
3. Listas con viñetas y numeradas, como esta.
4. Citas, tablas y bloques de código.

> Una cita se ve así. Úsala para un principio, un testimonio o una idea que quieras destacar.

```markdown
## Mi experiencia

Soy **diseñadora de producto** con ocho años de experiencia.
```

## Tu idioma

Tu portfolio se publica en el idioma que pongas en `lang`, dentro de `site.config.ts`. Cada idioma tiene su carpeta: `src/content/pages/en/` para inglés, `src/content/pages/es/` para español. Escribe en la tuya y borra las demás si no las necesitas.
