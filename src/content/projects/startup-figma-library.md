---
title: Figma Library for a Startup
description: Building a Figma library that could scale with a fast-growing startup.
category: systems
date: 2024-09-18
tags: [figma, startup, library]
draft: false
order: 3
---

## Context

An HR tech startup doubled its design team in six months. With no central library, every designer built similar components in a different way, piling up inconsistencies and design debt.

### The challenge

Create a Figma library that could grow with the team without becoming a bottleneck.

## Process

The approach was pragmatic and incremental:

- Map the components that already existed across every file.
- Agree on naming and structure conventions.
- Publish the library and set a rhythm for updates.

1. Collect examples of each component.
2. Decide what belongs in the library and what stays local.
3. Build variants and boolean properties in Figma.

> "I'd rather have a small library people use than a perfect one nobody touches." — Design lead.

## Structure

The library is organised into themed pages:

```markdown
📁 NovaHR Library
├── 🧱 Foundations
│   ├── Colour
│   ├── Typography
│   └── Spacing
├── 🧩 Components
│   ├── Buttons
│   ├── Inputs
│   └── Cards
└── 📐 Patterns
    ├── Forms
    ├── Lists
    └── Empty states
```

| Indicator | Start | Month 6 |
|-----------|-------|---------|
| Files using the library | 2 | 18 |
| Shared components | 14 | 56 |
| Time spent on repetitive work | High | Low |

## Outcome

- [x] Library published and adopted.
- [x] Screen design time down by 40%.
- [ ] Automate release notes with a plugin.

<!-- Your screenshot here: ![The Figma library](../../assets/my-screenshot.jpg) -->

---

What made it work was starting with a few well-built components and adding new ones only once reuse had been proven.
