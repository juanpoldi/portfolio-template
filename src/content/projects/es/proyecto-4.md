---
title: Proyecto 4
description: Caso de estudio de ejemplo número 4. Sustitúyelo por uno de tus proyectos.
category: category-2
date: 2026-09-01
tags: [example]
draft: false
order: 4
---

Este es un caso de estudio de ejemplo. **Todo su contenido es un archivo Markdown**: `src/content/projects/es/proyecto-4.md`. Reescríbelo con uno de tus proyectos.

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

Este proyecto es de la **Categoría 2**. Los nombres de las categorías se cambian en `categories`, dentro de `site.config.ts`.

## Qué puedes escribir

Debajo de los campos va el caso de estudio en sí, en Markdown. Una estructura habitual:

1. **Contexto**: el problema, el cliente y tu papel.
2. **Proceso**: investigación, ideas, prototipos y pruebas.
3. **Solución**: qué diseñaste y por qué.
4. **Resultado**: qué cambió, con cifras si las tienes.

> Una cita se ve así. Úsala para un hallazgo de la investigación o las palabras de un cliente.

Las tablas sirven para comparar el antes y el después:

| Métrica | Antes | Después |
|---------|-------|---------|
| Tiempo de la tarea | 45 s | 18 s |
| Tasa de abandono | 40 % | 12 % |

Y los bloques de código, si tu trabajo incluye desarrollo:

```typescript
interface Project {
  title: string;
  category: 'category-1' | 'category-2' | 'category-3';
}
```

## Tu idioma

Tu portfolio se publica en el idioma que pongas en `lang`, dentro de `site.config.ts`. Cada idioma tiene su carpeta: `src/content/projects/en/` para inglés, `src/content/projects/es/` para español. Escribe en la tuya y borra las demás si no las necesitas.
