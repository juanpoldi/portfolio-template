---
title: Page 1
description: An example page written in Markdown. Replace this text with your own.
updated: 2026-12-09
pageType: ProfilePage
---

This is an example page. **All of its content is a Markdown file** that you can rewrite however you like: a bio, your experience, your tools, a contact page… whatever your portfolio needs.

## Where it lives

| What | Where |
|------|-------|
| This page's text | `src/content/pages/en/about.md` |
| Its name in the menu and on the home page | `nav` and `hero.ctas` in `site.config.ts` |
| Its address | `/about` |

The second page works exactly the same way, in `src/content/pages/en/services.md`.

## How to write it

At the top of the file, between the two `---` lines, there are a few fields that are not shown as body text:

- `title`: the page heading, and its title in search results.
- `description`: the summary search engines and social networks show.
- `updated`: the date of your latest revision.

Below them goes the content, in Markdown. You can use:

1. Headings with `##` and `###`.
2. **Bold**, *italics* and [links](https://www.markdownguide.org/basic-syntax/).
3. Bulleted and numbered lists, like this one.
4. Quotes, tables and code blocks.

> A quote looks like this. Use it for a principle, a testimonial or an idea you want to stand out.

```markdown
## My experience

I'm a **product designer** with eight years of experience.
```

## Your language

Your portfolio is published in the language set in `lang`, inside `site.config.ts`. Each language has its own folder: `src/content/pages/en/` for English, `src/content/pages/es/` for Spanish. Write in yours and delete the others if you don't need them.
