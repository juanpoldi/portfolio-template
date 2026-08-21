# Iconos locales

`astro-icon` busca aquí los SVG propios y los expone como `<Icon name="local:mi-icono" />`.

La carpeta se mantiene aunque esté vacía: si falta, `astro-icon` aborta la carga de
colecciones con un aviso y, de paso, se salta la generación de los tipos de nombres de
icono, que es lo que valida que `ph:user` exista de verdad.

Para añadir uno, deja aquí `mi-icono.svg`.
