+++
title = "Every image, dithered"
date = 2026-06-20T20:00:00-05:00
tags = ["images", "reference"]
+++

Images in Markdown pass through a render hook that shrinks them, converts them to grayscale and dithers them to the two theme colors with Hugo's `images.Dither`. The default method is Floyd–Steinberg, which keeps the most tone. Atkinson, the one early Macs used, is a setting away, but it only passes on three quarters of each pixel's error, so both ends of a gradient go solid.

<!--more-->

A gradient is the honest test. A dither that only has two colors to work with has to fake every step between them with pattern:

![A horizontal gradient from dark to light above a radial gradient](images/gradient.png)

Photos come through the same way. These are my own film scans, in full color on disk:

![A panoramic film frame of a building with EASTEND signage and frame numbers along the film edge](images/east-end.jpg "Fuji 200, dithered at build time")

![A soft, grainy self-portrait of me, bearded, in a cap](images/pentax-110.jpg)

Each image pixel is drawn 1 CSS pixel wide, the same as one pixel of the font at 16px, and the browser is told not to smooth it. Set `pixel = 2` for a chunkier look. Change both with `imageWidth` and `pixel` under `[params.onebit]`.

To keep a page's images in color, set `dither = false` in its front matter. To turn it off everywhere, set `dither = false` under `[params.onebit]`.
