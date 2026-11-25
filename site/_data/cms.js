// Loads everything in content/ so templates can use it as `cms.*`.
import { readdir, readFile } from "node:fs/promises";

const dir = new URL("../../content/", import.meta.url);
const read = async (file) => JSON.parse(await readFile(new URL(file, dir), "utf8"));
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default async function () {
  const [settings, home, about, contact] = await Promise.all(
    ["settings.json", "home.json", "about.json", "contact.json"].map(read)
  );
  const files = (await readdir(new URL("projects/", dir))).filter((f) => f.endsWith(".json"));
  const projects = await Promise.all(
    files.map(async (f) => ({ ...(await read("projects/" + f)), slug: slugify(f.replace(/\.json$/, "")) }))
  );
  projects.sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || String(a.title).localeCompare(b.title));
  return { settings, home, about, contact, projects };
}
