// Loads everything in content/ so templates can use it as `cms.*`,
// and turns the Design & theme choices into CSS settings.
import { readdir, readFile } from "node:fs/promises";

const dir = new URL("../../content/", import.meta.url);
const read = async (file) => JSON.parse(await readFile(new URL(file, dir), "utf8"));
const readAll = async (folder) => {
  const files = (await readdir(new URL(folder + "/", dir)).catch(() => [])).filter((f) => f.endsWith(".json"));
  return Promise.all(files.map(async (f) => ({ ...(await read(folder + "/" + f)), slug: slugify(f.replace(/\.json$/, "")) })));
};
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const byOrder = (a, b) => (a.order ?? 99) - (b.order ?? 99) || String(a.title).localeCompare(b.title);

// Color palettes: [main, dark, accent, background, text]
const PALETTES = {
  "Navy & Green": ["#1F3A5F", "#14233B", "#2F7D4F", "#F5F7FA", "#16202C"],
  "Forest & Cream": ["#2E5339", "#1B3022", "#C8963E", "#FAF7F0", "#1E2A20"],
  "Terracotta & Sand": ["#B5532F", "#4A2416", "#D9A04E", "#FBF6F1", "#2B1D17"],
  "Plum & Blush": ["#6B3A5B", "#3B1F33", "#D9687A", "#FBF5F7", "#2A1A25"],
  "Charcoal & Gold": ["#333840", "#1C1F24", "#B8901C", "#F7F6F2", "#1C1F24"],
  "Ocean & Sunset": ["#1D6F8C", "#0F3B4C", "#E07B39", "#F3F8FA", "#13262E"],
  "Black & Red": ["#111111", "#000000", "#D62839", "#FFFFFF", "#111111"],
  "Lavender & Teal": ["#5B4B8A", "#2E2650", "#2D8C88", "#F7F5FC", "#221E33"],
  "JMU Purple & Gold": ["#450084", "#2A0050", "#B5992C", "#FAF8FC", "#1F1430"],
};

// Font pairings: [heading font, heading weight, body font]
const FONTS = {
  "DM Serif Display + Karla": ["DM Serif Display", 400, "Karla"],
  "Playfair Display + Lato": ["Playfair Display", 600, "Lato"],
  "Fraunces + Inter": ["Fraunces", 600, "Inter"],
  "Libre Baskerville + Source Sans 3": ["Libre Baskerville", 400, "Source Sans 3"],
  "Cormorant Garamond + Montserrat": ["Cormorant Garamond", 600, "Montserrat"],
  "Abril Fatface + Work Sans": ["Abril Fatface", 400, "Work Sans"],
  "Space Grotesk + Inter": ["Space Grotesk", 700, "Inter"],
  "Archivo Black + Archivo": ["Archivo Black", 400, "Archivo"],
  "Bebas Neue + Open Sans": ["Bebas Neue", 400, "Open Sans"],
  "Poppins (one font)": ["Poppins", 700, "Poppins"],
};
const SINGLE_WEIGHT = new Set(["DM Serif Display", "Abril Fatface", "Archivo Black", "Bebas Neue", "Libre Baskerville"]);
const SERIF = new Set(["DM Serif Display", "Playfair Display", "Fraunces", "Libre Baskerville", "Cormorant Garamond", "Abril Fatface"]);

const HEX = /^#[0-9a-f]{6}$/i;
const pick = (map, key, fallback) => map[key] ?? map[fallback];
const OPT = {
  corners: { Square: "0px", Soft: "10px", Round: "22px" },
  textSize: { Small: "16px", Normal: "18px", Large: "20px" },
  width: { Narrow: "640px", Normal: "760px", Wide: "940px" },
  header: { Short: ["150px", "260px"], Medium: ["220px", "360px"], Tall: ["320px", "520px"] },
  shade: { None: "0", Light: ".35", Medium: ".55", Dark: ".8" },
  columns: { "2": 2, "3": 3, "4": 4 },
};

