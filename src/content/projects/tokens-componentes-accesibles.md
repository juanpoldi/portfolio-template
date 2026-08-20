---
title: Tokens y Componentes Accesibles
description: Definición de tokens semánticos y componentes accesibles para una plataforma de educación online.
category: sistemas
cover: https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&q=80&fit=crop
coverAlt: Escritorio junto a una ventana con un portátil, un cuaderno abierto con bolígrafo y una taza de café
date: 2024-10-30
tags: [tokens, accesibilidad, componentes]
draft: false
order: 2
---

## Contexto

Una plataforma de educación online recibió quejas sobre la baja legibilidad de sus textos y la dificultad para distinguir estados interactivos. El equipo decidió refactorizar los tokens y componentes con accesibilidad como requisito central.

### Reto

Establecer un sistema de tokens semánticos que garantizara contraste, consistencia y escalabilidad.

## Proceso

El trabajo se organizó en tres líneas paralelas:

- Auditoría de contraste y uso de color.
- Definición de tokens semánticos por contexto.
- Refactorización de componentes críticos.

1. Medir contraste de todos los pares color-texto existentes.
2. Agrupar tokens por intención: acción, información, éxito, advertencia, error.
3. Validar componentes con lectores de pantalla y navegación por teclado.

> "La accesibilidad no es un añadido; es una propiedad de calidad del sistema." — Diseñadora líder.

## Tokens semánticos

Ejemplo de estructura de tokens para estados de retroalimentación:

```css
:root {
  --feedback-success-bg: #052e16;
  --feedback-success-fg: #bbf7d0;
  --feedback-warning-bg: #422006;
  --feedback-warning-fg: #fde68a;
  --feedback-error-bg: #450a0a;
  --feedback-error-fg: #fecaca;
}
```

| Elemento | Ratio de contraste | Nivel |
|----------|-------------------|-------|
| Texto principal | 16,5:1 | AAA |
| Botón primario | 12,3:1 | AAA |
| Enlaces | 7,2:1 | AA |

## Resultados

- [x] 100 % de componentes con foco visible.
- [x] Cumplimiento AA en todo el producto.
- [ ] Certificación de accesibilidad externa.

![Tabla de tokens en Figma](https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&q=80&fit=crop)

---

El sistema de tokens permitió que futuros cambios de marca no rompieran la accesibilidad acumulada.
