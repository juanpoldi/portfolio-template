---
title: Fintech Design System
description: Building an end-to-end design system for a fintech with web, mobile and back-office products.
category: systems
date: 2024-11-20
tags: [design system, fintech, components]
draft: false
order: 1
---

## Context

The fintech **PayNova** grew fast through acquisitions, which left a fragmented experience across its products. Every team used its own components, its own colours and inconsistent patterns.

### The challenge

Build a design system that would unify the experience, speed the teams up and guarantee accessibility from the very first component.

## Process

The project ran for nine months and followed a federated model:

- Audit of the existing interfaces.
- Design principles and tokens defined up front.
- Components built in React and Figma.
- Gradual adoption through one champion per team.

1. Inventory the current components and patterns.
2. Define a three-tier token architecture.
3. Document the decisions and the use cases.

> "A design system is not a library, it is an internal product with users of its own." — DesignOps lead.

## Architecture

The system is structured in **tokens, components and patterns**:

```json
{
  "tokens": {
    "color": { "primary": "#0a0a0a", "accent": "#737373" },
    "space": { "sm": "0.5rem", "md": "1rem" },
    "radius": { "sm": "8px", "full": "999px" }
  },
  "components": ["Button", "Input", "Card", "Modal"],
  "patterns": ["FormLayout", "EmptyState", "Confirmation"]
}
```

| Metric | Before | After |
|--------|--------|-------|
| Duplicate components | 47 | 12 |
| UI development time | 3 weeks | 5 days |
| WCAG compliance | 62% | 96% |

## Outcome

- [x] 40 documented components.
- [x] Adopted across 85% of the products.
- [ ] Migrate the back-office legacy code.

<!-- Your screenshot here: ![Component library in Figma](../../assets/my-screenshot.jpg) -->

---

The design system succeeded as much through the cultural shift that got teams to adopt it as through its technical quality.
