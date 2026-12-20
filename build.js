// Builds index.html (what GitHub Pages serves) from index.src.html (what you edit).
// The app's code is rewritten for older Safari (iPadOS 13+): newer syntax such as ?. and ?? would otherwise
// stop the whole app from running on an older iPad, with no sign-in screen.
// Run:  node build.js   (needs esbuild: npm i esbuild, or set ESBUILD to its path)
const fs = require("fs");
let esbuild; try { esbuild = require(process.env.ESBUILD || "esbuild"); } catch (e) {
  try { esbuild = require("/opt/npm-tools/node_modules/esbuild"); } catch (e2) { throw new Error("esbuild not found: run npm install first"); }
}
const src = fs.readFileSync(__dirname + "/index.src.html", "utf8");
const re = /<script>\n([\s\S]*?)<\/script>/;
const m = src.match(re); if (!m) throw new Error("app script not found");
const out = esbuild.transformSync(m[1], { loader: "js", target: "es2019", legalComments: "none" }).code;
const html = src.replace(re, () => "<script>\n" + out + "</script>")
  .replace("<!DOCTYPE html>", "<!DOCTYPE html>\n<!-- Built from index.src.html by build.js. Edit index.src.html, then run: node build.js -->");
fs.writeFileSync(__dirname + "/index.html", html);
console.log("index.html built:", (html.length / 1024).toFixed(0), "KB");
