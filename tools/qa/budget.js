"use strict";
/* Size budget of the opening film (gzip -9 bytes). The boot is on every front-page visit; the film file is
   fetched only when it plays. node tools/qa/budget.js → exit 1 if a file is over its budget */
const fs = require("fs"), path = require("path"), zlib = require("zlib");
const root = path.join(__dirname, "..", "..");
const BUDGET = { "assets/js/genesis.js": 4 * 1024, "assets/js/genesis-film.js": 140 * 1024, "assets/css/genesis.css": 7 * 1024 };
let bad = 0;
for (const [f, max] of Object.entries(BUDGET)) {
  const raw = fs.readFileSync(path.join(root, f)), gz = zlib.gzipSync(raw, { level: 9 }).length, over = gz > max;
  if (over) bad++;
  console.log(`${over ? "OVER" : "ok  "} ${f.padEnd(28)} ${(raw.length / 1024).toFixed(1).padStart(6)} KB raw · ${(gz / 1024).toFixed(1).padStart(6)} KB gzip · budget ${(max / 1024).toFixed(0)} KB`);
}
process.exit(bad ? 1 : 0);
