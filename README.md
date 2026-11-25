# KRSH Studio: SMAD 252 Portfolio

Live site: https://krshstudio26.mackdesk.com

A static site hosted on Cloudflare Workers (static assets) using the `cf` CLI.

## Layout

```
public/            Everything here is served as the website
  index.html       Home
  404.html         Not-found page
  assets/
    style.css      Site styles
    img/           Images (ads, headshots, header photo)
    pdf/           Creative briefs, scripts, storyboards
    audio/         Radio jingle
cloudflare.config.ts   Worker name + custom domain
```

## Deploy

Push to `main`. GitHub Actions publishes `public/` to Cloudflare and tags the version with the commit.
See `CLAUDE.md` for the full workflow and rules.
