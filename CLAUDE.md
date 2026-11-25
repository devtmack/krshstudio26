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
other push. Their how-to is `EDITING.md`.
The editor is deliberately minimal (Tyler's call, 2026-11-25): one menu entry per project with fixed,
read-only slot names (upload a file or type text per deliverable, one box per rationale topic,
references), plus Home welcome, About (intro, team, color rationale) and Contact intro. Theme, settings,
extra pages and section layout are NOT exposed; change those in `content/theme.json`,
`content/settings.json` or the templates. `.pages.yml` is GENERATED: edit `content/projects/*.json`
or `scripts/pages-config.mjs`, then `npm run cms-config`.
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
  home.json             { welcome }
  about.json            { purpose, objective }            -> /about (with flow chart)
  team.json             { intro, members[] }              -> /team
  theme-page.json       { intro, fonts, schemes[5], color_rationale }  -> /theme
  contact.json          { intro, contact_info }
  projects/*.json       One per assignment: title, order, client, tile_image, assignment, audience,
                        work[{label, type, file, text}], rationale[{heading, body}], references.
                        Filename = URL (/portfolio/<filename>). Any of these files may instead hold a
                        hand-built `sections` block list, which then wins (see cms.js).
  pages/*.json          Editor-made extra pages at /<filename>, optional menu link
site/                   Eleventy templates (Nunjucks)
  _data/cms.js          Loads content/ as `cms.*`; turns the simple fields into section blocks
                        (file type picked from the extension); holds the palettes and font
                        pairings and turns theme.json into CSS variables + body classes
  _includes/layout.njk  Shared header, nav, footer
  _includes/blocks.njk  Renders every section block type (one `elif` per type)
  index/about/team/theme/contact/project/page/404.njk
public/                 Copied as-is into the site
  assets/style.css      Base styles, block styles (.blk-*), theme option classes (.t-*)
  assets/site.js        Mobile menu, dropdown, fade-in
  uploads/              Files uploaded through Pages CMS (served at /uploads/...)
.pages.yml              Pages CMS editor (generated by scripts/pages-config.mjs)
eleventy.config.js      Build config and filters (`rich`, `isTodo`, `link`, `videoEmbed`)
EDITING.md              Plain-language guide for Ryan and her teammates
cloudflare.config.ts    Worker name, custom domain, asset handling
.github/workflows/      Build + deploy on push to main
```

Adding a project or slot: edit/add `content/projects/<slug>.json`, then `npm run cms-config`.
Block types live in `site/_includes/blocks.njk`; palettes and font pairings in `site/_data/cms.js`.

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

## What the site needs (Assignment #9 rubric, provided 2026-11-25)

Source: Ryan's "SMAD252 Assignment #9 – Portfolio" sheet (55-point rubric). Due 12/07/26 (Mon) or
12/08/26 (Thu) at 12:00 p.m. depending on section; link posted on the Canvas Discussion Board.
The checklist teammates use is in `EDITING.md`. Pages map to the rubric's flow chart:
- About (`content/about.json`): purpose and objective of the portfolio, plus the auto flow chart
- Team (`content/team.json`): bio paragraph, color photo, résumé PDF, LinkedIn, email per member
- Theme (`content/theme-page.json`): fonts and why, final color scheme (swatches drawn from
  `content/theme.json`), screenshots of 5 color schemes considered, color rationale
- Portfolio: 8 projects; each `content/projects/*.json` has slots matching its rubric section.
  `objective` is present where the rubric asks for a SMART objective; `intro_heading` overrides the
  first heading (Headlines uses "Background"); slots with `optional: true` are hidden when empty;
  a slot can hold a file, a `link` (YouTube/Vimeo embed, else an "Open" button), or text.
- Contact (`content/contact.json`): contact info. The old contact form was removed: it couldn't send,
  and the rubric warns everything must work.
Graded writing rules: italicize brand/company/media names, no contractions, no 1st/2nd person,
"it/its" for brands, APA in-text cites + references on every project.

All text and work on the site must be theirs. Never copy wording from the example site.

## Status

- [x] Hosting, domain, private repo, auto-deploy pipeline
- [x] Gray-box skeleton of every page live for Ryan's review (2026-11-25)
- [x] Design applied, based on the reference example's look (2026-11-25)
- [x] Navy / blue-gray / green palette and design system (2026-11-25)
- [ ] Ryan's header photo, logo, bios/headshots, and the real work for each project
- [x] Pages CMS editing for Ryan and teammates, simplified to per-project upload forms (2026-11-25)
- [ ] Tyler invites teammates in Pages CMS > Collaborators
- [ ] Studio name confirmed ("KRSH Studio" is a guess from the subdomain)
- [ ] Her design direction (colors, fonts, header photo, mockups)
- [x] SMAD 252 rubric (Assignment #9) applied to pages and project slots (2026-11-25)
- [ ] Her work files and client names for each assignment
- [ ] Bios and headshots; team or solo
