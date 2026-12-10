# Static pages

**English** · [Español](pages.es.md)

These are the site's fixed pages: "Page 1", "Page 2" and the four legal ones. Their content lives in your language's folder, `src/content/pages/en/` or `src/content/pages/es/`, depending on `lang` in `site.config.ts`. Unlike projects, **a page is two files**.

This is the part you can't guess from reading the code: creating only the Markdown file publishes nothing.

---

## Current pages

| Content | Wrapper | URL |
|---|---|---|
| `src/content/pages/<language>/about.md` | `src/pages/about.astro` | `/about` |
| `src/content/pages/<language>/services.md` | `src/pages/services.astro` | `/services` |
| `src/content/pages/<language>/legal-notice.md` | `src/pages/legal/legal-notice.astro` | `/legal/legal-notice` |
| `src/content/pages/<language>/privacy.md` | `src/pages/legal/privacy.astro` | `/legal/privacy` |
| `src/content/pages/<language>/cookies.md` | `src/pages/legal/cookies.astro` | `/legal/cookies` |
| `src/content/pages/<language>/terms.md` | `src/pages/legal/terms.astro` | `/legal/terms` |

**Just editing the text:** open the `.md` and write. Nothing else is needed.

---

## Create a new page

### Step 1 — The content

`src/content/pages/en/contact.md`

```yaml
---
title: Contact
description: Get in touch to talk about your next project.
pageType: ContactPage
updated: 2025-03-14
---

## Let's talk

The page text, in Markdown.
```

| Field | Details |
|---|---|
| `title` | Required. It's the `<h1>` and the basis of the `<title>`. |
| `description` | Required. It's the meta description: aim for 150–160 characters. |
| `pageType` | Page type for search engines: `WebPage` (default), `AboutPage`, `ContactPage`, `ProfilePage` or `FAQPage`. |
| `updated` | Optional. Date of the last revision; useful on legal pages. |

It also accepts `seoTitle`, `seoDescription`, `ogImage`, `noindex` and `nofollow` — see [seo.md](seo.md).

### Step 2 — The wrapper

`src/pages/contact.astro`. Copy `about.astro` and change **two things**:

```astro
---
import { getEntry, render } from 'astro:content';
import BaseLayout from '../layouts/BaseLayout.astro';
import ContentHeader from '../components/ContentHeader.astro';
import ProseContent from '../components/ProseContent.astro';

const entry = await getEntry('pages', 'contact');   // ← 1. name of the .md, without extension
if (!entry) throw new Error('Page not found');

const { Content } = await render(entry);
---

<BaseLayout
  title={entry.data.title}
  description={entry.data.description}
  seoTitle={entry.data.seoTitle}
  seoDescription={entry.data.seoDescription}
  ogImage={entry.data.ogImage}
  sitemap={entry.data.sitemap}
  noindex={entry.data.noindex}
  nofollow={entry.data.nofollow}
  pageType={entry.data.pageType}
  modifiedTime={entry.data.updated}
  breadcrumbs={[
    { label: 'Home', href: '/' },
    { label: entry.data.title },
  ]}
  currentPath="/contact"                            // ← 2. this page's URL
>
  <article class="container section">
    <ContentHeader title={entry.data.title} />
    <ProseContent>
      <Content />
    </ProseContent>
  </article>
</BaseLayout>
```

1. **The `getEntry` identifier** must match the `.md` file name exactly. If it doesn't, the page throws "Page not found" at build time.
2. **`currentPath`** is what marks the link as active in the footer. If you skip it, the page works but its link is never highlighted.

> For a page inside a folder, like `src/pages/legal/something.astro`, the imports go up one more level: `../../layouts/…`. Use `legal/privacy.astro` as your template.

### Step 3 — Link to it

A page nobody links to is a page nobody finds. Add it in `site.config.ts`:

```ts
// Main navigation, in the header
nav: [
  { href: '/contact', label: 'Contact', icon: 'ph:envelope', variant: 'secondary' },
],

// Or footer links
legalLinks: [
  { href: '/legal/something', label: 'Something' },
],
```

Icons come from [Phosphor](https://phosphoricons.com) with the `ph:` prefix. An icon that doesn't exist breaks the build.

---

## Check

```bash
npm run dev
```

- [ ] The page loads at its URL.
- [ ] Its link shows up in the header or the footer.
- [ ] While you're on it, its footer link looks active.
- [ ] The breadcrumb shows `Home > Title`.

---

## FAQ

**Why two files instead of one?**
The `.md` holds the content and the `.astro` decides how the page is put together. Keeping them apart lets a page have a different structure (extra sections, its own components) without cluttering the text.

**Can I change a page's URL?**
Yes: rename the `.astro` and update its `currentPath` and the links in `site.config.ts`. The `.md` can keep its name as long as `getEntry` still points to it.

**How do I hide a page from search engines?**
`noindex: true` in its frontmatter. It's still reachable at its URL, but it drops out of the sitemap and asks search engines not to index it.

**Can I delete the legal pages?**
Technically, yes: delete the `.md`, the `.astro` and its entry in `legalLinks`. But if the site collects any personal data or uses analytics, check first what your country's regulations require.

