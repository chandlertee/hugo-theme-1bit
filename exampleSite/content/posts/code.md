+++
title = "Code without color"
date = 2026-06-27T20:00:00-05:00
tags = ["code", "reference"]
+++

Syntax highlighting usually means color. Here it means line style: keywords are underlined, function names get a dotted underline, comments are drawn in dither because they're the part you can skim, and highlighted lines are inverted.

<!--more-->

```go {hl_lines=[6]}
package main

import "fmt"

// greet says hello. Comments come out dithered.
func greet(name string) string {
	return fmt.Sprintf("hello, %s", name)
}

func main() {
	fmt.Println(greet("world"))
}
```

With line numbers:

```css {linenos=true}
:root {
  --bg: #222323; /* dark */
  --fg: #f0f6f0; /* light */
}
```

A diff uses the same vocabulary as everything else. Removed lines are struck through and added ones underlined:

```diff
- color: #888;
- opacity: 0.5;
+ background: var(--1bit-dither-50);
```

```sh
hugo server --source exampleSite --themesDir ../..
```

Plain text blocks drawn with box characters lose the space between lines, so file trees and diagrams join up:

```text
content/
├── posts/
│   ├── covers.md
│   └── code.md
└── about.md

┌──────────┐    ┌──────────┐
│  photo   ├───►│ ░░▒▒▓▓██ │
└──────────┘    └──────────┘
```

The theme renders code blocks itself and always asks Chroma for class names, so this works without touching your site's `markup.highlight` settings.
