---
title: Onboarding para SaaS B2B
description: Diseño de un flujo de onboarding guiado que redujo el time-to-value de una herramienta de analítica de datos.
category: producto
cover: https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80&fit=crop
coverAlt: Portátil abierto sobre una mesa con un panel de métricas de usuarios en pantalla
date: 2024-10-08
tags: [saas, onboarding, b2b]
draft: false
order: 2
---

## Contexto

La plataforma de analítica **DataPulse** tenía un problema de activación: solo el 18 % de los nuevos usuarios completaba la configuración inicial en los primeros siete días. Necesitábamos un onboarding que conectara rápidamente la herramienta con el objetivo de negocio del usuario.

### Objetivo

Aumentar la tasa de activación al **45 %** en el primer mes tras el lanzamiento.

## Proceso

El equipo adoptó un enfoque de *jobs-to-be-done* para entender por qué los usuarios contrataban la herramienta:

- Entrevistas con *stakeholders* de ventas y customer success.
- Análisis de datos de embudos y eventos de producto.
- Prototipos interactivos con distintos niveles de guía.

1. Identificar los tres casos de uso más frecuentes.
2. Diseñar un asistente contextual paso a paso.
3. Validar con usuarios reales antes del lanzamiento.

> "No quiero ver todas las funciones, quiero ver cómo esto me ahorra tiempo cada lunes." — Usuario de DataPulse.

## Solución

El nuevo onboarding combina **progresión por objetivos** con plantillas preconfiguradas. Los usuarios eligen un caso de uso (ventas, marketing o operaciones) y el sistema adapta la experiencia.

```javascript
const onboardingSteps = [
  { id: 'welcome', title: 'Bienvenida' },
  { id: 'connect', title: 'Conectar fuente de datos' },
  { id: 'template', title: 'Elegir plantilla' },
  { id: 'insights', title: 'Primer insight' },
];
```

| Versión | Activación 7 días | Completitud |
|---------|-------------------|-------------|
| Original | 18 % | 22 % |
| Nueva | 47 % | 61 % |

## Resultados

- [x] Superamos el objetivo de activación.
- [x] Reducción del 35 % en tickets de soporte iniciales.
- [ ] Implementar onboarding multidioma.

![Captura del asistente de onboarding](https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80&fit=crop)

---

El aprendizaje principal fue que menos opciones iniciales generan mayor compromiso a largo plazo.
