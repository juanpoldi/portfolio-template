---
title: Design System Fintech
description: Creación de un sistema de diseño end-to-end para una fintech con productos web, móvil y back-office.
category: sistemas
cover: https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&fit=crop
coverAlt: Pantalla de portátil con un panel de analítica web lleno de gráficos de barras y líneas
date: 2024-11-20
tags: [design system, fintech, componentes]
draft: false
order: 1
---

## Contexto

La fintech **PayNova** creció rápidamente mediante adquisiciones, lo que generó una experiencia fragmentada entre productos. Cada equipo usaba componentes propios, colores diferentes y patrones inconsistentes.

### Reto

Crear un design system que unificara la experiencia, acelerara los equipos y garantizara la accesibilidad desde el primer componente.

## Proceso

El proyecto duró nueve meses y siguió una metodología de federación:

- Auditoría de interfaces existentes.
- Definición de principios de diseño y tokens.
- Construcción de componentes con React y Figma.
- Adopción gradual mediante embajadores por equipo.

1. Inventariar componentes y patrones actuales.
2. Definir la arquitectura de tokens en tres niveles.
3. Documentar decisiones y casos de uso.

> "El design system no es una librería, es un producto interno con usuarios propios." — Lead de DesignOps.

## Arquitectura

El sistema se estructura en **tokens, componentes y patrones**:

```json
{
  "tokens": {
    "color": { "primary": "#0a0a0a", "accent": "#737373" },
    "space": { "sm": "0.5rem", "md": "1rem" },
    "radius": { "sm": "8px", "full": "999px" }
  },
  "components": ["Button", "Input", "Card", "Modal"],
  "patterns": ["FormLayout", "EmptyState", "Confirmation"]
}
```

| Métrica | Antes | Después |
|---------|-------|---------|
| Componentes duplicados | 47 | 12 |
| Tiempo de desarrollo UI | 3 semanas | 5 días |
| Cumplimiento WCAG | 62 % | 96 % |

## Resultados

- [x] 40 componentes documentados.
- [x] Adopción en el 85 % de los productos.
- [ ] Migrar legacy del back-office.

![Librería de componentes en Figma](https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=1200&q=80&fit=crop)

---

El éxito del design system dependió tanto de la calidad técnica como del cambio cultural para que los equipos lo adoptaran.
