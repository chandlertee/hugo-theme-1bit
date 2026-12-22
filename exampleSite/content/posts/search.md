+++
title = "Search and finding your way"
date = 2026-12-21T23:45:00-06:00
tags = ["reference"]
series = ["What the theme does"]
+++

Search with no server and no account, plus the other ways to get from one post to the next.

<!--more-->

## Search

Try it on the [search page]({{< relref "/search" >}}). [Pagefind](https://pagefind.app) builds the index from the finished site, and the browser downloads only the parts of it a search needs.

Setting it up takes a page:

```text
+++
title = "Search"
layout = "search"
+++
```

and one more step after Hugo builds the site:

```sh
hugo && npx -y pagefind --site public
```

`hugo server` doesn't run that second step, so search only works on a full build.

Posts and pages are indexed. Lists, dates, tags and contents boxes aren't, so searching for a tag's name finds the posts that talk about it.

## Related posts

Under this post are up to three others like it. Hugo picks them when the site builds, by shared keywords, tags and date, and you can [change how they're weighed](https://gohugo.io/content-management/related-content/) in your site config.

## Older and newer

Older is always on the left and newer on the right, under a post and at the bottom of a list. Pages outside a section, like [About]({{< relref "/about" >}}), don't get them.

Turn either one off for the whole site under `[params.onebit]`, or for one post in its front matter:

```toml
related = false
prevNext = false
```

## Archive

The [archive]({{< relref "/archive" >}}) lists every post by year, with a bar for each month. It's a page with `layout = "archive"`.
