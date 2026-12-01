# KRSHSTUDIO26: SMAD 252 Portfolio

Live site: https://krshstudio26.mackdesk.com

A static site hosted on Cloudflare Workers (static assets) using the `cf` CLI.

## Editing content

Ryan and her teammates edit the site in Pages CMS: see [EDITING.md](EDITING.md).

## Layout

Content lives in `content/` (JSON), templates in `site/` (Eleventy), static files in `public/`.
`npm run preview` for a local preview, `npm run build` to build into `dist/`.

## Deploy

Push to `main` (or Save in Pages CMS). GitHub Actions builds with Eleventy and publishes `dist/` to
Cloudflare, tagging the version with the commit. See `CLAUDE.md` for the full workflow and rules.
