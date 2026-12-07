import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const esbuild = "/usr/lib/node_modules/vercel/node_modules/esbuild/bin/esbuild";
const entry = join(root, "src", "_standalone.tsx");
const outJs = join(root, ".tmp-tenkoshi.js");
const outHtml = join(root, "TENKOSHI.html");

const mime = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, acc);
    else acc.push(path);
  }
  return acc;
}

writeFileSync(
  entry,
  `import { createRoot } from "react-dom/client";
import { TenkoshiApp } from "@/components/TenkoshiApp";

const el = document.getElementById("app");
if (!el) throw new Error("missing app root");
createRoot(el).render(<TenkoshiApp />);
`,
);

const built = spawnSync(
  esbuild,
  [
    entry,
    "--bundle",
    "--format=iife",
    "--platform=browser",
    "--target=es2022",
    "--jsx=automatic",
    `--outfile=${outJs}`,
    `--alias:@=${join(root, "src")}`,
  ],
  { cwd: root, encoding: "utf8" },
);

rmSync(entry, { force: true });

if (built.status !== 0) {
  console.error(built.stdout);
  console.error(built.stderr);
  process.exit(built.status ?? 1);
}

const assets = {};
for (const file of walk(join(root, "public", "game"))) {
  const ext = extname(file).toLowerCase();
  const type = mime[ext];
  if (!type) continue;
  const key = "/" + relative(join(root, "public"), file).split("\\").join("/");
  assets[key] = `data:${type};base64,${readFileSync(file).toString("base64")}`;
}

let css = readFileSync(join(root, "src", "styles.css"), "utf8");
css = css
  .replace(/@import[^;]+;\s*/g, "")
  .replace(
    '--font-display: "Literata", "Iowan Old Style", "Palatino Linotype", serif;',
    '--font-display: Georgia, Palatino, "Palatino Linotype", serif;',
  )
  .replace(
    '--font-ui: "Rajdhani", "Avenir Next Condensed", "Segoe UI", sans-serif;',
    '--font-ui: "Segoe UI", Roboto, "Avenir Next Condensed", sans-serif;',
  );

const js = readFileSync(outJs, "utf8");
rmSync(outJs, { force: true });

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>TENKŌSHI — The City That Watches</title>
<style>
${css}
</style>
</head>
<body>
<div id="app"></div>
<script>
window.__TENKOSHI_ASSETS__ = ${JSON.stringify(assets)};
(function () {
  var map = window.__TENKOSHI_ASSETS__;
  function remap(value) {
    return typeof value === "string" && map[value] ? map[value] : value;
  }
  var desc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
  if (desc && desc.set && desc.get) {
    Object.defineProperty(HTMLImageElement.prototype, "src", {
      configurable: true,
      enumerable: desc.enumerable,
      get: function () { return desc.get.call(this); },
      set: function (value) { desc.set.call(this, remap(value)); }
    });
  }
  var setAttribute = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    if (typeof name === "string" && name.toLowerCase() === "src") value = remap(value);
    return setAttribute.call(this, name, value);
  };
})();
</script>
<script>
${js}
</script>
</body>
</html>
`;

mkdirSync(dirname(outHtml), { recursive: true });
writeFileSync(outHtml, html);
const mb = (statSync(outHtml).size / (1024 * 1024)).toFixed(1);
console.log(`wrote ${outHtml} (${mb} MB, ${Object.keys(assets).length} images)`);
