// Builds a fully offline copy of index.html for the Android app.
// Output: android/app/src/main/assets/www/
//   - Tailwind is compiled to CSS (no CDN script)
//   - Fonts, icons and background photos are stored inside the app
// Usage: node bundle.mjs [--download]   (--download fetches the background photos)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const out = path.join(root, "android/app/src/main/assets/www");
const nm = path.join(here, "node_modules");
const download = process.argv.includes("--download");

fs.rmSync(out, { recursive: true, force: true });
for (const d of ["css", "fonts", "js", "img"]) fs.mkdirSync(path.join(out, d), { recursive: true });

let html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const must = (re, what) => { if (!re.test(html)) throw new Error("bundle: could not find " + what); };

// 1) remove online dependencies
must(/<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>/, "tailwind CDN");
html = html.replace(/\s*<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>/, "");
html = html.replace(/\s*<link rel="preconnect"[^>]*>/g, "");
html = html.replace(/\s*<link href="https:\/\/fonts\.googleapis\.com[^>]*>/g, "");
html = html.replace(/\s*<link rel="(icon|apple-touch-icon)"[^>]*>/g, "");
must(/<script src="https:\/\/unpkg\.com\/lucide@latest"><\/script>/, "lucide CDN");
html = html.replace(/<script src="https:\/\/unpkg\.com\/lucide@latest"><\/script>/,
  '<script src="js/lucide.min.js"></script>\n    <script src="js/bridge.js"></script>');
html = html.replace("</title>", '</title>\n    <link rel="stylesheet" href="css/fonts.css">\n    <link rel="stylesheet" href="css/app.css">');

// 2) background photos -> local files (a photo that no longer exists online is dropped)
const urls = [...new Set(html.match(/https:\/\/images\.unsplash\.com\/[^'")\s]+/g) || [])];
const local = new Map(); const missing = [];
for (const [i, u] of urls.entries()) {
  const file = `img/bg${i + 1}.jpg`;
  if (!download) { local.set(u, file); continue; }
  const small = u.replace(/w=\d+/, "w=1280").replace(/q=\d+/, "q=72");
  const res = await fetch(small);
  if (!res.ok) { console.warn(`bundle: photo gone (${res.status}), skipped: ${u}`); missing.push(u); continue; }
  fs.writeFileSync(path.join(out, file), Buffer.from(await res.arrayBuffer()));
  local.set(u, file);
}
if (download && local.size === 0) throw new Error("bundle: no background photo could be downloaded");
const first = [...local.values()][0];
for (const u of missing) {
  html = html.replace(new RegExp("\\s*'" + u.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + "',?", "g"), "");
  html = html.split(u).join(first);
}
html = html.replace(/,(\s*)\]/g, "$1]");
for (const [u, f] of local) html = html.split(u).join(f);
if (!download) console.log(`(skipped downloading ${urls.length} background photos)`);
if (/https?:\/\/(?!www\.w3\.org)/.test(html.replace(/xmlns="[^"]*"/g, ""))) {
  console.warn("bundle: online links left:", html.match(/https?:\/\/[^'"\s)]+/g));
}

// 3) fonts
const faces = [
  ["Amiri", "amiri", [["400", "normal"], ["700", "normal"], ["400", "italic"]], ["arabic", "latin"]],
  ["Tajawal", "tajawal", [["300", "normal"], ["400", "normal"], ["500", "normal"], ["700", "normal"]], ["arabic", "latin"]],
  ["Chakra Petch", "chakra-petch", [["500", "normal"], ["700", "normal"]], ["latin"]],
];
let fontCss = "";
for (const [family, pkg, weights, subsets] of faces) {
  for (const [w, style] of weights) for (const sub of subsets) {
    const f = `${pkg}-${sub}-${w}-${style}.woff2`;
    const src = path.join(nm, "@fontsource", pkg, "files", f);
    if (!fs.existsSync(src)) continue;
    fs.copyFileSync(src, path.join(out, "fonts", f));
    const range = sub === "arabic"
      ? "U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0898-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC"
      : "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
    fontCss += `@font-face{font-family:'${family}';font-style:${style};font-weight:${w};font-display:swap;src:url(../fonts/${f}) format('woff2');unicode-range:${range}}\n`;
  }
}
fs.writeFileSync(path.join(out, "css/fonts.css"), fontCss);

// 4) icons and the Android bridge
fs.copyFileSync(path.join(nm, "lucide/dist/umd/lucide.min.js"), path.join(out, "js/lucide.min.js"));
fs.copyFileSync(path.join(here, "bridge.js"), path.join(out, "js/bridge.js"));

// 5) Tailwind, compiled from the classes the page uses
fs.writeFileSync(path.join(out, "index.html"), html);
const input = path.join(here, ".tw-input.css");
fs.writeFileSync(input, "@tailwind base;\n@tailwind components;\n@tailwind utilities;\n");
execFileSync(process.execPath, [path.join(nm, "tailwindcss/lib/cli.js"), "-i", input, "-o", path.join(out, "css/app.css"),
  "--content", path.join(out, "index.html"), "--minify"], { stdio: "inherit" });
fs.rmSync(input);
console.log("bundle: done ->", path.relative(root, out));
