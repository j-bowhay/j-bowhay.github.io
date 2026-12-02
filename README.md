# j-bowhay.github.io

This site uses [al-folio v1.2](https://github.com/alshedivat/al-folio/releases/tag/v1.2),
with the theme and feature plugins pinned in `Gemfile` and `Gemfile.lock`.

## Local development

```bash
bundle install
bundle exec jekyll serve
```

ImageMagick is required for responsive images, and Node.js is required by the
JavaScript minifier. Alternatively, use `docker compose up --build` and open
`http://localhost:8080`.

## Theme upgrades

Follow [the upgrade instructions](INSTALL.md#upgrading-from-a-previous-version).
Layouts, includes, scripts, icons, and base Sass are supplied by the `al_*` gems;
do not restore old bundled copies. Personal pages, posts, news, bibliographies,
data, images, PDFs, and the visited-places map remain site-owned.

The intentional `assets/css/main.scss` override imports the current theme styles
and keeps the Nunito font, with blue accents for light and dark themes.
It also prevents the v1.2 Bootstrap compatibility
layer from hiding expanded navigation. Its reviewed upstream version is recorded in
`.al-folio-overrides.yml`.

Bootstrap compatibility is enabled to preserve existing content classes. Migrate
those classes before disabling compatibility; it is deprecated in v1.3 and
removed in v2.0.
