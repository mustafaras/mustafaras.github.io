/* Writes sitemap.xml from the pages that actually exist on disk.
   lastmod is the file's most recent commit date, so the value is always real.

       node tools/build_sitemap.js

   tools/build_pages.js calls this at the end, so one command keeps the whole
   site — pages plus sitemap — current. */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const ORIGIN = "https://mustafaras.github.io";
const LOCALES = ["en", "tr", "de"];

const commitCache = new Map();

function lastCommit(file) {
  if (commitCache.has(file)) return commitCache.get(file);
  const value = readCommit(file);
  commitCache.set(file, value);
  return value;
}

function readCommit(file) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", file], {
      cwd: ROOT,
      encoding: "utf8"
    }).trim();
    if (out) return out;
  } catch (err) {
    /* not a git checkout: fall through to the file timestamp */
  }
  return new Date(fs.statSync(path.join(ROOT, file)).mtime).toISOString().slice(0, 10);
}

function urlFor(file) {
  const dir = path.dirname(file);
  if (path.basename(file) === "index.html") {
    return dir === "." ? `${ORIGIN}/` : `${ORIGIN}/${dir}/`;
  }
  return `${ORIGIN}/${file}`;
}

function projectIds() {
  const dir = path.join(ROOT, "p");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(dir, entry.name, "index.html")))
    .map((entry) => entry.name)
    .sort();
}

function entries() {
  const out = [
    { en: "index.html", tr: "tr/index.html", de: "de/index.html", priority: "1.0", changefreq: "monthly" },
    { en: "work.html", tr: "tr/work.html", de: "de/work.html", priority: "0.8", changefreq: "monthly" },
    { en: "math.html", tr: "tr/math.html", de: "de/math.html", priority: "0.7", changefreq: "monthly" },
    { en: "genesis.html", tr: "tr/genesis.html", de: "de/genesis.html", priority: "0.7", changefreq: "monthly" }
  ];
  projectIds().forEach((id) => {
    out.push({
      en: `p/${id}/index.html`,
      tr: `tr/p/${id}/index.html`,
      de: `de/p/${id}/index.html`,
      priority: "0.6",
      changefreq: "yearly"
    });
  });
  return out;
}

function build() {
  commitCache.clear();
  const rows = [];
  entries().forEach((entry) => {
    const alt = LOCALES.map(
      (code) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${urlFor(entry[code])}"/>`
    );
    alt.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor(entry.en)}"/>`);
    LOCALES.forEach((code) => {
      rows.push(
        [
          "  <url>",
          `    <loc>${urlFor(entry[code])}</loc>`,
          ...alt,
          `    <lastmod>${lastCommit(entry[code])}</lastmod>`,
          `    <changefreq>${entry.changefreq}</changefreq>`,
          `    <priority>${entry.priority}</priority>`,
          "  </url>"
        ].join("\n")
      );
    });
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...rows,
    "</urlset>",
    ""
  ].join("\n");
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), xml);
  console.log(`sitemap.xml  ${rows.length} URLs`);
  return rows.length;
}

module.exports = { build, entries, lastCommit, urlFor, ORIGIN };

if (require.main === module) build();
