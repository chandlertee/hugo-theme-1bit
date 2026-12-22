# 1-bit

A two-color Hugo theme. `#222323` and `#f0f6f0` (the [1bit Monitor Glow](https://lospec.com/palette-list/1bit-monitor-glow) palette by Polyducks), the [monogram](https://datagoblin.itch.io/monogram) pixel font, and nothing else: no grays, no opacity, no fades.

**[Demo](https://chandlertee.github.io/hugo-theme-1bit/)**

![The demo site: a dithered gradient and a dithered film scan under a pixel-font header](images/screenshot.png)

I built it as one piece of a small design system that uses the same colors, font and rules across the tools I theme. The [SugarCube theme](https://github.com/chandlertee/sugarcube-theme-1bit) for Twine came first.

## Features

- **Light and dark.** Follows the reader's system setting. A toggle in the header switches between Auto, Dark and Light and remembers the choice, with no flash on load.
- **Every image dithered at build time.** Markdown images and the `figure` shortcode go through Hugo's `images.Dither`, so photos come out in the two theme colors, drawn on the same pixel grid as the font. Can be turned off per page or site-wide.
- **Code highlighting without color.** Keywords are underlined, function names get a dotted underline, comments are drawn in dither, and highlighted lines are inverted. Works whatever your `markup.highlight` settings are.
- **GitHub-style alerts.** `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]` and `> [!CAUTION]` render as boxes in the same line styles, and fold with `-` or `+`.
- **Heading links and a table of contents.** Every heading gets a `#` link to itself. Set `toc = true` on a page for a contents box.
- **Related posts, pagination, previous/next links, tags, RSS, 404.**
- **SEO basics.** Meta description, canonical URL, and Hugo's built-in Open Graph, Twitter card and schema templates. Google Analytics when you set an ID.
- **Shortcodes.** A dithered `figure`, a `notice` box, and styles for Hugo's built-in `details`.
- **Room to extend.** Empty `extend-head` and `extend-footer` partials for your own scripts, a `custom.css` hook, and every interface string in `i18n/` for translation.

### The rules

State is shown with line style and pattern instead of color:

| Means | Drawn as |
| --- | --- |
| on, current, hovered | inverted |
| disabled | dashed border |
| destructive | double border |
| partial, de-emphasized | dither |

Monogram is a 16px-per-em pixel font, so text sizes are kept to multiples of 16px and every line is one font pixel wide. It has one weight and no italic, so **strong** text is inverted and *emphasis* gets a dotted underline.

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

## Configure

```toml
[params]
  description = "Used for the home page's meta description."
  mainSections = ["posts"]     # what the home page lists
  favicon = "favicon.png"      # path under static/

[params.onebit]
  dither = true                # dither images at build time
  ditherMethod = "FloydSteinberg"
  imageWidth = 768             # widest an image is shown, in CSS pixels
  pixel = 2                    # CSS pixels per image pixel
  headingAnchors = true        # a # link after each heading
  toc = false                  # contents box on every page (or toc = true per page)
  related = true               # up to three related posts under each post
  dateFormat = "2006-01-02"    # any Go time layout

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

To keep one page's images in color, add `dither = false` to its front matter. Pages can also set `toc` and `related` to override the site setting.

### Share images

Open Graph and Twitter cards use Hugo's built-in templates, which look for an image in this order:

1. `images = ["cover.jpg"]` in the page's front matter
2. an image in the page bundle whose name contains `feature`, `cover` or `thumbnail`
3. `images = ["og.png"]` under `[params]` for the whole site

These go out as they are, not dithered.

### Analytics and your own scripts

Set `[services.googleAnalytics] id = "G-..."` and the theme adds Hugo's built-in tag in production builds only. For anything else (Plausible, a comments widget, a font), create `layouts/_partials/extend-head.html` or `layouts/_partials/extend-footer.html` in your site. The theme renders them at the end of `<head>` and `<body>`.

### Translations

Every bit of interface text, from "Skip to content" to the theme toggle's labels, is in [`i18n/en.toml`](i18n/en.toml). Copy it to your site's `i18n/` under your language code to translate or reword it.

### Size

The type is set at 32px. For smaller text, override the size in `assets/css/custom.css`, which the theme loads after its own stylesheet if it exists:

```css
:root { --1bit-size: 16px; } /* keep it a multiple of 16 */
```

Every border, dither and image pixel scales with it. Set `pixel = 1` to match images to 16px text.

## Shortcodes

```md
{{< figure src="photo.jpg" alt="..." caption="..." >}}
{{< figure src="photo.jpg" alt="..." dither=false >}}

{{< notice note >}}Solid border.{{< /notice >}}
{{< notice warning >}}Double border, for anything destructive.{{< /notice >}}
{{< notice aside "By the way" >}}Dashed border, for the skippable.{{< /notice >}}

{{< details summary="More" >}}Hugo's built-in details, styled to match.{{< /details >}}
```

`notice` also takes the alert types (`tip`, `important`, `caution`). Or skip the shortcode and write an alert in plain Markdown:

```md
> [!WARNING]
> This can't be undone.

> [!TIP]- Folded until you open it
> Add - to start closed, + to start open.
```

`figure` takes the same arguments as Hugo's built-in one, plus `dither`.

## Run the demo locally

```sh
cd exampleSite
hugo server --themesDir ../..
```

## Credits

- [1bit Monitor Glow](https://lospec.com/palette-list/1bit-monitor-glow) palette by [Polyducks](https://lospec.com/polyducks), via Lospec.
- [monogram](https://datagoblin.itch.io/monogram) by Vinicius Menezio, CC0. See [`assets/fonts/LICENSE.md`](assets/fonts/LICENSE.md).
- The demo photos are my own film scans.

## License

MIT
