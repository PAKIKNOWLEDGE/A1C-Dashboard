# A1C-Dashboard

[![License: MITNC-1.1](https://img.shields.io/badge/License-MITNC--1.1-red.svg)](https://github.com/the-shop/mitnc/blob/v1.1/LICENSE)

A dark-only, editorial-style Hugo theme for personal blogs. It pairs a smoked-black palette and a single yellow signal accent with technical micro-labels, fine rules, and a document-inspired layout.

Posts support cover images, per-post author bylines, tags, local full-text search, RSS feeds, an archive, and a friends page.

## Preview

Screenshots in [`previews/`](previews/) show the theme with sample content:

| Home | Article |
| --- | --- |
| ![Home desktop](previews/home-desktop.png) | ![Post desktop](previews/post-desktop.png) |
| ![Home mobile](previews/home-mobile.png) | ![Post mobile](previews/post-mobile.png) |

Home post cards:

![Home cards](previews/home-cards.png)

| Friends | Search |
| --- | --- |
| ![Friends](previews/friends-desktop.png) | ![Search](previews/search-desktop.png) |

More: [tags index](previews/tags-desktop.png), [archive](previews/archive-desktop.png), [404](previews/404-desktop.png).

## Features

- **Home** — hero with circular avatar, bracket-framed site title, typewriter motto, social icon row, action buttons, site stats, and a hatch-fill background word; followed by stacked top-cover post cards with emphasized author bylines and a tag cloud.
- **Posts, tags, and archive** — compact row layout with right-side thumbnails, pagination, a tag index grid, and a year-grouped archive.
- **Article** — cover image, meta row with date, tags, word count, and reading time; title and author byline; sticky table of contents with scroll spy (collapsible on narrow screens); prose typography; code blocks with copy buttons and automatic collapse beyond 50 lines; scrollable tables; footnotes; lazy images; and previous/next links.
- **Friends** — driven by `data/friends.yml`; circular avatars, two-line description clamp, hover accent bar, and a fallback initial when an avatar is missing.
- **Search** — local search backed by Hugo's `/index.json`; multi-term AND matching over title, tags, description, and body with `<mark>` highlighting. `/` focuses the input and `Esc` clears it.
- **RSS** — home, section, and term feeds with configurable item count and summary/full-text mode.
- **Mermaid** — fenced `mermaid` code blocks render as diagrams using a bundled Mermaid 11 runtime, loaded only on pages that contain diagrams.
- **Dark-only** — one deliberate palette for comfortable reading at night.
- **Responsive** — the desktop rail becomes a sticky top bar with a horizontally scrollable menu on mobile.
- **Accessibility** — skip link, focus-visible styles, semantic landmarks, `aria-current` on active navigation, reduced-motion support, and decorative layers hidden from assistive technology.

The theme uses plain CSS and JavaScript with self-hosted fonts. It requires no Sass or Node build pipeline.

## Requirements

- Hugo **0.146.0 or newer** (standard edition; validated on 0.173.1)
- No extended Hugo build or Dart Sass

## Installation

Add the theme as a Git submodule:

```bash
git submodule add https://github.com/PAKIKNOWLEDGE/A1C-Dashboard themes/a1c-display
```

Then enable it in your site configuration:

```toml
theme = "a1c-display"
```

You can also copy the repository into `themes/` under another directory name; the `theme` value must match that directory name.

## Configuration

Example `hugo.toml`:

```toml
baseURL = "https://example.com/"
title = "My Blog"
theme = "a1c-display"
locale = "zh-CN"
enableEmoji = true

[taxonomies]
  tag = "tags"

[outputs]
  home = ["HTML", "RSS", "JSON"]
  section = ["HTML", "RSS"]
  term = ["HTML", "RSS"]
  page = ["HTML"]

[params]
  author = "Your Name"
  description = "Site description"
  motto = "A short motto"
  bio = "A short introduction"
  avatar = "/img/avatar.png"
  handle = "your-handle"
  since = 2020
  license = "CC BY-NC 4.0"
  licenseUrl = "https://creativecommons.org/licenses/by-nc/4.0/"

  [params.feed]
    limit = 10
    fullText = false

  [params.search]
    enable = true

  [params.social]
    github = "https://github.com/your-name"
    weibo = "https://weibo.com/u/0000000000"
    steam = "https://steamcommunity.com/profiles/00000000000000000"
    bilibili = "https://space.bilibili.com/00000000"
    email = "you@example.com"
    rss = true

[[menu.main]]
  name = "首页"
  identifier = "HOME"
  url = "/"
  weight = 10

[[menu.main]]
  name = "文章"
  identifier = "POSTS"
  url = "/posts/"
  weight = 20

[[menu.main]]
  name = "标签"
  identifier = "TAGS"
  url = "/tags/"
  weight = 30

[[menu.main]]
  name = "归档"
  identifier = "ARCHIVE"
  url = "/archive/"
  weight = 40

[[menu.main]]
  name = "友链"
  identifier = "FRIENDS"
  url = "/friends/"
  weight = 50

[[menu.main]]
  name = "搜索"
  identifier = "SEARCH"
  url = "/search/"
  weight = 60
```

- `license` is shown in the footer; set `licenseUrl` to render it as a link.
- `enableEmoji = true` enables Hugo emoji shortcodes in Markdown.
- `menu.main[].identifier` is used as the right-aligned micro label in the desktop rail.
- `[params.social]` accepts full URLs. `email` may be a bare address (rendered as `mailto:`) and `rss` may be `true` (site `/index.xml`) or a custom URL. Omit a key to hide that icon.
- Place a `favicon.ico` in your site's `static/` directory; the theme uses it for both the browser icon and the brand mark in the rail and mobile top bar.
- The theme's own `hugo.toml` provides defaults for taxonomies, outputs, syntax highlighting, feed settings, and search; your site config overrides them.

## Content

Posts live in `content/posts/`. Supported front matter:

```toml
title = "Post title"
date = 2026-01-01
description = "Short summary"
subtitle = "Optional subtitle"
tags = ["tag-one", "tag-two"]
author = "Author alias"
featuredImage = "/img/cover.jpg"
```

`author` is displayed in its original casing on a dedicated byline row under the post title on home cards and article pages.

Additional pages:

- `content/archive/index.md` with `layout = "archive"`
- `content/friends.md` with `layout = "friends"`; entries in `data/friends.yml` (`nickname`, `url`, `avatar`, `description`)
- `content/search/_index.md` with `layout = "search"`

## Search

The home output produces `/index.json` from your site content. The search page loads it once and filters in the browser over title, tags, description, and body text. Multiple terms are combined with AND; matches are highlighted with `<mark>`.

`[params.search] enable = true` (the default) is required.

## RSS

Feeds are generated for the home page, sections, and tag terms using `params.feed`:

```toml
[params.feed]
  limit = 10
  fullText = false
```

With `fullText = false`, feeds include post summaries; set it to `true` to include full article content. For the feeds to be generated, keep `RSS` in the relevant `outputs` lists shown above.

## Optional mascot slot

The desktop rail has an optional mascot slot at the bottom. It appears only when enabled in the site config and the referenced images exist in the site's `assets/` directory.

```toml
[params.mascot]
  enable = true
  name = "My mascot"
  label = "MASCOT"

  [params.mascot.states]
    daily = "mascot/daily.png"
    happy = "mascot/happy.png"
    shy = "mascot/shy.png"
    sleepy = "mascot/sleepy.png"
```

- Images are resolved with `resources.Get`, so store the display frames under `assets/mascot/` (or another path under `assets/`). If the `daily` image is missing, the slot is not rendered.
- Behaviour: hover or focus shows `happy`; click shows `shy`; local time 23:00–06:00 or 45 seconds of inactivity shows `sleepy`; otherwise `daily`. While idle in `daily`, the mascot occasionally takes a short pixel-step walk across the rail bottom. Finishing the home typewriter motto triggers a brief `happy` cheer. With `prefers-reduced-motion: reduce`, the initial `daily` frame stays static.
- Keep source artwork, specs, and full-resolution originals outside `assets/` if you don't want them copied into the published site. Any image rendered by Hugo on a public site is emitted to the built `public/` output.

## Design tokens

The palette is defined as CSS custom properties in `assets/css/main.css`:

| Token | Value | Use |
| --- | --- | --- |
| `--surface` | `#141414` | page background |
| `--surface-raised` | `#1f1f1f` | hover rows, panels |
| `--surface-sunken` | `#000000` | inputs, code blocks, image wells |
| `--surface-muted` | `#282828` | active rail item, chips |
| `--ink` / `--ink-secondary` / `--ink-tertiary` | `#fafafa` / `#b3b3b3` / `#8a8a8a` | text hierarchy |
| `--line` / `--line-strong` | `#383838` / `#626262` | hairlines, strong separators |
| `--action` | `#fffa00` | signal: primary action, active nav, progress |
| `--on-action` | `#191919` | text on signal fill |

Fonts are self-hosted in `static/fonts/`: Archivo (display, width 62–125%), Outfit (Latin text), and Space Grotesk (technical labels and numbers). Chinese text falls back to system sans-serif fonts; code uses the system monospace stack.

## Theme layout

```
layouts/
  baseof.html  home.html  section.html  page.html
  term.html  taxonomy.html  archive.html  friends.html  search.html
  404.html  rss.xml  home.json  robots.txt
  _partials/   head, rail, topbar, footer, section-title, post-row,
               post-card, social, tags, pagination, single-post, single-page
  _markup/     render-heading, render-image, render-link, render-codeblock-mermaid
assets/
  css/main.css  js/main.js
  vendor/      mermaid.min.js  mermaid.LICENSE
static/
  fonts/archivo-wdth.woff2  fonts/outfit-wght.woff2  fonts/space-grotesk-wght.woff2
  icons/  github, sinaweibo, steam, bilibili, mail, rss (CSS masks)
previews/
  screenshots
```

## Notes

- Goldmark's `unsafe` rendering is enabled by the theme so your HTML in Markdown is preserved. Mermaid diagrams use the bundled runtime; math blocks render as plain text until a math renderer is added.
- For local preview, use `hugo server --renderToMemory`. Hugo 0.170+ writes `hugo server` output to disk by default and rewrites the base URL to `localhost:1313`; keeping previews in memory avoids overwriting your production `public/` directory.
- Build the published site with `hugo` (or your deploy script) so RSS feeds and canonical URLs use your real `baseURL`.

## License

Licensed under the [MIT + No Capture License (MITNC-1.1)](LICENSE), a source-available license. Commercial use, modification, and redistribution are free for parties that are not excluded under the license; see the [MITNC-1.1 specification](https://github.com/the-shop/mitnc) for the full terms.

Bundled Mermaid is licensed under [MIT](assets/vendor/mermaid.LICENSE).
