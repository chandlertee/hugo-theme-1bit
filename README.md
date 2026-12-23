# 1-bit

A two-color Hugo theme. `#222323` and `#f0f6f0` (the [1bit Monitor Glow](https://lospec.com/palette-list/1bit-monitor-glow) palette by Polyducks), the [Unscii](https://viznut.fi/unscii/) pixel font, and nothing else: no grays, no opacity, no fades.

**[Demo](https://chandlertee.github.io/hugo-theme-1bit/)**

![The demo site: a post title in a pixel font over a panoramic film scan, dithered to two colors](https://raw.githubusercontent.com/chandlertee/hugo-theme-1bit/main/images/screenshot.png)

I built it as one piece of a small design system that uses the same colors and rules across the tools I theme. The [SugarCube theme](https://github.com/chandlertee/sugarcube-theme-1bit) for Twine came first.

## Features

- **Light and dark.** Follows the reader's system setting. A toggle in the header switches between Auto, Dark and Light and remembers the choice, with no flash on load.
- **Every image dithered at build time.** Markdown images and the `figure` shortcode go through Hugo's `images.Dither`, so photos come out in the two theme colors, drawn on the same pixel grid as the font. Can be turned off per page or site-wide.
- **Covers and share cards, dithered too.** A post's cover shows above it and in lists, and the image people see when they share it is cropped to 1200×630 and dithered. Posts without a cover get a card with their title in the pixel font.
- **Code highlighting without color.** Keywords are underlined, function names get a dotted underline, comments are drawn in dither, and highlighted lines are inverted. A copy button copies the code without its line numbers. File trees and box drawings in plain text blocks join up. Works whatever your `markup.highlight` settings are.
- **GitHub-style alerts.** `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]` and `> [!CAUTION]` render as boxes in the same line styles, and fold with `-` or `+`.
- **Heading links and a table of contents.** Every heading gets a `#` link to itself. Set `toc = true` on a page for a contents box.
- **Diagrams, math and video in two colors.** Mermaid diagrams follow the light/dark toggle, math renders to MathML at build time, and YouTube embeds load nothing until clicked.
- **Search, an archive, and every taxonomy.** Pagefind search in the theme's colors, a by-year archive page with a posts-per-month chart, a bar chart of tags, and categories or series shown alongside tags.
- **Related posts, pagination, previous/next links, updated dates, RSS, 404.**
- **SEO basics.** Meta description, canonical URL, per-page `noindex`, browser UI color for each mode, and Hugo's built-in Open Graph, Twitter card and schema templates. Google Analytics when you set an ID.
- **Works in Windows high contrast mode.** The theme switches to the reader's own two colors and keeps the rest of the design.
- **More than one language.** A language switcher in the header, and `hreflang` links for search engines.
- **Prints clean.** Dark text on paper whatever the reader's theme, without the menu and buttons, and with link addresses written out.
- **Shortcodes.** A dithered `figure`, a `notice` box, a click-to-play `youtube`, and styles for Hugo's built-in `details`.
- **Room to extend.** Empty `extend-head` and `extend-footer` partials for your own scripts, a `custom.css` hook, and every interface string in `i18n/` for translation.

### The rules

State is shown with line style and pattern instead of color:

| Means | Drawn as |
| --- | --- |
| on, current, hovered | inverted |
| deactivated | dashed border |
| focused | thicker solid line |
| destructive | double border |
| partial, de-emphasized | dither |

Unscii is a 16px-per-em pixel font, so text sizes are kept to multiples of 16px and every line is one font pixel wide. It has one weight and no italic, so **strong** text is inverted and *emphasis* gets a dotted underline.

## Install

Requires Hugo 0.146.0 or later. The standard edition is enough.

As a Git submodule:

```sh
git submodule add https://github.com/chandlertee/hugo-theme-1bit.git themes/hugo-theme-1bit
```

Then in `hugo.toml`:

```toml
theme = "hugo-theme-1bit"
```

Or as a Hugo module (needs Go installed). Run `hugo mod init github.com/you/site` once, then add to `hugo.toml`:

```toml
[module]
  [[module.imports]]
    path = "github.com/chandlertee/hugo-theme-1bit"
```

## Configure

```toml
[params]
  description = "Used for the home page's meta description."
  mainSections = ["posts"]     # what the home page lists
  favicon = "favicon.png"      # path under static/

[params.onebit]
  dither = true                # dither images at build time
  ditherMethod = "FloydSteinberg"
  imageWidth = 640             # widest an image is shown, in CSS pixels
  pixel = 1                    # CSS pixels per image pixel (2 for chunkier images)
  headingAnchors = true        # a # link after each heading
  toc = false                  # contents box on every page (or toc = true per page)
  related = true               # up to three related posts under each post
  prevNext = true              # older/newer links under each post
  dateFormat = "2006-01-02"    # any Go time layout
  listCovers = true            # covers above post entries in lists
  ditherShareImages = true     # dither the Open Graph / Twitter image
  titleCards = true            # share cards drawn from titles, for pages with no image
  titleCardSiteName = true     # your site's title at the bottom of those cards
  viewSource = true            # a "View source" link on each page, once sourceURL is set
  sourceURL = ""               # your content folder, e.g. "https://github.com/you/site/blob/main/content"

[[menus.social]]               # text links above the footer line, with rel="me"
  name = "GitHub"
  url = "https://github.com/you"
  weight = 10

[pagination]
  pagerSize = 10

[[menus.main]]
  name = "Posts"
  pageRef = "/posts"
  weight = 10
```

`ditherMethod` takes any method [`images.Dither`](https://gohugo.io/functions/images/dither/) supports. Floyd–Steinberg keeps the most tone. Atkinson, the early-Mac look, clips the ends of a gradient to solid.

### Front matter

| Key | Does |
| --- | --- |
| `cover`, `coverAlt` | An image above the post and its list entry: a file in the page bundle or under `assets/`. A bundle image named `*cover*` or `*feature*` works without it. |
| `images` | Share images, if there's no cover. |
| `toc` | `true` for a contents box. |
| `related` | `false` to hide related posts. |
| `prevNext` | `false` to hide the older/newer links. |
| `viewSource` | `false` to hide the "View source" link. |
| `dither` | `false` to keep this page's images in color. |
| `lastmod` | Shown as "updated" when it's a later day than `date`. Or set `enableGitInfo = true` in the site config. |
| `noindex` | `true` to ask search engines to skip the page. Add `sitemap = { disable = true }` to keep it out of the sitemap too. |

### Images on phones

Shrinking a dithered image drops pixels and leaves a grid over it. So the theme makes smaller versions, one for each common phone width, and each shows at its own size. On an in-between width an image can stop a few pixels short of the column.

### Share images

Open Graph and Twitter cards use Hugo's built-in templates. The theme picks the image: the page's cover, then its `images`, then a card with its title, then `images` under `[params]` for the whole site. The home page tries the site's image before a card. Images Hugo can process are cropped to 1200×630 and dithered, drawn with 2px pixels so the dither survives being shown small. Set `ditherShareImages = false` to share the originals, `titleCards = false` to skip the title cards, or `titleCardSiteName = false` to leave your site's name off them.

The cards cover Latin, Greek and Cyrillic. A title in another script uses the site's image instead.

### Series and tags

Add a taxonomy to your site config and its terms show up under each post. One called `series` gets a bit more: its page lists the posts oldest first, and each post says which part it is.

```toml
capitalizeListTitles = false   # keep names as you typed them

[taxonomies]
  tag = "tags"
  series = "series"
```

Hugo title-cases tag and series names unless `capitalizeListTitles` is off. With it off, give those pages their own titles in `content/tags/_index.md` and `content/series/_index.md`.

### Pages: archive and search

Make a page with `layout = "archive"` for every post grouped by year, and one with `layout = "search"` for search:

```toml
# content/archive.md          # content/search.md
+++                           +++
title = "Archive"             title = "Search"
layout = "archive"            layout = "search"
+++                           +++
```

Search uses [Pagefind](https://pagefind.app), which indexes the built site, so run it after Hugo. On Netlify, Cloudflare Pages and the like, set the build command to:

```sh
hugo && npx -y pagefind --site public
```

Only posts and pages are indexed, not lists, and their dates, tags and contents boxes are left out.

### Math and diagrams

Math needs Goldmark's passthrough extension, which only the site config can turn on:

```toml
[markup.goldmark.extensions.passthrough]
  enable = true
  [markup.goldmark.extensions.passthrough.delimiters]
    block = [['$$', '$$']]
    inline = [['$', '$']]
```

It renders to MathML at build time, with no script. Letters and digits use the pixel font; symbols it doesn't have fall back to the system's math font.

Diagrams need nothing: a code block marked `mermaid` loads Mermaid from a CDN on that page only, and the stylesheet redraws it in the two colors. Point `mermaidURL` somewhere else to self-host it.

### Analytics and your own scripts

Set `[services.googleAnalytics] id = "G-..."` and the theme adds Hugo's built-in tag in production builds only. For anything else (Plausible, a comments widget, a font), create `layouts/_partials/extend-head.html` or `layouts/_partials/extend-footer.html` in your site. The theme renders them at the end of `<head>` and `<body>`.

### Translations

Every bit of interface text, from "Skip to content" to the theme toggle's labels, is in [`i18n/en.toml`](https://github.com/chandlertee/hugo-theme-1bit/blob/main/i18n/en.toml). Copy it to your site's `i18n/` under your language code to translate or reword it.

On a site with more than one language, a switcher shows up in the header. It goes to the page's translation, or to that language's home page if there isn't one.

### Size

The type is set at 16px in an 80-character column. For big, chunky text, override both in `assets/css/custom.css`, which the theme loads after its own stylesheet if it exists:

```css
:root {
  --1bit-size: 32px;    /* keep it a multiple of 16 */
  --1bit-measure: 48ch; /* 768px at this size */
}
```

Borders and dither patterns scale with it. Images don't, so set `pixel = 2` and `imageWidth = 768` to match.

## Shortcodes

```md
{{< figure src="photo.jpg" alt="..." caption="..." >}}
{{< figure src="photo.jpg" alt="..." dither=false >}}

{{< notice note >}}Solid border.{{< /notice >}}
{{< notice warning >}}Double border, for anything destructive.{{< /notice >}}
{{< notice aside "By the way" >}}Dashed border, for the skippable.{{< /notice >}}

{{< details summary="More" >}}Hugo's built-in details, styled to match.{{< /details >}}

{{< youtube id="FtutLA63Cp8" title="Bad Apple!!" start="5" >}}
```

`youtube` replaces Hugo's built-in one. It shows a dithered thumbnail, fetched once at build time, and loads a `youtube-nocookie.com` player only when the reader clicks. Without JavaScript it's a link to the video.

`notice` also takes the alert types (`tip`, `important`, `caution`). Or skip the shortcode and write an alert in plain Markdown:

```md
> [!WARNING]
> This can't be undone.

> [!TIP]- Folded until you open it
> Add - to start closed, + to start open.
```

`figure` takes `src`, `alt`, `title`, `caption`, `link` and `class`, like Hugo's built-in one, plus `dither`.

## Run the demo locally

```sh
cd exampleSite
hugo server --themesDir ../..
```

Search needs a full build and a Pagefind pass first: `hugo --themesDir ../.. && npx -y pagefind --site public`, then serve `public/`.

## Questions and changes

Found a bug, or want something the theme doesn't do? [Open an issue](https://github.com/chandlertee/hugo-theme-1bit/issues). Pull requests and translations are welcome too; see [CONTRIBUTING.md](https://github.com/chandlertee/hugo-theme-1bit/blob/main/CONTRIBUTING.md).

## Credits

- [1bit Monitor Glow](https://lospec.com/palette-list/1bit-monitor-glow) palette by [Polyducks](https://lospec.com/polyducks), via Lospec.
- [Unscii-16](https://viznut.fi/unscii/) by Viznut, public domain. I moved its baseline and straightened its curly quotes; see [`assets/fonts/LICENSE.md`](https://github.com/chandlertee/hugo-theme-1bit/blob/main/assets/fonts/LICENSE.md).
- The demo photos are my own film scans.

## License

MIT
