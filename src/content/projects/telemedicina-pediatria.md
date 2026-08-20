---
title: Telemedicina Pediátrica
description: Diseño de una plataforma de telemedicina para pediatría, priorizando la confianza de las familias y la claridad del flujo.
category: producto
cover: https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80&fit=crop
coverAlt: Profesional sanitario con bata blanca y estetoscopio consultando un teléfono móvil
date: 2024-07-05
tags: [salud, telemedicina, accesibilidad]
draft: false
order: 5
---

## Contexto

La clínica pediátrica **PequeSalud** quería lanzar un servicio de consultas online para reducir desplazamientos innecesarios. El principal obstáculo no era tecnológico: muchas familias desconfiaban de la atención remota para sus hijos.

### Reto

Diseñar una experiencia que transmitiera **calidez, seguridad y profesionalidad** desde el primer contacto.

## Proceso

El proyecto combinó investigación con pediatras, familias y personal administrativo:

- Entrevistas con 15 familias con hijos de 0 a 12 años.
- Observación de consultas presenciales para identificar dinámicas.
- Co-diseño con pediatras sobre información clínica relevante.

1. Mapear los momentos de ansiedad en el flujo.
2. Diseñar mensajes de apoyo antes, durante y después de la consulta.
3. Crear un sistema de recordatorios y preparación previa.

> "Necesito sentir que el pediatra me está viendo de verdad, aunque sea por pantalla." — Madre usuario.

## Solución

La plataforma incluye una sala de espera virtual, check-in previo con fotos y síntomas, y un resumen compartido al finalizar. Todo el flujo está diseñado con alto contraste y tipografía legible.

```tsx
function WaitingRoom({ appointment }: { appointment: Appointment }) {
  return (
    <section aria-live="polite">
      <h2>Tu pediatra te atenderá pronto</h2>
      <p>Dr. {appointment.doctor.name} · {appointment.estimatedWait} min</p>
    </section>
  );
}
```

| Métrica | Resultado |
|---------|-----------|
| Satisfacción familiar | 4,6 / 5 |
| Consultas resueltas sin presencial | 68 % |
| Tiempo medio de espera | 4 min |

## Resultados

- [x] Lanzamiento en tres centros.
- [x] Reducción del 30 % en ausencias.
- [ ] Ampliar a especialidades pediátricas.

![Sala de espera virtual](https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=80&fit=crop)

---

El proyecto reforzó la importancia de diseñar para las emociones, no solo para la eficiencia, en contextos de salud.
