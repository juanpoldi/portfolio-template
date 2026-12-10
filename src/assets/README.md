# Your own images

Your images go here: the avatar, the hero image and the project covers you
don't load from a URL. Astro optimizes them at build time (format, size and
densities), which it doesn't do with the ones in `public/`.

To use one, write its path in `site.config.ts`:

```ts
avatar: 'src/assets/avatar.jpg',
```

The avatar should be square and 512 px or larger: the favicon and the mobile
icons are generated from that same image.

This file exists so the folder is kept in the repository even when it's
empty. You can delete it once you add your first image.

---

# Imágenes propias

Aquí van tus imágenes: el avatar, la del hero y las portadas de los proyectos
que no cargues desde una URL. Astro las optimiza al compilar (formato, tamaño y
densidades), cosa que no hace con las de `public/`.

Para usar una, escribe su ruta en `site.config.ts`:

```ts
avatar: 'src/assets/avatar.jpg',
```

El avatar conviene que sea cuadrado y de 512 px o más: de esa misma imagen
salen el favicon y los iconos de móvil.

Este archivo existe para que la carpeta viaje en el repositorio aunque esté
vacía. Puedes borrarlo cuando pongas la primera imagen.
