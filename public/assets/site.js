// Small bits of page behavior. The header, nav and footer are built by Eleventy (site/_includes/layout.njk).

// Mobile menu toggle
const btn = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");
btn?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", String(open));
});

// Close the Portfolio dropdown when clicking elsewhere
document.addEventListener("click", (e) => {
  document.querySelectorAll(".site-nav details[open]").forEach((d) => {
    if (!d.contains(e.target)) d.removeAttribute("open");
  });
});
