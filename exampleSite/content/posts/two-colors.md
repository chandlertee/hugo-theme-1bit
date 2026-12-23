+++
title = "Why two colors"
date = 2026-03-14T20:00:00-05:00
tags = ["design"]
+++

Most themes say things with color: blue for links, red for danger, gray for deactivated. Take color away and you need another way to say the same things.

<!--more-->

This theme uses five:

- **inverted:** on, current, or hovered
- **dashed border:** deactivated. Look at the pager at the bottom of the first page of posts.
- **thicker line:** focused, for getting around by keyboard
- **double border:** destructive or irreversible
- **dither:** partial, or de-emphasized. Comments in code, the horizontal rule, every image.

The font brings three shades of its own, 25, 50 and 75%:

```text
░░░░░░░░ ▒▒▒▒▒▒▒▒ ▓▓▓▓▓▓▓▓ ████████
```

The theme uses them for the bars on the [tags page]({{< relref "/tags" >}}), and the stylesheet has matching patterns for bigger areas.

No grays, no opacity and no fades, because each of those is a third color.
