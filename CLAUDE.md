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

1. Edit files under `public/`.
2. Commit with a clear message describing the change (it becomes the version label in Cloudflare).
3. `git push` to `main`.
4. GitHub Actions (`.github/workflows/deploy.yml`) publishes `public/` to Cloudflare and tags the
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
public/                 Everything served as the website (clean URLs: /about serves about.html)
  index.html            Home: header photo, welcome, project grid
  about.html            Studio intro, team bios, flow chart, color scheme
  contact.html          Contact form (not wired to a service yet)
  portfolio/*.html      One page per assignment (7), same layout each
  404.html              Not-found page
  assets/site.js        Shared header, nav, footer, project grid, prev/next links.
                        STUDIO_NAME and the PROJECTS list live here: edit once, every page updates.
  assets/style.css      Site styles (currently gray-box wireframe styles)
  assets/img/           Header photo, headshots, ad images
  assets/pdf/           Creative briefs, scripts, storyboards
  assets/audio/         Radio jingle
scripts/preview.mjs     Local preview server: `npm run preview` → http://localhost:8788
cloudflare.config.ts    Worker name, custom domain, asset handling
.github/workflows/      Auto-deploy on push to main
```

Design (modeled on the reference example's look, not its content):
- Header banner photo on every page with the nav overlaid; taller on Home (`body.home`).
  `assets/img/header.svg` is a stand-in valley illustration. Swap in Ryan's photo by changing
  the `url(...)` in `.site-header` in `style.css`.
- Palette (also listed on the About page): navy and blue-gray with green highlights. Navy #1F3A5F
  (buttons, links, subheadings), deep navy #14233B (headings, header, footer), blue-gray #4F5D70
  (captions), light blue-gray #C9D2DD (borders), off-white #F5F7FA (background), green #2F7D4F
  (highlights only). Rationale: navy for trust and a professional feel, green for contrast.
  CSS variables in `:root` follow the design system's token names (`--brand`, `--accent`, ...).
  The site is light-only on purpose (`color-scheme: light only`, no dark-mode overrides). Design system: https://claude.ai/artifact/RnvThu4LGD6vZfakzqDByH
- Fonts (Ryan's pick): DM Serif Display for headings, logo and tile titles (weight 400 only, never bold);
  Karla for body text and small UI text (nav, buttons, eyebrows, form labels), from Google Fonts.
- Content sits in a centered reading column (`.read`, 760px). The project grid uses the full width.

Content placeholders:
- Dashed boxes (`.ph`) and italic bracketed lines (`.ph-text`) are content Ryan still has to supply.
  Replace each one with the real image, PDF or text, and drop the placeholder class.
- If a project is added, removed or renamed, update `PROJECTS` in `site.js` AND the flow chart in `about.html`.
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
- [ ] Contact form wired to a form service
- [ ] Studio name confirmed ("KRSH Studio" is a guess from the subdomain)
- [ ] Her design direction (colors, fonts, header photo, mockups)
- [ ] SMAD 252 rubric or assignment sheet
- [ ] Her work files and client names for each assignment
- [ ] Bios and headshots; team or solo
