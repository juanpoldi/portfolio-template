---
title: Banking App Redesign
description: A full redesign of a digital bank's mobile app, to cut the time key tasks take and earn back the user's trust.
category: product
date: 2024-11-15
tags: [fintech, mobile app, usability]
draft: false
order: 1
---

## Context

The digital bank **NovaBank** saw retention fall among users under 35. The quantitative analysis showed that 40% abandoned the transfer flow before finishing it. Our challenge was to simplify everyday operations without giving up security or trust.

### The main challenge

Cut the average time of a transfer from **45 seconds to under 20**, while keeping accessibility and visual clarity high.

## Design process

We worked in cycles of discovery, prototyping and validation:

- **Contextual research** with 12 representative users.
- **Flow mapping** for the critical journeys: transfers, payments and balance.
- **Prototype iteration** at low, medium and high fidelity.
- **Remote usability testing** with Maze and Lookback.

1. Gather the quantitative and qualitative insights.
2. Prioritise the pain points on an impact/effort matrix.
3. Design solutions built on microcopy and feedback.

> "People aren't afraid of the technology, they're afraid of not understanding what is happening to their money." — Key research insight.

## Solution

The new information architecture takes a transfer from seven steps down to four. We added progressive confirmations, consistent iconography and an accessible dark mode.

The main component was built mobile-first:

```typescript
interface TransferProps {
  fromAccount: string;
  toAccount: string;
  amount: number;
  concept?: string;
}

function validateTransfer({ amount, toAccount }: TransferProps): boolean {
  return amount > 0 && toAccount.length >= 20;
}
```

| Metric | Before | After |
|--------|--------|-------|
| Transfer time | 45 s | 18 s |
| Abandonment rate | 40% | 12% |
| App NPS | 32 | 58 |

## Outcome

- [x] Task time down by 60%.
- [x] NPS up by 26 points.
- [ ] Extend the redesign to the tablet app (under way).

<!-- Your screenshot here: ![Wireframes of the transfer flow](../../assets/my-screenshot.jpg) -->

---

The project left behind a set of reusable components that now underpins other products across the group.
