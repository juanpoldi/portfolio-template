---
title: Rediseño App de Banca
description: Rediseño completo de la app móvil de un banco digital para reducir el tiempo de tareas clave y mejorar la confianza del usuario.
category: producto
cover: https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80&fit=crop
coverAlt: Persona trabajando con un portátil y un teléfono móvil a la vez en una cafetería
date: 2024-11-15
tags: [fintech, app móvil, usabilidad]
draft: false
order: 1
---

## Contexto

El banco digital **NovaBank** detectó una caída en la retención de usuarios menores de 35 años. El análisis cuantitativo mostraba que el 40 % abandonaba el flujo de transferencias antes de completarlo. Nuestro reto era simplificar las operaciones cotidianas sin sacrificar seguridad ni confianza.

### Reto principal

Reducir el tiempo promedio de una transferencia desde **45 segundos a menos de 20**, manteniendo altos estándares de accesibilidad y claridad visual.

## Proceso de diseño

Trabajamos en ciclos de descubrimiento, prototipado y validación:

- **Investigación contextual** con 12 usuarios representativos.
- **Mapeo de flujos** críticos: transferencias, pagos y consulta de saldo.
- **Iteración de prototipos** en baja, media y alta fidelidad.
- **Test de usabilidad** remoto con Maze y Lookback.

1. Recopilar insights cuantitativos y cualitativos.
2. Priorizar pain points con una matriz impacto/esfuerzo.
3. Diseñar soluciones centradas en microcopies y retroalimentación.

> "El usuario no teme a la tecnología, teme no entender qué está pasando con su dinero." — Insight clave del research.

## Solución

La nueva arquitectura de información reduce los pasos de una transferencia de siete a cuatro. Se añadieron confirmaciones progresivas, iconografía consistente y un modo oscuro accesible.

El componente principal se implementó con un enfoque mobile-first:

```typescript
interface TransferProps {
  fromAccount: string;
  toAccount: string;
  amount: number;
  concept?: string;
}

function validateTransfer({ amount, toAccount }: TransferProps): boolean {
  return amount > 0 && toAccount.length >= 20;
}
```

| Métrica | Antes | Después |
|--------|-------|---------|
| Tiempo de transferencia | 45 s | 18 s |
| Tasa de abandono | 40 % | 12 % |
| NPS app | 32 | 58 |

## Resultados

- [x] Reducción del 60 % en tiempo de tarea.
- [x] Mejora de 26 puntos en NPS.
- [ ] Expansión del rediseño a la app tablet (en curso).

![Wireframes del flujo de transferencia](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&fit=crop)

---

El proyecto consolidó un sistema de componentes reutilizables que hoy sirve de base para otros productos del grupo financiero.
