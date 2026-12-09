---
title: Paediatric Telemedicine
description: Designing a telemedicine platform for paediatrics, built around families' trust and a flow they can follow.
category: product
date: 2024-07-05
tags: [health, telemedicine, accessibility]
draft: false
order: 5
---

## Context

The paediatric clinic **PequeSalud** wanted to offer online appointments and spare families unnecessary trips. The main obstacle was not technical: many parents did not trust remote care for their children.

### The challenge

Design an experience that felt **warm, safe and professional** from the first contact.

## Process

The project combined research with paediatricians, families and administrative staff:

- Interviews with 15 families with children aged 0 to 12.
- Observation of in-person appointments, to understand the dynamics.
- Co-design with paediatricians on what clinical information mattered.

1. Map the moments of anxiety along the flow.
2. Write supportive messages for before, during and after the appointment.
3. Build a system of reminders and preparation beforehand.

> "I need to feel the doctor is really looking at her, even through a screen." — Parent.

## Solution

The platform has a virtual waiting room, a check-in beforehand with photos and symptoms, and a shared summary at the end. The whole flow is designed with high contrast and legible type.

```tsx
function WaitingRoom({ appointment }: { appointment: Appointment }) {
  return (
    <section aria-live="polite">
      <h2>Your paediatrician will see you shortly</h2>
      <p>Dr {appointment.doctor.name} · {appointment.estimatedWait} min</p>
    </section>
  );
}
```

| Metric | Result |
|--------|--------|
| Family satisfaction | 4.6 / 5 |
| Resolved without an in-person visit | 68% |
| Average wait | 4 min |

## Outcome

- [x] Launched across three centres.
- [x] No-shows down by 30%.
- [ ] Extend to other paediatric specialities.

<!-- Your screenshot here: ![Virtual waiting room](../../assets/my-screenshot.jpg) -->

---

The project was a reminder that in healthcare you design for emotions, not only for efficiency.
