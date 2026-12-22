+++
title = "Headings, alerts and contents"
date = 2026-12-21T22:45:00-06:00
lastmod = 2026-12-22T00:40:00-06:00
tags = ["reference"]
series = ["What the theme does"]
toc = true
+++

Long posts get a table of contents when the front matter sets `toc = true`. It's a `details` box, open by default, built from the `h2` and `h3` headings below.

<!--more-->

## Heading anchors

Every heading gets an id and a `#` link after it. Hover a heading to see it, or tap the one on a phone, where it always shows. Follow a link to a heading and its `#` comes up inverted, so you can see where you landed.

### Turning them off

Set `headingAnchors = false` under `[params.onebit]`. The ids stay, so links to them keep working.

## Alerts

GitHub-style alerts are plain Markdown blockquotes, so they read fine on GitHub and in any editor. Here they render as the same boxes as the `notice` shortcode:

> [!NOTE]
> A note has a solid border, same as `important`.

> [!TIP]
> A tip has a dashed border: it's the skippable kind.

> [!IMPORTANT]
> Important gets a solid border too. Two colors only go so far.

> [!WARNING]
> A warning has a double border, the one the theme keeps for anything you can't undo.

> [!CAUTION] Custom title
> Text after the type replaces the label.

### Foldable alerts

Add `-` after the type to start it closed, or `+` to start it open:

> [!TIP]- A folded tip
> This was hidden until you opened it.

## Plain quotes

A blockquote that isn't an alert is still a blockquote, with the rule down the left.

> Nothing to see here but a quote.
