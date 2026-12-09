---
title: Accessible Tokens and Components
description: Defining semantic tokens and accessible components for an online education platform.
category: systems
date: 2024-10-30
tags: [tokens, accessibility, components]
draft: false
order: 2
---

## Context

An online education platform was getting complaints about hard-to-read text and interactive states that were difficult to tell apart. The team decided to refactor its tokens and components with accessibility as a core requirement.

### The challenge

Establish a system of semantic tokens that guaranteed contrast, consistency and scalability.

## Process

The work ran along three parallel tracks:

- An audit of contrast and colour use.
- Semantic tokens defined by context.
- A refactor of the critical components.

1. Measure the contrast of every existing colour-text pair.
2. Group tokens by intent: action, information, success, warning, error.
3. Validate components with screen readers and keyboard navigation.

> "Accessibility isn't an add-on; it's a quality property of the system." — Lead designer.

## Semantic tokens

An example token structure for feedback states:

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

| Element | Contrast ratio | Level |
|---------|----------------|-------|
| Body text | 16.5:1 | AAA |
| Primary button | 12.3:1 | AAA |
| Links | 7.2:1 | AA |

## Outcome

- [x] 100% of components with a visible focus state.
- [x] AA compliance across the whole product.
- [ ] External accessibility certification.

<!-- Your screenshot here: ![Token table in Figma](../../assets/my-screenshot.jpg) -->

---

The token system meant future brand changes would not break the accessibility already earned.
