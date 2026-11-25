// Shared header + footer for every page.
// Edit STUDIO_NAME or PROJECTS here and every page updates.

const STUDIO_NAME = "KRSH Studio";

const PROJECTS = [
  { slug: "consumer-profiles", title: "Consumer Profiles" },
  { slug: "creative-brief", title: "Creative Brief" },
  { slug: "headlines-slogans", title: "Headlines & Slogans" },
  { slug: "print-ad", title: "Print Ad" },
  { slug: "radio", title: "Radio Spot & Jingle" },
  { slug: "tv", title: "TV Script & Storyboard" },
  { slug: "social-media", title: "Social Media Ads" },
];

(function () {
  const path = location.pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/";
  const here = (href) => (href === path ? ' aria-current="page"' : "");

  const projectLinks = PROJECTS.map(
    (p) => `<li><a href="/portfolio/${p.slug}"${here("/portfolio/" + p.slug)}>${p.title}</a></li>`
  ).join("");

  const header = `
    <div class="skeleton-banner">Skeleton draft for layout review. Gray boxes are placeholders, and the yellow notes are questions for Ryan.</div>
    <header class="site-header">
      <div class="wrap">
        <a class="logo" href="/"><span class="logo-box">LOGO</span>${STUDIO_NAME}</a>
        <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
        <nav class="site-nav" id="site-nav" aria-label="Main">
          <ul>
            <li><a href="/"${here("/")}>Home</a></li>
            <li><a href="/about"${here("/about")}>About</a></li>
            <li>
              <details>
                <summary>Portfolio</summary>
                <ul class="dropdown">${projectLinks}</ul>
              </details>
            </li>
            <li><a href="/contact"${here("/contact")}>Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>`;

  const footer = `
    <footer class="site-footer">
      <div class="wrap">
        <span>&copy; 2026 ${STUDIO_NAME} &middot; SMAD 252, James Madison University</span>
        <span>[Footer: social links / email?]</span>
      </div>
    </footer>`;

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);

  // Mobile menu toggle
  const btn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });

  // Close the Portfolio dropdown when clicking elsewhere
  document.addEventListener("click", (e) => {
    document.querySelectorAll(".site-nav details[open]").forEach((d) => {
      if (!d.contains(e.target)) d.removeAttribute("open");
    });
  });

  // Fill any project grid on the page
  const grid = document.querySelector("[data-project-grid]");
  if (grid) {
    grid.innerHTML = PROJECTS.map(
      (p, i) => `
      <a class="tile" href="/portfolio/${p.slug}">
        <div class="ph ph-img">[Project cover image ${i + 1}]</div>
        <div class="tile-body">
          <strong>${p.title}</strong>
          <span>[Client name]</span>
        </div>
      </a>`
    ).join("");
  }

  // Prev / next links on project pages
  const pager = document.querySelector("[data-pager]");
  if (pager) {
    const i = PROJECTS.findIndex((p) => path === "/portfolio/" + p.slug);
    const prev = PROJECTS[i - 1];
    const next = PROJECTS[i + 1];
    pager.innerHTML =
      (prev ? `<a class="btn" href="/portfolio/${prev.slug}">&larr; ${prev.title}</a>` : `<a class="btn" href="/">&larr; All projects</a>`) +
      (next ? `<a class="btn" href="/portfolio/${next.slug}">${next.title} &rarr;</a>` : `<a class="btn" href="/contact">Contact &rarr;</a>`);
  }
})();
