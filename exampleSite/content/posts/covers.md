+++
title = "Covers and share cards"
date = 2026-12-21T23:20:00-06:00
tags = ["images", "reference"]
series = ["What the theme does"]
cover = "images/east-end.jpg"
coverAlt = "A panoramic film frame of a building with EASTEND signage"
+++

Set `cover` in front matter to put an image above the post and above its entry in lists. It takes a file in the page bundle or under `assets/`. A bundle image with `cover` or `feature` in its name works without the front matter.

<!--more-->

The cover is dithered like every other image. So is the card that shows up when someone shares the post: the theme crops the cover to 1200×630, dithers it at half size and scales it back up with hard pixel edges, then hands it to Hugo's built-in Open Graph and Twitter card templates.

Pages without a cover fall back to their `images` front matter, then to the site's `params.images`. This demo sets a gradient as the site image, so even the home page shares in two colors.

Set `listCovers = false` under `[params.onebit]` to keep covers off the post lists, or `ditherShareImages = false` to share the originals.
