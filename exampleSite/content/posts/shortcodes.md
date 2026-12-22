+++
title = "Shortcodes"
date = 2026-12-21T20:30:00-06:00
tags = ["reference"]
+++

Two shortcodes: a dithered `figure`, and a `notice` box whose border style follows the theme's state vocabulary.

<!--more-->

## figure

Same arguments as Hugo's built-in one, plus `dither`:

{{< figure src="images/east-end.jpg" alt="A panoramic film frame of a building with EASTEND signage" caption="A caption sits in an inverted bar under the image." >}}

{{< figure src="images/pentax-110.jpg" alt="A soft, grainy self-portrait of me, bearded, in a cap" caption="`dither=false` keeps the original." dither=false >}}

## notice

{{< notice note >}}
A plain note has a solid border.
{{< /notice >}}

{{< notice warning >}}
A warning has a double border, the same one the theme uses for anything destructive.
{{< /notice >}}

{{< notice aside "By the way" >}}
An aside has a dashed border, for things you can skip.
{{< /notice >}}

## details

Hugo's built-in `details` shortcode needs no theme code. The summary inverts when it's open:

{{< details summary="Why monogram?" >}}
It's a pixel font drawn on a grid small enough that every stroke can be one pixel wide at 32px, and it's CC0.
{{< /details >}}
