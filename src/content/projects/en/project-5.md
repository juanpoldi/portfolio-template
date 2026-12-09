---
title: Project 5
description: Example project number 5. Replace it with one of your own projects.
category: category-3
date: 2026-08-01
tags: [example]
draft: false
order: 5
---

This is an example project. **All of its content is a Markdown file**: `src/content/projects/en/project-5.md`. Rewrite it with one of your own projects.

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

This project belongs to **Category 3**. The names of the categories are set in `categories`, inside `site.config.ts`.

## What you can write

Below the fields goes the project itself, in Markdown. A common structure, whatever your field:

1. **Context**: the brief, the client and your role.
2. **Process**: how you approached it and the key decisions.
3. **The work**: what you made, with images, video or links.
4. **Outcome**: what changed, with figures where you have them.

> A quote looks like this. Use it for a client's words or an idea you want to stand out.

Tables are useful for comparing before and after:

| Metric | Before | After |
|--------|--------|-------|
| Visits per month | 1,200 | 4,800 |
| Enquiries per month | 3 | 11 |

And code blocks, if your work includes development:

```typescript
interface Project {
  title: string;
  category: 'category-1' | 'category-2' | 'category-3';
}
```

## Your language

Your portfolio is published in the language set in `lang`, inside `site.config.ts`. Each language has its own folder: `src/content/projects/en/` for English, `src/content/projects/es/` for Spanish. Write in yours and delete the others if you don't need them.
