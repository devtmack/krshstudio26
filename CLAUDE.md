# KRSH Studio: SMAD 252 Portfolio Site

Final-project portfolio website for JMU **SMAD 252: Copywriting in Advertising**.
Built to the student's own design. The reference example is used for structure only.

| | |
|---|---|
| Live site | https://krshstudio26.mackdesk.com |
| GitHub (private) | https://github.com/devtmack/krshstudio26 |
| Cloudflare | Worker `krshstudio26` (assets-only), account `68da447f363a10562d8c6ff77ddb2b97`, zone `mackdesk.com` |
| Reference example | https://rcmstudio80.wordpress.com (RCM Studio, Spring 2026) |

## How changes ship (always follow this)

GitHub is the source of truth. Cloudflare deploys from GitHub.

Ryan and her teammates edit content in **Pages CMS** (https://app.pagescms.org, open source, login by
email invite, no GitHub account needed). Each Save there is a commit to `main`, which deploys like any
other push. Their how-to is `EDITING.md`. The editor's forms are defined in `.pages.yml`; if you add or
rename a field in `content/*.json`, update `.pages.yml` and the templates in `site/` to match.
Always `git pull` before working: editors commit to `main` from the web.

1. Edit files under `content/` (words), `site/` (page templates) or `public/` (styles, uploads).
2. Commit with a clear message describing the change (it becomes the version label in Cloudflare).
3. `git push` to `main`.
4. GitHub Actions (`.github/workflows/deploy.yml`) builds with Eleventy and publishes `dist/` to Cloudflare and tags the
   Cloudflare version with the commit's short SHA and message.
5. Check the run passed: `gh run list --limit 3`, then confirm the live URL.

Rules:
- After every finished change, commit and push. Don't leave work only on this computer.
- Don't run `npm run deploy` by hand except in an emergency. A manual deploy creates a Cloudflare
  version with no matching commit, which breaks the shared history.
- Rolling back: `git revert <sha>` and push. That keeps both histories in sync.
  (Cloudflare's own rollback works too, but GitHub won't know about it.)
- Never commit `.env` files or tokens. The deploy token lives only in the GitHub repo secret
  `CLOUDFLARE_API_TOKEN`.
- Use the `cf` CLI (project-pinned via `npx cf`), not Wrangler. There is no Wrangler config here.

Deploy token (one-time setup, done by Tyler): a Cloudflare API token from the "Edit Cloudflare Workers"
template, scoped to this account and the `mackdesk.com` zone, plus Zone > DNS > Edit. It's stored as
the repo secret with `gh secret set CLOUDFLARE_API_TOKEN --repo devtmack/krshstudio26`.
If deploys fail with an auth error, the token expired or was revoked. Make a new one the same way.

## Project layout

```
content/                The site's words, file links and design choices, as JSON. Edited in Pages CMS.
  settings.json         Studio name, footer text, description, favicon
  theme.json            Design & theme: palette (or custom hex colors), font pairing, corners,
                        buttons, logo, banner photo/height/shade, tile style, animations
  home.json, about.json, contact.json   Each is `header_photo` + `sections` (block list)
  projects/*.json       One per assignment: title, order, client, tile_image, header_photo, sections.
                        Filename = URL (/portfolio/<filename>).
  pages/*.json          Editor-made extra pages at /<filename>, optional menu link
site/                   Eleventy templates (Nunjucks)
  _data/cms.js          Loads content/ as `cms.*`; holds the palettes and font pairings and turns
                        theme.json into CSS variables + body classes
  _includes/layout.njk  Shared header, nav, footer
  _includes/blocks.njk  Renders every section block type (one `elif` per type)
  index/about/contact/project/page/404.njk
public/                 Copied as-is into the site
  assets/style.css      Base styles, block styles (.blk-*), theme option classes (.t-*)
  assets/site.js        Mobile menu, dropdown, fade-in
  uploads/              Files uploaded through Pages CMS (served at /uploads/...)
.pages.yml              Pages CMS editor: `components.sections` is the block library
eleventy.config.js      Build config and filters (`rich`, `isTodo`, `link`, `videoEmbed`)
EDITING.md              Plain-language guide for Ryan and her teammates
cloudflare.config.ts    Worker name, custom domain, asset handling
.github/workflows/      Build + deploy on push to main
```

