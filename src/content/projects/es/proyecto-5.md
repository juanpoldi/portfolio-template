---
title: Proyecto 5
description: Proyecto de ejemplo número 5. Sustitúyelo por uno de tus proyectos.
category: category-3
date: 2026-08-01
tags: [example]
draft: false
order: 5
---

Este es un proyecto de ejemplo. **Todo su contenido es un archivo Markdown**: `src/content/projects/es/proyecto-5.md`. Reescríbelo con uno de tus proyectos.

## Tantos proyectos como necesites

Cada proyecto es un archivo `.md` en `src/content/projects/es/`. Añade los que quieras: cada archivo nuevo crea su página, su tarjeta en la portada y su entrada en el RSS y en el sitemap. No hace falta tocar código.

- **El nombre del archivo es la dirección**: `mi-proyecto.md` se publica en `/projects/mi-proyecto`.
- **Para quitar un ejemplo**, borra su archivo.
- **Para ocultar un proyecto** sin borrarlo, añade `draft: true`.

## Los campos de arriba

Entre las dos líneas `---` del principio del archivo hay unos campos que describen el proyecto:

| Campo | Para qué sirve | Obligatorio |
|-------|----------------|-------------|
| `title` | El nombre del proyecto | Sí |
| `description` | El resumen de su tarjeta y de los buscadores | Sí |
| `category` | Su categoría: `category-1`, `category-2` o `category-3` | Sí |
| `date` | Cuándo lo hiciste | Sí |
| `cover` | Su imagen de portada, como `src/assets/mi-portada.jpg` | No |
| `coverAlt` | Una descripción de la portada, para lectores de pantalla | Con `cover` |
| `tags` | Palabras clave | No |
| `order` | Su posición en la portada | No |

Este proyecto es de la **Categoría 3**. Los nombres de las categorías se cambian en `categories`, dentro de `site.config.ts`.

## Qué puedes escribir

Debajo de los campos va el proyecto en sí, en Markdown. Una estructura habitual, sea cual sea tu oficio:

1. **Contexto**: el encargo, el cliente y tu papel.
2. **Proceso**: cómo lo abordaste y las decisiones clave.
3. **El trabajo**: lo que hiciste, con imágenes, vídeo o enlaces.
4. **Resultado**: qué cambió, con cifras si las tienes.

> Una cita se ve así. Úsala para las palabras de un cliente o una idea que quieras destacar.

Las tablas sirven para comparar el antes y el después:

| Métrica | Antes | Después |
|---------|-------|---------|
| Visitas al mes | 1.200 | 4.800 |
| Solicitudes al mes | 3 | 11 |

Y los bloques de código, si tu trabajo incluye desarrollo:

```typescript
interface Project {
  title: string;
  category: 'category-1' | 'category-2' | 'category-3';
}
```

## Tu idioma

Tu portfolio se publica en el idioma que pongas en `lang`, dentro de `site.config.ts`. Cada idioma tiene su carpeta: `src/content/projects/en/` para inglés, `src/content/projects/es/` para español. Escribe en la tuya y borra las demás si no las necesitas.
