// Bundle the actual site into a single local, non-indexed HTML presentation.
// The hosted Google Maps iframe and external contact links still need Internet.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, extname } from "node:path";

const dir = resolve(process.argv[2] || "dist-presentation");
const output = resolve(process.argv[3] || "isabella-valoes-apresentacao.html");
function dataUri(path) {
  const file = resolve(dir, path.replace(/^\//, ""));
  const mime = {".webp":"image/webp",".woff":"font/woff",".woff2":"font/woff2"}[extname(file)];
  if (!mime) throw new Error("Unsupported inline asset: " + path);
  return "data:" + mime + ";base64," + readFileSync(file).toString("base64");
}
let html = readFileSync(resolve(dir, "index.html"), "utf8");
const inlineBrands = content => content.replace(/\/marca\/[a-z-]+\.webp/g, path => dataUri(path));
html = html.replace(/<script\b[^>]*src="([^"]+)"[^>]*><\/script>/g, (_,path) => {
  const js = inlineBrands(readFileSync(resolve(dir, path.replace(/^\//, "")), "utf8"));
  return '<script type="module">' + js.replace(/<\/script/gi, "<\\/script") + '</script>';
});
html = html.replace(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_,path) => {
  const css = readFileSync(resolve(dir, path.replace(/^\//, "")), "utf8")
    .replace(/url\(["']?(\/assets\/[^"')]+)["']?\)/g, (_,asset) => 'url("' + dataUri(asset) + '")');
  return "<style>" + css + "</style>";
});
html = inlineBrands(html);
if (/<script\b[^>]*src=|<link\b[^>]*rel="stylesheet"|url\(\/assets\//.test(html)) throw new Error("Could not inline all local files");
writeFileSync(output, html);
console.log("Portable presentation:", output, html.length, "characters");