function resolveTheme(t = {}) {
  let colors = pick(PALETTES, t.palette, "Navy & Green");
  if (t.palette === "Custom") {
    const c = t.custom_colors || {};
    const base = PALETTES["Navy & Green"];
    colors = [c.main, c.dark, c.accent, c.background, c.text].map((v, i) => (HEX.test(v || "") ? v : base[i]));
  }
  const [main, dark, accent, bg, text] = colors;
  const [head, headWeight, body] = pick(FONTS, t.fonts, "DM Serif Display + Karla");
  const fam = (f) => f.replace(/ /g, "+");
  const fontsUrl =
    head === body
      ? `https://fonts.googleapis.com/css2?family=${fam(body)}:ital,wght@0,400;0,600;0,700;1,400&display=swap`
      : `https://fonts.googleapis.com/css2?family=${fam(head)}${SINGLE_WEIGHT.has(head) ? "" : `:wght@${headWeight}`}` +
        `&family=${fam(body)}:ital,wght@0,400;0,600;0,700;1,400&display=swap`;
  const [hdr, hdrHome] = pick(OPT.header, t.header_height, "Medium");
  const vars = {
    "--brand": main, "--subheading": main, "--link": main,
    "--brand-strong": dark, "--heading": dark,
    "--accent": accent, "--surface": bg, "--ink": text,
    "--font-head": `"${head}", ${SERIF.has(head) ? "Georgia, serif" : "system-ui, sans-serif"}`,
    "--font-body": `"${body}", system-ui, sans-serif`,
    "--font-ui": `"${body}", system-ui, sans-serif`,
    "--head-weight": headWeight,
    "--radius": pick(OPT.corners, t.corners, "Soft"),
    "--text-size": pick(OPT.textSize, t.text_size, "Normal"),
    "--read": pick(OPT.width, t.column_width, "Normal"),
    "--header-h": hdr, "--header-h-home": hdrHome,
    "--shade": pick(OPT.shade, t.header_shade, "Medium"),
    "--cols": pick(OPT.columns, String(t.grid_columns || "3"), "3"),
  };
  const css = ":root{" + Object.entries(vars).map(([k, v]) => `${k}:${v}`).join(";") + "}";
  const classes = [
    t.buttons === "Solid" && "t-btn-solid",
    t.buttons === "Square" && "t-btn-square",
    t.heading_case === "ALL CAPS" && "t-caps",
    t.tiles === "Minimal" && "t-tiles-minimal",
    t.tiles === "Picture with title on top" && "t-tiles-overlay",
    t.animations !== false && "t-anim",
  ].filter(Boolean);
  return { ...t, css, fontsUrl, classes: classes.join(" "), swatches: { main, dark, accent, bg, text } };
}

// ---------------------------------------------------------------------------
// Editors fill in simple fixed fields (see .pages.yml). These turn those fields
// into the page "sections" that site/_includes/blocks.njk knows how to draw.
// A page can still have a hand-built `sections` list instead (Tyler/Claude only).
// ---------------------------------------------------------------------------
const numberWord = (n) => ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][n] || String(n);
const H = (text, size = "Section heading", new_section = true) => ({ type: "heading", text, size, new_section });
const T = (body, style = "Normal") => ({ type: "text", body, style });

// Pick how to show an uploaded file from its extension.
const kindOf = (file = "") => {
  const ext = file.split(".").pop().toLowerCase();
  if (ext === "pdf") return "pdf";
  if (["mp3", "m4a", "wav", "aac", "ogg"].includes(ext)) return "audio";
  if (["mp4", "mov", "m4v", "webm"].includes(ext)) return "video";
  return "image";
};
const EMPTY_KIND = { PDF: "pdf", Image: "image", Audio: "audio", Video: "video" };
const isTodoText = (html = "") => {
  const t = String(html).replace(/<[^>]*>/g, "").trim();
  return !t || /^\[[\s\S]*\]$/.test(t);
};
const isVideoLink = (url = "") => /youtube\.com|youtu\.be|vimeo\.com/i.test(url);

// One slot of "The work": an uploaded file, a pasted link, typed text, or a placeholder.
function workItem(w) {
  // Hints meant for editors ("(optional)", "(upload … or paste the link)") stay out of the live page.
  w = { ...w, label: (w.label || "").replace(/\s*\((optional|upload[^)]*)\)/gi, "").trim() };
  const out = [];
  if (w.file) {
    const type = kindOf(w.file);
    const fit_page = type === "pdf" && (w.type === "Image" || /^(Photo|Final print advertisement|Depend advertisement analyzed)$/i.test(w.label));
    out.push({ type, title: w.label, file: w.file, image: w.file, caption: w.text, width: "Column", fit_page });
  } else if (w.link && isVideoLink(w.link)) {
    out.push({ type: "video", title: w.label, link: w.link, caption: w.text });
  } else if (!isTodoText(w.text)) {
    out.push(H(w.label, "Small heading", false), T(w.text));
  } else if (!w.link) {
    if (w.optional) return [];
    out.push(w.type && w.type !== "Text" ? { type: EMPTY_KIND[w.type] || "image", title: w.label } : H(w.label, "Small heading", false), ...(w.type === "Text" || !w.type ? [T(`<p>[${w.label}]</p>`)] : []));
  }
  if (w.link && !isVideoLink(w.link)) {
    if (!out.length) out.push(H(w.label, "Small heading", false));
    out.push({ type: "button", label: "Open " + w.label.replace(/\s*\(.*?\)/g, "").toLowerCase(), link: w.link, style: "Solid" });
  }
  return out;
}

