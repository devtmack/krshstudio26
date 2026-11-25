// Local preview server for public/, with Cloudflare-style clean URLs (/about -> about.html).
// Run: npm run preview   then open http://localhost:8788
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../public/", import.meta.url));
const port = Number(process.env.PORT) || 8788;
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml",
  ".webp": "image/webp", ".pdf": "application/pdf", ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".wav": "audio/wav",
};

const isFile = async (p) => (await stat(p).catch(() => null))?.isFile();

createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const base = normalize(join(root, url));
  if (!base.startsWith(root)) { res.writeHead(403).end(); return; }
  const candidates = [base, base + ".html", join(base, "index.html")];
  for (const file of candidates) {
    if (await isFile(file)) {
      res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
      res.end(await readFile(file));
      return;
    }
  }
  res.writeHead(404, { "content-type": types[".html"] });
  res.end(await readFile(join(root, "404.html")));
}).listen(port, () => console.log(`Preview: http://localhost:${port}`));
