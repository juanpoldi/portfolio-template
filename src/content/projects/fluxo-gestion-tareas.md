---
title: Fluxo - Gestión de Tareas
description: Diseño de una app de gestión de tareas enfocada en equipos híbridos, con énfasis en foco y priorización.
category: producto
date: 2024-08-12
tags: [productividad, app, equipos]
draft: false
order: 4
---

## Contexto

**Fluxo** nació como una idea de startup para equipos distribuidos que necesitan priorizar sin reuniones constantes. El desafío era diferenciarse en un mercado saturado con una propuesta clara: *menos herramientas, más foco*.

### Reto

Diseñar una experiencia que reduzca la ansiedad por la sobrecarga de tareas y ayude a decidir qué hacer a continuación.

## Proceso

Seguimos un proceso lean de validación continua:

- Encuestas a 200 profesionales de equipos remotos.
- Entrevistas de descubrimiento semanales.
- Prototipos rápidos con herramientas no-code.

1. Entender cómo priorizan actualmente.
2. Identificar el momento de mayor fricción.
3. Diseñar una vista diaria basada en intención.

> "Cada mañana abro cinco herramientas y no sé por dónde empezar." — Usuario objetivo.

## Solución

Fluxo propone una **vista del día** con tres bloques: foco, colaboración y seguimiento. Cada tarea tiene un nivel de energía asociado para ayudar a planificar mejor.

```python
def daily_plan(tasks, energy_level):
    focus = [t for t in tasks if t.energy == energy_level and t.urgent]
    collaboration = [t for t in tasks if t.requires_others]
    follow_up = [t for t in tasks if t.waiting]
    return focus[:3] + collaboration + follow_up
```

| Concepto | Descripción |
|----------|-------------|
| Vista del día | Plan diario automático |
| Modo foco | Oculta distracciones |
| Resumen semanal | Balance de carga |

## Resultados

- [x] MVP validado con 50 equipos beta.
- [x] 4,7 estrellas en early access.
- [ ] Lanzar versión iOS nativa.

<!-- Tu captura aquí: ![Vista del día de Fluxo](../../assets/mi-captura.jpg) -->

---

La clave del diseño fue eliminar lo innecesario y poner el foco en la intención del usuario cada mañana.
