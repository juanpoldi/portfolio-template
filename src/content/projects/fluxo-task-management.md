---
title: Fluxo — Task Management
description: Designing a task management app for hybrid teams, built around focus and prioritisation.
category: product
date: 2024-08-12
tags: [productivity, app, teams]
draft: false
order: 4
---

## Context

**Fluxo** started as a startup idea for distributed teams that need to prioritise without meeting constantly. The challenge was standing out in a crowded market with a clear promise: *fewer tools, more focus*.

### The challenge

Design an experience that takes the anxiety out of an overloaded task list and helps people decide what to do next.

## Process

We followed a lean process of continuous validation:

- A survey of 200 professionals working in remote teams.
- Weekly discovery interviews.
- Fast prototypes built with no-code tools.

1. Understand how they prioritise today.
2. Find the moment of greatest friction.
3. Design a daily view built around intent.

> "Every morning I open five tools and I have no idea where to start." — Target user.

## Solution

Fluxo offers a **day view** with three blocks: focus, collaboration and follow-up. Each task carries an energy level, which makes planning the day more realistic.

```python
def daily_plan(tasks, energy_level):
    focus = [t for t in tasks if t.energy == energy_level and t.urgent]
    collaboration = [t for t in tasks if t.requires_others]
    follow_up = [t for t in tasks if t.waiting]
    return focus[:3] + collaboration + follow_up
```

| Concept | What it does |
|---------|--------------|
| Day view | An automatic daily plan |
| Focus mode | Hides everything else |
| Weekly summary | Shows how the load is spread |

## Outcome

- [x] MVP validated with 50 beta teams.
- [x] 4.7 stars in early access.
- [ ] Ship a native iOS version.

<!-- Your screenshot here: ![The Fluxo day view](../../assets/my-screenshot.jpg) -->

---

The design worked by removing everything unnecessary and putting the user's intent for the morning front and centre.
