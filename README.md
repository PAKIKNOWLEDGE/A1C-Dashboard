# A1C-Dashboard

Dark-only Hugo theme for 帕琪的小屋 — an industrial editorial layout inspired by the Endfield UI design language (`endfield-ui/docs/design`, kept locally as a git-ignored reference).

Smoked-black surfaces, ink typography, one signal yellow, technical micro-labels, precise hairlines. No light theme, no Sass, no CDN or runtime third-party requests.

## Preview

Screenshots in [`previews/`](previews/) are built from the real blog content (`hugofullbackuo/content` + `static` + `data/friends.yml`):

| Home | Article |
| --- | --- |
| ![Home desktop](previews/home-desktop.png) | ![Post desktop](previews/post-desktop.png) |
| ![Home mobile](previews/home-mobile.png) | ![Post mobile](previews/post-mobile.png) |

Home post cards — stacked top-cover cards with an emphasized author byline:

![Home cards](previews/home-cards.png)

| Friends | Search |
| --- | --- |
| ![Friends](previews/friends-desktop.png) | ![Search](previews/search-desktop.png) |

More: [tags index](previews/tags-desktop.png), [archive](previews/archive-desktop.png), [404](previews/404-desktop.png).

## Features

- **Home** — editorial hero (bracket title, circular avatar, **typewriter motto** with hard blinking block cursor, **social icon row** for GitHub / 微博 / Steam / 哔哩哔哩 / Email / RSS, actions, status stats, hatch-fill ghost word), then 10 stacked **top-cover post cards** (full-width 16:7 cover with viewfinder corners; `// NO.xx` + date; title; an **emphasized author byline** with avatar, `AUTHOR` label and the name in its original casing at readable size; two-line summary; 阅读全文 + tags) and a tag cloud. Author aliases are meaningful per-post content here, so they sit on their own byline row instead of a tiny meta chip.
- **Posts / tags / archive** — `/posts/`, term, and archive pages keep the compact row layout with right-side thumbnails; paginated rows, tag index grid, year-grouped archive.
- **Article** — lead + cover, meta row with date + tags, title followed by the emphasized author byline (avatar + original-case name), sticky table of contents with scroll spy (collapsible `<details>` on narrow screens), prose typography (square list markers, left-bar headings, blockquotes, code blocks with copy button, horizontally scrollable tables, footnotes, lazy images), previous/next navigation.
- **Friends** — reads `data/friends.yml`; circular avatars, two-line description clamp, hover signal bar; gracefully falls back to the first character when no avatar.
- **Search** — fully local (`/index.json` built by Hugo, vanilla JS, no Algolia). Multi-term AND matching over title/tags/description/body with `<mark>` highlighting; `/` focuses, `Esc` clears.
- **RSS** — home/section/term feeds, 10 latest posts, summary by default (`params.feed.fullText = false`), XML-escaped and validated.
- **Brand & icons** — the site mark next to the title (rail and mobile top bar) and the browser favicon both use your own site's `/favicon.ico`; no custom favicon SVG, no theme-name badge or `// A1C-DASHBOARD` footnote. Social icons are CSS masks stored in `static/icons/` (Simple Icons / Lucide).
- **No repeated entries** — on the home page GitHub and RSS each appear exactly once, in the social icon row: the rail footer (RSS/GitHub/stats/©), hero RSS button, footer RSS link and duplicated rail stats were removed. Stats live only in the hero, copyright only in the footer. `/posts/` keeps the rail/top-bar menu entry plus the hero CTA and the archive button at the end of the card list (different scroll positions); the duplicated "全部文章" link next to the section title is gone. On inner pages the mobile top bar keeps a single RSS shortcut; it is hidden on home where the social row already carries RSS.
- **404** — ghost `//404` hatch word and signal action.
- **Mobile** — the left rail becomes a sticky top bar with a horizontally scrollable menu; home cards stay single-column with a 16:9 cover and tighter body padding.
- **Accessibility** — skip link, focus-visible ring, semantic landmarks, `aria-current` on active nav, decorative layers hidden from AT / print / forced-colors, reduced-motion support.

## Design tokens

Derived from `endfield-ui` dark theme:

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

Fonts are self-hosted in `static/fonts/`: Archivo (display, width 62–125%), Outfit (latin), Space Grotesk (technical labels / numbers). Chinese falls back to system black-body fonts; code uses the system monospace stack. No webfont service is called.

## Usage

Requires Hugo 0.146+ (validated on 0.173.1; no extended build or Dart Sass needed).

