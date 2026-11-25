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

// Gentle fade-in of page sections as they scroll into view (Design & theme > Animations)
if (document.body.classList.contains("t-anim") && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".blk:not(.blk-heading)").forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("reveal"); io.observe(el); }
  });
}
