+++
title = "Covers and share cards"
date = 2026-11-07T20:00:00-06:00
tags = ["images", "reference"]
series = ["What the theme does"]
cover = "images/east-end.jpg"
coverAlt = "A panoramic film frame of a building with EASTEND signage"
+++

Set `cover` in front matter to put an image above the post and above its entry in lists. It takes a file in the page bundle or under `assets/`. A bundle image with `cover` or `feature` in its name works without the front matter.

<!--more-->

The cover is dithered like every other image. So is the card that shows up when someone shares the post: the theme crops the cover to 1200×630, dithers it at half size and scales it back up with hard pixel edges, then hands it to Hugo's built-in Open Graph and Twitter card templates.

Pages without a cover use their `images` front matter. If there's none, the theme draws a card with the title and the site's name. This is the one for [another post]({{< relref "/posts/search" >}}):

{{< figure src="images/title-card.png" alt="A share card: the title in large pixel type on the dark color, over a dithered fade to the light one, with the site's name at the bottom" dither=false >}}

The home page uses the site's `params.images`, which is a gradient in this demo.

Set `listCovers = false` under `[params.onebit]` to keep covers off the post lists, `ditherShareImages = false` to share the originals, `titleCards = false` to skip the title cards, or `titleCardSiteName = false` to leave the site's name off them.
