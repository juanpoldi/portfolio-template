# Customize the portfolio

**English** · [Español](CUSTOMIZE.es.md)

This portfolio ships with generic sample text —"Your Name", "Category 1", "Page 1", "Link 1"— that marks where everything goes. To make it yours, replace it with your own.

**Two ways to do it:**

- **With an agent.** Fill in the form below and run `/personalizar` in Claude Code. It takes care of everything: the configuration, the legal pages and the README.
- **By hand.** Fill in the form as a reference and copy the values into `site.config.ts`. Then go through the list in the "What to edit" section.

---

## Your domain

The project isn't tied to any domain: it works on whichever one you use. You declare it **in a single place**, the `url` field in `site.config.ts`, and from there everything else follows: each page's canonical, the Open Graph tags, `sitemap.xml`, the RSS feed and `robots.txt`. There isn't a single hardcoded URL in the code.

```ts
// site.config.ts
url: 'https://mydomain.com',   // yours, no trailing slash
```

**`url` must be an origin, with no subfolder.** `https://mydomain.com`, `https://www.mydomain.com` and `https://portfolio.mydomain.com` all work. The subfolder, if there is one, goes separately, in `basePath`.

### If you publish in a subfolder

When the site doesn't hang from the domain root —GitHub Pages served under `/repo-name`, for example—, declare that subpath in `basePath`:

```ts
// site.config.ts
url: 'https://myuser.github.io',
basePath: '/my-portfolio',      // '/' if it hangs from the root
```

From there, every link, image, canonical, the sitemap, the manifest and `robots.txt` get the right prefix. It doesn't matter how you write it (`my-portfolio`, `/my-portfolio/`, `my/portfolio`): it's normalized automatically.

In preview deployments you can set the `PUBLIC_BASE_PATH` environment variable, which takes precedence over `basePath`, just as `PUBLIC_SITE_URL` does over `url`.