Adding a block type: add it to `components.sections.blocks` in `.pages.yml` AND an `elif` in
`site/_includes/blocks.njk` (and a row in EDITING.md). Adding a palette or font pairing: add it to
`site/_data/cms.js` AND the select `values` in `.pages.yml`. Names must match exactly.

Local preview: `npm run preview` (Eleventy dev server, port 8788, live reload). Build: `npm run build` → `dist/`.

Design (modeled on the reference example's look, not its content):
- Header banner photo on every page with the nav overlaid; taller on Home (`body.home`).
  `assets/img/header.svg` is a stand-in valley illustration. Ryan can set her own photo in Pages CMS > Site settings (or change
  the `url(...)` in `.site-header` in `style.css`).
- Default palette (editors can switch it in Design & theme): navy and blue-gray with green highlights. Navy #1F3A5F
  (buttons, links, subheadings), deep navy #14233B (headings, header, footer), blue-gray #4F5D70
  (captions), light blue-gray #C9D2DD (borders), off-white #F5F7FA (background), green #2F7D4F
  (highlights only). Rationale: navy for trust and a professional feel, green for contrast.
  CSS variables in `:root` follow the design system's token names (`--brand`, `--accent`, ...);
  the theme overrides the five base colors and derives the rest with `color-mix`.
  The site is light-only on purpose (`color-scheme: light only`, no dark-mode overrides). Design system: https://claude.ai/artifact/RnvThu4LGD6vZfakzqDByH
- Fonts (Ryan's pick, the default; editors can switch pairings in Design & theme): DM Serif Display for headings, logo and tile titles (weight 400 only, never bold);
  Karla for body text and small UI text (nav, buttons, eyebrows, form labels), from Google Fonts.
- Content sits in a centered reading column (`.read`, 760px). The project grid uses the full width.

Content placeholders:
- Any text field that is empty or holds only `[bracketed instructions]` renders as an italic placeholder
  (`.ph-text`); an empty file field renders a dashed box (`.ph`). Filling the field in Pages CMS replaces it.
- Adding, removing or renaming a project is just a content change; everything that lists projects is generated.
- The contact form's Send button is disabled until a form service is chosen.

## What the site needs (from the reference example; confirm against her rubric)

Site-wide:
- Home: short welcome and a clickable grid of project tiles
- About: studio intro (course and semester), member bios with LinkedIn/email,
  **website flow chart**, **color-scheme rationale**
- Portfolio dropdown: one page per assignment
- Contact page with a form

Each project page: assignment summary and target audience, deliverables (embedded PDFs/images/audio),
written rationales (creative, design, media placement), APA in-text citations and a references list.

Assignments as run in Spring 2026 (hers may differ):
1. Consumer profiles (long and short personas, local businesses)
2. Creative brief for an existing print ad
3. Headlines and slogans (10 each, top 3 with rationale)
4. Print ad (brief, thumbnails, final ad, design and media rationale)
5. Radio script and jingle with audio, station rationale
6. TV script and storyboard, station rationale
7. Social media ads (2 Instagram, 2 Facebook) with rationale

All text and work on the site must be hers. Never copy wording from the example site.

## Status

- [x] Hosting, domain, private repo, auto-deploy pipeline
- [x] Gray-box skeleton of every page live for Ryan's review (2026-11-25)
- [x] Design applied, based on the reference example's look (2026-11-25)
- [x] Navy / blue-gray / green palette and design system (2026-11-25)
- [ ] Ryan's header photo, logo, bios/headshots, and the real work for each project
- [x] Pages CMS editing for Ryan and teammates (2026-11-25); owner setup and invites still to do
- [ ] Contact form wired to a form service
- [ ] Studio name confirmed ("KRSH Studio" is a guess from the subdomain)
- [ ] Her design direction (colors, fonts, header photo, mockups)
- [ ] SMAD 252 rubric or assignment sheet
- [ ] Her work files and client names for each assignment
- [ ] Bios and headshots; team or solo
