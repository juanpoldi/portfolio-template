---
title: Ethnography in a Logistics Centre
description: An ethnographic study to redesign the warehouse management app used by logistics operators.
category: research
date: 2024-08-22
tags: [logistics, ethnography, frontline workers]
draft: false
order: 4
---

## Context

A logistics company wanted to rebuild the app its operators use on the warehouse floor. Earlier versions had been designed from the office, without accounting for where it is actually used: noise, gloves, time pressure and lighting that changes through the day.

### The challenge

Understand the operators' real work in order to design an interface that is safe, fast and usable in difficult conditions.

## Process

We spent two weeks in the field:

- Non-participant observation across three different shifts.
- Informal interviews with operators and supervisors.
- A review of the devices and accessories in use.

1. Document the current flows with photographs and notes.
2. Identify recurring gestures, shortcuts and mistakes.
3. Co-design the solutions with the operators themselves.

> "With my gloves on, half the time I have to take them off just to touch the screen." — Warehouse operator.

## Findings

The research showed that the app gave prominence to secondary information and buried the critical data. Operators needed large actions, immediate feedback and the order status always in view.

```python
# Prioritising what goes on screen
def screen_priority(order_status, next_task):
    if order_status == 'urgent':
        return ['alert', 'location', 'confirm']
    return ['location', 'quantity', 'confirm']
```

| Context | Design implication |
|---------|--------------------|
| Used with gloves | Large touch targets |
| High noise | Visual and haptic feedback |
| Changing light | High contrast and a light mode |
| Time pressure | One-tap actions |

## Recommendations

- [x] A high-contrast mode for outdoor areas.
- [x] Larger primary buttons.
- [ ] Optional voice readout.

<!-- Your screenshot here: ![Operator using a device in the warehouse](../../assets/my-screenshot.jpg) -->

---

The project made clear that for a work tool, the physical context matters as much as the digital one.
