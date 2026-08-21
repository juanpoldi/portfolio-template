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
