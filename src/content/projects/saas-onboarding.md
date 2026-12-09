---
title: B2B SaaS Onboarding
description: Designing a guided onboarding flow that cut the time-to-value of a data analytics tool.
category: product
date: 2024-10-08
tags: [saas, onboarding, b2b]
draft: false
order: 2
---

## Context

The analytics platform **DataPulse** had an activation problem: only 18% of new users finished the initial setup in their first seven days. We needed an onboarding that quickly connected the tool to the user's business goal.

### Goal

Raise the activation rate to **45%** in the first month after launch.

## Process

The team took a *jobs-to-be-done* approach to understand why users bought the tool:

- Interviews with stakeholders in sales and customer success.
- Analysis of funnel data and product events.
- Interactive prototypes with different levels of guidance.

1. Identify the three most common use cases.
2. Design a step-by-step contextual assistant.
3. Validate with real users before launch.

> "I don't want to see every feature, I want to see how this saves me time every Monday." — DataPulse user.

## Solution

The new onboarding combines **goal-based progression** with preconfigured templates. Users pick a use case (sales, marketing or operations) and the system adapts the experience.

```javascript
const onboardingSteps = [
  { id: 'welcome', title: 'Welcome' },
  { id: 'connect', title: 'Connect a data source' },
  { id: 'template', title: 'Choose a template' },
  { id: 'insights', title: 'First insight' },
];
```

| Version | 7-day activation | Completion |
|---------|------------------|------------|
| Original | 18% | 22% |
| New | 47% | 61% |

## Outcome

- [x] We beat the activation target.
- [x] 35% fewer early support tickets.
- [ ] Ship a multilingual onboarding.

<!-- Your screenshot here: ![Onboarding assistant screenshot](../../assets/my-screenshot.jpg) -->

---

The main lesson was that fewer options up front produce stronger long-term commitment.
