---
title: Project 1
description: Example case study number 1. Replace it with one of your own projects.
category: category-1
date: 2026-12-01
tags: [example]
draft: false
order: 1
---

This is an example case study. **All of its content is a Markdown file**: `src/content/projects/en/project-1.md`. Rewrite it with one of your own projects.

## As many projects as you need

Each project is a `.md` file in `src/content/projects/en/`. Add as many as you want: every new file creates its page, its card on the home page and its entry in the RSS feed and the sitemap. You don't need to touch any code.

- **The file name is the address**: `my-project.md` is published at `/projects/my-project`.
- **To remove an example**, delete its file.
- **To hide a project** without deleting it, add `draft: true`.

## The fields at the top

Between the two `---` lines at the top of the file there are a few fields that describe the project:

| Field | What it does | Required |
|-------|--------------|----------|
| `title` | The project's name | Yes |
| `description` | The summary on its card and in search results | Yes |
| `category` | Its category: `category-1`, `category-2` or `category-3` | Yes |
| `date` | When it was done | Yes |
| `cover` | Its cover image, such as `src/assets/my-cover.jpg` | No |
| `coverAlt` | A description of the cover, for screen readers | With `cover` |
| `tags` | Keywords | No |
| `order` | Its position on the home page | No |

This project belongs to **Category 1**. The names of the categories are set in `categories`, inside `site.config.ts`.

## What you can write

Below the fields goes the case study itself, in Markdown. A common structure:

1. **Context**: the problem, the client and your role.
2. **Process**: research, ideas, prototypes and tests.
3. **Solution**: what you designed and why.
4. **Outcome**: what changed, with figures where you have them.

> A quote looks like this. Use it for a research insight or a client's words.

Tables are useful for comparing before and after:

| Metric | Before | After |
|--------|--------|-------|
| Task time | 45 s | 18 s |
| Drop-off rate | 40% | 12% |

And code blocks, if your work includes development:

```typescript
interface Project {
  title: string;
  category: 'category-1' | 'category-2' | 'category-3';
}
```

## Your language

Your portfolio is published in the language set in `lang`, inside `site.config.ts`. Each language has its own folder: `src/content/projects/en/` for English, `src/content/projects/es/` for Spanish. Write in yours and delete the others if you don't need them.
