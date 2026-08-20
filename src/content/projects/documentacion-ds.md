---
title: Documentación de Diseño
description: Rediseño de la documentación de un design system para mejorar su descubrimiento y adopción entre desarrolladores y diseñadores.
category: sistemas
cover: https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80&fit=crop
coverAlt: Portátil mostrando un editor de código con resaltado de sintaxis sobre fondo oscuro
date: 2024-08-05
tags: [documentación, design system, adopción]
draft: false
order: 4
---

## Contexto

El design system de una empresa de software tenía documentación técnica extensa, pero los equipos no la usaban. Buscaban ejemplos en Slack o copiaban de proyectos anteriores en lugar de consultar la documentación oficial.

### Reto

Transformar la documentación en una herramienta útil que reduzca la fricción de adopción.

## Proceso

Investigamos cómo los equipas buscaban y usaban la información:

- Entrevistas con desarrolladores y diseñadores.
- Análisis de búsquedas fallidas en la documentación.
- Card sorting de la arquitectura de contenidos.

1. Identificar las tareas más frecuentes.
2. Rediseñar la navegación y las páginas de componente.
3. Medir el tiempo para encontrar respuestas.

> "No necesito saber todo el sistema, necesito saber cómo usar este componente ahora." — Desarrolladora frontend.

## Estructura de contenido

Cada página de componente sigue una plantilla consistente:

```markdown
## Overview
Breve descripción y cuándo usar.

## Usage
Ejemplos de uso correcto e incorrecto.

## Props
Tabla de propiedades con tipos y valores por defecto.

## Accessibility
Consideraciones de accesibilidad.

## Code
Snippet funcional listo para copiar.
```

| Sección | Uso reportado |
|---------|---------------|
| Code | Muy alto |
| Props | Alto |
| Usage | Alto |
| Accessibility | Medio |

## Resultados

- [x] Reducción del 50 % en consultas de soporte.
- [x] Aumento del 70 % en uso de la documentación.
- [ ] Integrar ejemplos interactivos en Storybook.

![Vista de documentación de componente](https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80&fit=crop)

---

La documentación dejó de ser un mero repositorio para convertirse en un producto interno orientado a resolver problemas reales.
