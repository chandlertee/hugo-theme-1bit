+++
title = "Diagrams, math and video"
date = 2026-11-21T20:00:00-06:00
tags = ["reference"]
series = ["What the theme does"]
+++

Three things most themes hand to a script or a third party. Here each one comes out in the two theme colors.

<!--more-->

## Diagrams

A fenced code block marked `mermaid` becomes a diagram. Mermaid loads from a CDN, only on pages that have one, and the theme's stylesheet redraws every box and line in the two colors, so it follows the light/dark toggle:

```mermaid
flowchart TD
  A[Markdown image] --> B[Resize]
  B --> C[Grayscale]
  C --> D{Dither?}
  D -- yes --> E[Two colors]
  D -- no --> F[Original]
```

## Math

Math between `$` signs, like $e^{i\pi} + 1 = 0$, or between `$$` on its own lines, is rendered to MathML when the site builds. There's no script to load, and it takes the text color:

$$
\sum_{y} \sum_{x} \text{error}(x, y) \cdot \frac{7}{16}
$$

## Video

Hugo's `youtube` shortcode is replaced with one that loads nothing from YouTube until you click. The thumbnail is fetched once at build time and dithered like every other image. This one was nearly 1-bit to begin with:

{{< youtube id="FtutLA63Cp8" title="Bad Apple!!" >}}

Without JavaScript, it's a link to the video.
