# Contributing

Bug reports, ideas and pull requests are welcome.

## Report a bug or ask for a change

[Open an issue](https://github.com/chandlertee/hugo-theme-1bit/issues/new). For a bug, please include:

- what you expected and what happened instead
- the output of `hugo version`, and the version of the theme
- your browser and device, if it's about how something looks
- the Markdown or config that causes it, or a link to the page

For a new feature, tell me what you're trying to do on your site. That helps more than a finished design.

## Send a pull request

Small fixes can go straight to a pull request. For anything bigger, open an issue first so we can agree on it before you spend the time.

To try your changes on the demo site:

```sh
cd exampleSite
hugo server --themesDir ../..
```

Each pull request builds the demo with the oldest Hugo version the theme supports and a recent one.

A few things to keep to:

- **Two colors.** No grays, opacity or fades. Show state with the line styles and patterns in [the rules](https://github.com/chandlertee/hugo-theme-1bit#the-rules).
- **Text in multiples of 16px,** so the font stays sharp.
- **No CSS scaling on dithered images.** It breaks up the pattern.
- **Interface text goes in `i18n/en.toml`,** not in the templates.
- **New options** go in `hugo.toml` with a comment, and in the README.

## Translations

Copy [`i18n/en.toml`](https://github.com/chandlertee/hugo-theme-1bit/blob/main/i18n/en.toml) to a file named for your language code, like `i18n/de.toml`, translate the strings, and send it as a pull request.
