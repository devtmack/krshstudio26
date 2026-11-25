// Eleventy builds the site into dist/.
//   content/   words, pictures and file links (edited in Pages CMS, see EDITING.md)
//   site/      page templates
//   public/    styles, scripts and uploaded files, copied as-is
const plain = (html = "") => String(html).replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
const escape = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Empty, or only [bracketed instructions] = still to do, shown as a gray placeholder.
const isTodo = (html) => {
  const t = plain(html);
  return !t || /^\[[\s\S]*\]$/.test(t);
};

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ public: "/" });
  eleventyConfig.addWatchTarget("content/");
  eleventyConfig.ignores.add("site/README.md");

  eleventyConfig.addFilter("isTodo", isTodo);
  // Rich text from the editor, or a placeholder line when it isn't filled in yet.
  eleventyConfig.addFilter("rich", (html, fallback = "[To do]") =>
    isTodo(html) ? `<p class="ph-text">${escape(plain(html) || fallback)}</p>` : html
  );
  // Let editors type "linkedin.com/in/name" without https://
  eleventyConfig.addFilter("link", (url = "") => (/^(https?:|mailto:|\/)/i.test(url) ? url : "https://" + url));
  // YouTube / Vimeo page links -> embeddable player links
  eleventyConfig.addFilter("videoEmbed", (url = "") => {
    const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
    if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
    const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
    return "";
  });
  eleventyConfig.addFilter("year", () => new Date().getFullYear());

  return {
    dir: { input: "site", output: "dist" },
    htmlTemplateEngine: "njk",
  };
}
