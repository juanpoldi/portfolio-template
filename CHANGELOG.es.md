# Registro de cambios

[English](CHANGELOG.md) · **Español**

Aquí se recogen los cambios relevantes del proyecto. El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto usa [Versionado Semántico](https://semver.org/lang/es/).

## [0.2.0] - 2026-12-11

Versión de seguridad. Conviene actualizar en todos los casos: `npm audit` ya no da ninguna vulnerabilidad.

### Seguridad

- Astro pasa de 7.2.4 a 7.5.0, lo que corrige una vulnerabilidad crítica (ejecución remota de código con imágenes AVIF) y varios XSS.
- Se actualizan las dependencias del build con vulnerabilidades conocidas: devalue, fast-uri, fast-xml-parser, js-yaml, sharp y smol-toml.
- Un `overrides` en `package.json` fuerza versiones corregidas de css-select y css-what dentro de svgo, que aún no las ha actualizado. Gracias a un usuario de la comunidad por reportarlo y proponer la solución.
- Los datos estructurados JSON-LD escapan `<`, así que un título o una descripción con `</script>` ya no puede salirse del bloque.

### Cambiado

- Ahora hace falta Node.js `>= 22.23.4`, el mínimo de Astro 7.5.

### Cómo actualizar

1. Comprueba tu versión de Node con `node -v` y actualízala si es anterior a la 22.23.4.
2. Trae los cambios: `git pull` si clonaste el repositorio, o copia `package.json` y `package-lock.json` de esta versión en tu proyecto. Si has editado tu `package.json`, conserva tus cambios y copia los campos `engines`, `dependencies` y `overrides`.
3. Ejecuta `npm install` y después `npm run build` para comprobar que todo sigue compilando.

## Antes de la 0.2.0

Es la primera entrada del registro. Las versiones anteriores no estaban numeradas (`package.json` decía 0.0.1); sus cambios están en el historial de commits.

[0.2.0]: https://github.com/juanpoldi/portfolio-template/releases/tag/v0.2.0
