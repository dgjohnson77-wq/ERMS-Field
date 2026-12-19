// Copies the built app into www/ for the iPad app, and puts the PDF libraries in www/lib/ so they work offline.
// Run after `node build.js`. Needs internet the first time (downloads the libraries); later runs reuse them.
const fs = require("fs"), path = require("path"), https = require("https");
const root = path.join(__dirname, ".."), www = path.join(root, "www"), lib = path.join(www, "lib");
const FILES = ["index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "privacy.html"];
const LIBS = ["https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"];
fs.mkdirSync(lib, { recursive: true });
for (const f of FILES) fs.copyFileSync(path.join(root, f), path.join(www, f));
const get = (url, to) => new Promise((ok, no) => {
  if (fs.existsSync(to) && fs.statSync(to).size > 1000) return ok();
  https.get(url, (r) => { if (r.statusCode !== 200) return no(new Error(url + " answered " + r.statusCode));
    const out = fs.createWriteStream(to); r.pipe(out); out.on("finish", ok); }).on("error", no); });
(async () => { for (const u of LIBS) await get(u, path.join(lib, u.split("/").pop()));
  console.log("www ready:", fs.readdirSync(www).join(", "), "| lib:", fs.readdirSync(lib).join(", ")); })()
  .catch((e) => { console.error(e.message); process.exit(1); });