```toml
baseURL = "https://example.com/"
title = "站点标题"
theme = "a1c-display"
locale = "zh-CN"

[taxonomies]
  tag = "tags"

[outputs]
  home = ["HTML", "RSS", "JSON"]
  section = ["HTML", "RSS"]
  term = ["HTML", "RSS"]
  page = ["HTML"]

[params]
  author = "帕琪77"
  description = "站点描述"
  motto = "一句话标语"
  bio = "个人简介"
  avatar = "/img/avatar.png"
  handle = "PAKIKNOWLEDGE"
  since = 2020
  license = "CC BY-NC 4.0"
  [params.feed]
    limit = 10
    fullText = false
  [params.social]
    github = "https://github.com/PAKIKNOWLEDGE"
    weibo = "https://weibo.com/u/5513975973"
    steam = "https://steamcommunity.com/profiles/76561198301796141"
    bilibili = "https://space.bilibili.com/33234849"
    email = "2772962906@qq.com"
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
# … 标签 / 归档 / 友链 / 搜索
```

`[params.social]` accepts full URLs; `email` may be a bare address (rendered as `mailto:`) and `rss` may be `true` (site `/index.xml`) or a URL. Omit a key to hide that icon.

Motion: the motto types one character per 95ms after a 260ms beat (hard cadence, no bounce), cursor stays solid while typing and blinks at 1.1s once done. Under `prefers-reduced-motion: reduce` the full text renders immediately and the cursor is hidden.

Content conventions:

- Posts live in `content/posts/`; front matter uses `title`, `date`, `description`, `subtitle` (optional), `tags`, `author`, `featuredImage`. `author` is treated as real per-post content: shown in its original casing on its own byline row under the title on every home card and article (avatar + `AUTHOR` label + name); not uppercased and not shrunk into the meta micro line.
- `content/archive/index.md` with `layout = "archive"`.
- `content/friends.md` with `layout = "friends"`; friend entries in `data/friends.yml` (`nickname`, `url`, `avatar`, `description`).
- `content/search/_index.md` with `layout = "search"`.
- `index.json` search index is produced automatically by `layouts/home.json`.

### Deploying safely

Hugo 0.170+ writes `hugo server` output to disk by default and rewrites baseURL to `localhost:1313`. Preview with:

```bash
hugo server --renderToMemory
```

Publish with `hugo` (or your `deploy.sh`) so feeds and canonical URLs use the real baseURL. Before pushing, check the built feed contains no `localhost:1313` and no `livereload`.

## Optional private mascot slot

The theme ships one optional slot at the bottom of the desktop rail (hidden on mobile). It renders nothing unless the **site** config enables it and the assets exist in the site's `assets/` directory; this public theme repo contains no mascot art, names or palettes.

```toml
[params.mascot]
  enable = true
  name = "My mascot"
  label = "MASCOT"
  [params.mascot.states]
    daily = "mascot/foo-daily.png"
    happy = "mascot/foo-happy.png"
    shy = "mascot/foo-shy.png"
    sleepy = "mascot/foo-sleepy.png"
```

- Assets are resolved with `resources.Get`, so put the display frames in the site repo under `assets/mascot/`. If the `daily` asset is missing, the slot is skipped entirely.
- Behaviour: hover/focus → `happy`; click → `shy`; 23:00–06:00 local time or 45s idle → `sleepy`; otherwise `daily`. While `daily`, after 7s and then every 14–22s it takes a 5.2s pixel-step pacing walk across the rail bottom (`steps(16, end)`, ±20px). When the home typewriter motto finishes, a `a1c:typed` event triggers a brief `happy` cheer. Under `prefers-reduced-motion: reduce` the initial `daily` frame stays static (no walk, no reactions).
- Keep private specs, letter grids and full-resolution originals outside `assets/` (for example in a private `private/` folder that Hugo never publishes). Note that any frame rendered on a public site is necessarily emitted to the built `public/` output / Pages repo.

## Not yet wired

- Math (`$$…$$`) and Mermaid blocks render as plain text / code for now; the preview config enables Goldmark passthrough so a conditional KaTeX/Mermaid loader can be added later without touching content.
- The English site is intentionally omitted (the blog has no English posts).
- Taxonomy RSS only covers `term` feeds; `/tags/index.xml` is intentionally not generated.

## Layout

```
layouts/
  baseof.html  home.html  section.html  page.html
  term.html  taxonomy.html  archive.html  friends.html  search.html
  404.html  rss.xml  home.json  robots.txt
  _partials/   head, rail, topbar, footer, section-title, post-row,
               post-card, social, tags, pagination, single-post, single-page
  _markup/     render-heading, render-image, render-link
assets/
  css/main.css  js/main.js
static/
  fonts/archivo-wdth.woff2  fonts/outfit-wght.woff2  fonts/space-grotesk-wght.woff2
  icons/  github, sinaweibo, steam, bilibili, mail, rss (CSS masks, Simple Icons / Lucide)
previews/       screenshots built from real content
```