> Two caveats about subfolders: crawlers only read `robots.txt` at the domain root (in a subfolder it's generated but not honored), and **you have to restart `npm run dev`** after changing `basePath`.

**If you don't know it yet.** Leave the sample value and keep working: the site builds and looks the same in `npm run dev`. The only things that stay wrong until you set it are the absolute URLs —canonical, share images, sitemap—, so just change it before you actually publish.

**If you change it later**, it's a single value: edit it and rebuild. Nothing else needs touching.

**In preview deployments** (Netlify, Vercel, test branches), set the `PUBLIC_SITE_URL` environment variable to the temporary URL: it takes precedence over `site.config.ts`, so previews don't pollute the real site's canonical.

> After changing the domain, **restart `npm run dev`**: that value is read at startup and isn't hot-reloaded.

---

## Your language

The template comes **in English**. The language is declared on a single line, right above the configuration:

```ts
// site.config.ts
const lang = 'en';   // 'en' and 'es' are included
```

That value sets the language of the whole portfolio:

- **The sample content.** Pages and projects live in one folder per language (`src/content/pages/en/`, `src/content/pages/es/`, and the same in `projects/`), and only the one for the chosen language is published. The sample text in `site.config.ts` —name, headline, categories, menu, footer— also comes in that language.
- **The interface.** It sets the `lang` of `<html>`, picks the text the template writes on its own (menu labels, "All", the error page, screen reader labels) and, if you don't declare `locale`, derives `og:locale` (`en` → `en_US`, `pt-BR` → `pt_BR`).

When you customize, you write your content yourself, in your language: the text in `site.config.ts` and the Markdown files in your folder. You can delete the folders for the other languages.

For a language that isn't included, copy the `en/` folders in `src/content/pages/` and `src/content/projects/` using your language code (`fr/`, `pt/`…). If the folder is missing, the build stops and tells you.

If you set a language that isn't in `src/i18n/`, the build stops with instructions instead of publishing a half-translated site. Adding one means copying a file: it's explained in [docs/languages.md](docs/languages.md), along with how to translate the URLs too.

---

## Form

Copy this block, fill it in and hand it to the agent (or keep it next to you while you edit).

```yaml
# ─── Required ───────────────────────────────────────────────────
domain: https://yourdomain.com    # where you'll publish it; no trailing slash or subfolder (see "Your domain")
base_path: /                      # '/' if it hangs from the root; '/my-portfolio' if it lives in a subfolder
name: Your Name
portfolio_name: Your Name         # the home page title and the suffix for the rest; can differ from "name"
email: hello@yourdomain.com

# ─── Optional ───────────────────────────────────────────────────
short_name:                       # for the mobile home screen shortcut; Android truncates around 12 characters

# ─── Identity ───────────────────────────────────────────────────
role: Photographer                # your profession (developer, illustrator, architect…); shows up in the structured data
tagline: Portfolio Template       # short descriptor; handy for your own copy, doesn't feed any tag
description: >                    # footer and SEO fallback (max. 160 characters)
  Product and portrait photographer for small brands.
home_description: >               # home page meta description (max. 160 characters)
  Photographer in Madrid: product, portrait and campaigns for small brands and studios.

# ─── Contact (optional) ─────────────────────────────────────────
phone:                            # leave it empty if you don't want to publish it
location: Madrid, Spain

# ─── Language ───────────────────────────────────────────────────
# The template includes 'en' and 'es'. Any other language has to be
# added to src/i18n/ (see docs/languages.md), or the build stops with
# instructions.
language: en
locale:                           # optional: if left empty it's derived from the language (en → en_US)

# ─── Socials ────────────────────────────────────────────────────
# Format: platform | url | handle (the handle only for X/Twitter)
# Valid icons below. Delete the ones you don't use.
socials:
  - linkedin | https://www.linkedin.com/in/your-profile
  - github   | https://github.com/your-user
  - instagram | https://www.instagram.com/your-user

# ─── Hero (the top of the home page) ────────────────────────────
hero_title: Photography that shows what your brand does   # max. 60
hero_intro: >
  Two sentences about what you do and who for.
hero_image: src/assets/my-cover.jpg   # optional: if blank, a placeholder is drawn
hero_image_alt: What the image shows
hero_cta_1: About | /about | ph:arrow-right | primary
hero_cta_2: Services | /services | ph:briefcase | secondary

# ─── Images ─────────────────────────────────────────────────────
avatar: src/assets/avatar.jpg     # your photo: square, 512 px or larger.
                                  # A file in src/assets/ or a URL (https://…).
                                  # The favicon and mobile icons are generated from it too.
icon:                             # optional: a different image for the favicon, if you don't want your photo
og_image: /og/default.png         # share image, 1200×630
light_color: '#fafafa'            # browser bar color
dark_color: '#0a0a0a'

# ─── Header navigation ──────────────────────────────────────────
# Format: label | path | icon | primary|secondary
navigation:
  - About    | /about    | ph:user      | primary
  - Services | /services | ph:briefcase | secondary

# ─── Footer text (optional) ─────────────────────────────────────
# Goes below the legal links. Plain text, no HTML or Markdown.
# It doesn't replace the template credit, which lives in the floating island.
footer_note: 

# ─── Project categories ─────────────────────────────────────────
# The identifier is what you write in each project's `category`.
# No spaces or accents. Have as many as you like.
categories:
  category-1: Product | SEO description for the category.
  category-2: Portrait | SEO description for the category.
  category-3: Campaigns | SEO description for the category.

# ─── Legal details (for the legal notice and privacy policy) ────
owner: Your Full Name
tax_id:                           # optional
hosting_provider:                 # optional, e.g. Netlify

# ─── Analytics (optional) ───────────────────────────────────────
analytics_provider:               # plausible | umami | empty
analytics_script:
analytics_domain:

# ─── Sample content ─────────────────────────────────────────────
delete_example_projects: no       # yes | no — there are 6 sample projects per language
```

### Available icons for socials

They come from [Phosphor](https://phosphoricons.com). **An icon that doesn't exist breaks the build**, and logos have a `-logo` suffix:

`ph:linkedin-logo` · `ph:github-logo` · `ph:x-logo` · `ph:dribbble-logo` · `ph:behance-logo` · `ph:instagram-logo` · `ph:medium-logo` · `ph:mastodon-logo` · `ph:figma-logo` · `ph:read-cv-logo` · `ph:youtube-logo` · `ph:threads-logo` · `ph:tiktok-logo`

Email and phone are added automatically from `email` and `phone`: no need to list them here.

---

## What to edit

| File | What it contains |
|---|---|
| `site.config.ts` | Everything in the form above. |
| `src/content/pages/<language>/about.md` | "Page 1": a free-form Markdown page (bio, experience…). |
| `src/content/pages/<language>/services.md` | "Page 2": another free-form Markdown page (services, process…). |
| `src/content/pages/<language>/legal-notice.md` | Generic legal template, with visible placeholders. |
| `src/content/pages/<language>/privacy.md` | Generic legal template, with visible placeholders. |
| `src/content/pages/<language>/cookies.md` | Generic legal template, with visible placeholders. |
| `src/content/pages/<language>/terms.md` | Generic legal template, with visible placeholders. |
| `src/content/projects/<language>/*.md` | 6 sample projects. Add as many as you want. |

`<language>` is `en` or `es`, depending on `lang`. Each sample file explains in its own text how to write it.

**The four legal pages are a starting point, not legal advice.** They're written neutrally, with visible placeholders like `[your company]` and a notice at the top of each one. You need to fill in those gaps and check what your country's regulations require before publishing.

**Your email appears inside the text of the legal pages and "Page 2".** It isn't replaced automatically: you have to edit it (or let `/personalizar` do it).

---

## After customizing

1. **Add your avatar.** Copy your photo into `src/assets/` (square, 512 px or larger) and point `avatar` to it. The browser favicon and the iOS and Android icons are generated from that image too: no need to prepare any sizes by hand.
2. **Replace `public/og/default.png`** (1200×630), which is what shows up when the site is shared, and **change the hero image**. If any image is a URL, add its domain to `remoteImageHosts` or **the build will fail**.
3. **Replace the sample projects** with your own, following [docs/projects.md](docs/projects.md). They're placeholders: delete them once you have yours.
4. **Check that everything works:**

   ```bash
   npm run build
   ```

5. **Publish**: upload the contents of `dist/` to your hosting and point the domain you set in `url` there. If you end up publishing somewhere else, change that value and rebuild.

---

## Good to know

**After changing `site.config.ts`, restart `npm run dev`** if you touched the domain, `remoteImageHosts` or the sitemap exclusions: those values are read at startup and aren't hot-reloaded.

**Where each image goes.** Yours go in `src/assets/`: Astro optimizes them and can generate the icons from there. The ones in `public/` are served as-is, unoptimized, and can't be used as the avatar. And any domain you load images from by URL must be in `remoteImageHosts`, or the build fails.

**Everything about the domain is in the ["Your domain"](#your-domain) section**: which formats work, what to do if you don't have one yet and how to use `PUBLIC_SITE_URL` in previews.