function projectSections(p) {
  if (p.sections) return p.sections;
  const s = [H("The project"), T(p.assignment)];
  if (p.slug === "headlines-slogans") s.push(H("About the company", "Small heading", false), T(p.company_about));
  s.push(H("Objective", "Small heading", false), T(p.objective));
  s.push(H("Target audience", "Small heading", false), T(p.audience));
  s.push(H("The work"));
  // Keep four individually editable thumbnail slots together on the page.
  const work = p.work || [];
  const thumbnail = (w) => (w.label || "").match(/^(.*thumbnails.*?)\s*—\s*Photo\s+(one|two|three|four|[1-4])(?:\s*\(optional\))?$/i);
  for (let i = 0; i < work.length;) {
    // Display the two Instagram and two Facebook posts together.
    const socialPost = (w) => /^(Instagram|Facebook) advertisement (one|two)$/i.test(w?.label || "");
    if (p.slug === "social-media" && socialPost(work[i])) {
      const items = [];
      while (i < work.length && socialPost(work[i])) {
        const blocks = workItem(work[i++]);
        for (const b of blocks) {
          if (b.type === "image" && b.image && !b.link) b.link = b.image;
        }
        if (blocks.length) items.push({ blocks });
      }
      if (items.length) s.push({ type: "thumbnail_grid", variant: "social", items });
      continue;
    }
    const match = thumbnail(work[i]);
    if (!match) { s.push(...workItem(work[i++])); continue; }
    const title = match[1].trim();
    const items = [];
    while (i < work.length) {
      const m = thumbnail(work[i]);
      if (!m || m[1].trim() !== title) break;
      const blocks = workItem({ ...work[i++], label: "Photo " + ({ "1": "one", "2": "two", "3": "three", "4": "four" }[m[2]] || m[2].toLowerCase()) });
      for (const b of blocks) {
        if (b.type === "image" && b.image && !b.link) b.link = b.image;
      }
      if (blocks.length) items.push({ blocks });
    }
    if (items.length) s.push({ type: "thumbnail_grid", title, items });
  }
  if (p.rationale?.length) {
    s.push(H("Rationale"));
    p.rationale.forEach((r) => s.push(H(r.heading, "Small heading", false), T(r.body)));
  }
  s.push({ type: "references", heading: "References", body: p.references });
  return s;
}

const homeSections = (h, settings) =>
  h.sections || [H(settings.studio_name, "Page title", false), T(h.welcome, "Large intro"), { type: "divider", style: "Short line" }, { type: "project_grid" }];

// About combines the portfolio purpose, site map, team and design rationale.
const aboutSections = (a) =>
  a.sections || [
    H("About this portfolio", "Page title", false),
    H("Purpose", "Section heading", false), T(a.purpose),
    { ...H("The team"), id: "team" }, { type: "team", members: a.members || [] },
    H("Website flow chart"), { type: "flow_chart" },
    { ...H("Color scheme & design"), id: "theme" }, T(a.theme_intro, "Large intro"),
    H("Fonts", "Small heading", false), T(a.fonts),
    H("Final color scheme", "Small heading", false), { type: "color_swatches", swatches: [] },
    H("Color schemes considered", "Small heading", false),
    ...(a.schemes || []).map((c, i) => ({ type: "image", title: c.name || `Color scheme option ${numberWord(i + 1)}`, image: c.image, width: "Column" })),
    H("Rationale for the color scheme", "Small heading", false), T(a.color_rationale),
  ];

const contactSections = (c) =>
  c.sections || [H("Contact", "Page title", false), T(`<p>${c.intro || ""}</p>`, "Large intro"),
    { type: "contact_form", button_label: "Submit" },
    ...(!isTodoText(c.contact_info) ? [T(c.contact_info)] : []),
  ];

// Extra pages can't take a URL the site already uses.
const RESERVED = new Set(["index", "about", "team", "theme", "contact", "contact-thanks", "portfolio", "assets", "uploads", "404"]);

export default async function () {
  const [settings, theme, home, about, contact] = await Promise.all(
    ["settings.json", "theme.json", "home.json", "about.json", "contact.json"].map(read)
  );
  const projects = (await readAll("projects")).sort(byOrder).map((p, i) => ({ ...p, number_label: numberWord(i + 1), sections: projectSections(p) }));
  const pages = (await readAll("pages"))
    .map((p) => ({ ...p, slug: RESERVED.has(p.slug) ? "page-" + p.slug : p.slug }))
    .sort(byOrder);
  return {
    settings, theme: resolveTheme(theme), projects, pages, projectCountLabel: numberWord(projects.length),
    home: { ...home, sections: homeSections(home, settings) },
    about: { ...about, sections: aboutSections(about) },
    contact: { ...contact, sections: contactSections(contact) },
  };
}
