---
title: Design System Documentation
description: Redesigning the documentation of a design system to make it easier to find and to adopt, for developers and designers alike.
category: systems
date: 2024-08-05
tags: [documentation, design system, adoption]
draft: false
order: 4
---

## Context

A software company had extensive technical documentation for its design system, and nobody used it. Teams asked for examples in Slack or copied from earlier projects instead of opening the official docs.

### The challenge

Turn the documentation into something genuinely useful, so that adoption stopped being an effort.

## Process

We looked at how teams actually searched for and used the information:

- Interviews with developers and designers.
- Analysis of failed searches inside the documentation.
- Card sorting of the content architecture.

1. Identify the most frequent tasks.
2. Redesign the navigation and the component pages.
3. Measure how long it took to find an answer.

> "I don't need to learn the whole system, I need to know how to use this one component right now." — Frontend developer.

## Content structure

Every component page follows the same template:

```markdown
## Overview
A short description and when to use it.

## Usage
Examples of correct and incorrect use.

## Props
A table of properties, with types and default values.

## Accessibility
Accessibility considerations.

## Code
A working snippet, ready to copy.
```

| Section | Reported use |
|---------|--------------|
| Code | Very high |
| Props | High |
| Usage | High |
| Accessibility | Medium |

## Outcome

- [x] Support questions down by 50%.
- [x] Documentation use up by 70%.
- [ ] Embed interactive examples from Storybook.

<!-- Your screenshot here: ![Component documentation page](../../assets/my-screenshot.jpg) -->

---

The documentation stopped being a repository and became an internal product aimed at solving real problems.
