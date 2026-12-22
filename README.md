# 1-bit

A two-color Hugo theme. `#222323` and `#f0f6f0` (the [1bit Monitor Glow](https://lospec.com/palette-list/1bit-monitor-glow) palette by Polyducks), the [monogram](https://datagoblin.itch.io/monogram) pixel font, and nothing else: no grays, no opacity, no fades.

**[Demo](https://chandlertee.github.io/hugo-theme-1bit/)**

![The demo site: a dithered gradient and a dithered film scan under a pixel-font header](images/screenshot.png)

I built it as one piece of a small design system that uses the same colors, font and rules across the tools I theme. The [SugarCube theme](https://github.com/chandlertee/sugarcube-theme-1bit) for Twine came first.

## Features

- **Light and dark.** Follows the reader's system setting. A toggle in the header switches between Auto, Dark and Light and remembers the choice, with no flash on load.
- **Every image dithered at build time.** Markdown images and the `figure` shortcode go through Hugo's `images.Dither`, so photos come out in the two theme colors, drawn on the same pixel grid as the font. Can be turned off per page or site-wide.
- **Code highlighting without color.** Keywords are underlined, function names get a dotted underline, comments are drawn in dither, and highlighted lines are inverted. Works whatever your `markup.highlight` settings are.
- **Pagination, previous/next links, tags, RSS, 404.**
- **SEO basics.** Meta description, canonical URL, and Hugo's built-in Open Graph, Twitter card and schema templates.
- **Shortcodes.** A dithered `figure` and a `notice` box.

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

[pagination]
  pagerSize = 10

[[menus.main]]
  name = "Posts"
  pageRef = "/posts"
  weight = 10
```

`ditherMethod` takes any method [`images.Dither`](https://gohugo.io/functions/images/dither/) supports. Floyd–Steinberg keeps the most tone. Atkinson, the early-Mac look, clips the ends of a gradient to solid.

To keep one page's images in color, add `dither = false` to its front matter.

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
