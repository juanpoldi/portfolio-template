---
title: Etnografía en Centro Logístico
description: Estudio etnográfico para rediseñar la aplicación de gestión de almacén usada por operarios de logística.
category: investigacion
cover: https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80&fit=crop
coverAlt: Vista elevada de un almacén logístico con estanterías, cajas de cartón y bandejas amarillas
date: 2024-08-22
tags: [logística, etnografía, operarios]
draft: false
order: 4
---

## Contexto

Una empresa logística quería renovar la app que usan los operarios en los almacenes. Las primeras versiones habían sido diseñadas desde la oficina, sin considerar el contexto físico de uso: ruido, guantes, prisa y condiciones lumínicas variables.

### Reto

Entender el trabajo real de los operarios para diseñar una interfaz segura, rápida y usable en condiciones difíciles.

## Proceso

Realizamos inmersiones de campo durante dos semanas:

- Observación no participante en tres turnos diferentes.
- Entrevistas informales con operarios y responsables.
- Análisis de los dispositivos y accesorios utilizados.

1. Documentar flujos actuales con fotografías y notas.
2. Identificar gestos, atajos y errores recurrentes.
3. Co-diseñar soluciones con los propios operarios.

> "Con los guantes puestos, muchas veces tengo que quitármelos para tocar la pantalla." — Operario de almacén.

## Hallazgos

La investigación reveló que la app priorizaba información secundaria y ocultaba datos críticos. Los operarios necesitaban acciones grandes, retroalimentación inmediata y visibilidad del estado del pedido.

```python
# Ejemplo de priorización de información en pantalla
def screen_priority(order_status, next_task):
    if order_status == 'urgent':
        return ['alert', 'location', 'confirm']
    return ['location', 'quantity', 'confirm']
```

| Contexto | Implicación de diseño |
|----------|----------------------|
| Uso con guantes | Zonas táctiles grandes |
| Ruido elevado | Retroalimentación visual y háptica |
| Luz cambiante | Alto contraste y modo claro |
| Prisa | Acciones de un solo toque |

## Recomendaciones

- [x] Diseñar modo de alto contraste para exteriores.
- [x] Aumentar tamaño de botones principales.
- [ ] Implementar lectura por voz opcional.

![Operario usando dispositivo en almacén](https://images.unsplash.com/photo-1553413077-190dd305871c?w=1200&q=80&fit=crop)

---

El proyecto evidenció que el contexto físico es tan importante como el digital cuando se diseñan herramientas de trabajo.
