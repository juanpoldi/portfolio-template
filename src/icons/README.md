# Local icons

`astro-icon` looks for your own SVGs here and exposes them as `<Icon name="local:mi-icono" />`.

The folder is kept even when it's empty: if it's missing, `astro-icon` aborts loading
collections with a warning and, along the way, skips generating the icon name types,
which is what validates that `ph:user` actually exists.

To add one, drop `mi-icono.svg` here.

---

# Iconos locales

`astro-icon` busca aquí los SVG propios y los expone como `<Icon name="local:mi-icono" />`.

La carpeta se mantiene aunque esté vacía: si falta, `astro-icon` aborta la carga de
colecciones con un aviso y, de paso, se salta la generación de los tipos de nombres de
icono, que es lo que valida que `ph:user` exista de verdad.

Para añadir uno, deja aquí `mi-icono.svg`.
