---
title: Librería Figma para Startup
description: Construcción de una librería Figma escalable para una startup en crecimiento acelerado.
category: sistemas
cover: https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&q=80&fit=crop
coverAlt: Icono tridimensional de una aplicación sobre un fondo azul oscuro
date: 2024-09-18
tags: [figma, startup, librería]
draft: false
order: 3
---

## Contexto

Una startup de *hr tech* dobló su equipo de diseño en seis meses. Sin librería centralizada, cada diseñador construía componentes similares de forma distinta, generando inconsistencias y deuda de diseño.

### Reto

Crear una librería Figma que pudiera crecer con el equipo sin convertirse en un cuello de botella.

## Proceso

El enfoque fue pragmático y evolutivo:

- Mapear componentes existentes en todos los archivos.
- Definir convenciones de nomenclatura y estructura.
- Publicar la librería y establecer un ritmo de actualizaciones.

1. Reunir ejemplos de cada componente.
2. Decidir qué entra en la librería y qué queda local.
3. Crear variantes y propiedades booleanas en Figma.

> "Prefiero una librería pequeña y usada a una librería perfecta que nadie toca." — Design lead.

## Estructura

La librería se organiza en páginas temáticas:

```markdown
📁 Librería NovaHR
├── 🧱 Fundamentos
│   ├── Color
│   ├── Tipografía
│   └── Espaciado
├── 🧩 Componentes
│   ├── Botones
│   ├── Inputs
│   └── Cards
└── 📐 Patrones
    ├── Formularios
    ├── Listados
    └── Vacíos
```

| Indicador | Inicio | Mes 6 |
|-----------|--------|-------|
| Archivos con librería | 2 | 18 |
| Componentes compartidos | 14 | 56 |
| Tiempo en tareas repetitivas | Alto | Bajo |

## Resultados

- [x] Librería publicada y adoptada.
- [x] Reducción del 40 % en tiempo de diseño de pantallas.
- [ ] Automatizar release notes con plugins.

![Captura de la librería Figma](https://images.unsplash.com/photo-1558655146-d09347e92766?w=1200&q=80&fit=crop)

---

La clave fue empezar con pocos componentes bien estructurados e ir añadiendo nuevos solo cuando se demostraba su reutilización.
