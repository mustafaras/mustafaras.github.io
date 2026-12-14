"use strict";
/* Frame-exact screenshots of the opening film.
   node tools/qa/shoot.js --out DIR --at 12.6,40 [--themes dark,light,forge] [--pages /,/tr/,/de/]
                          [--base http://localhost:8765] [--par 3] [--q gxq=1] [--size 1280x800]
   Each shot freezes the film at that second (?genesis&gxat=), waits for window.__gxReady and saves
   DIR/<page>-<theme>-<t>.png. Console errors are printed and make the exit code 1.
   Needs a local server at the repository root:  python3 -m http.server 8765 */
const { chromium } = require("playwright");
const fs = require("fs");
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const base = arg("base", "http://localhost:8765"), out = arg("out", "qa-out");
const ats = arg("at", "40").split(","), themes = arg("themes", "dark").split(","), pages = arg("pages", "/").split(",");
const extra = arg("q", ""), par = +arg("par", 3), [VWd, VHd] = arg("size", "1280x800").split("x").map(Number);
fs.mkdirSync(out, { recursive: true });
const jobs = [];
for (const th of themes) for (const pg of pages) for (const at of ats) jobs.push({ th, pg, at });

(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  let bad = 0;
  const run = async ({ th, pg, at }) => {
    const ctx = await browser.newContext({ viewport: { width: VWd, height: VHd }, deviceScaleFactor: 1 });
    await ctx.addInitScript(th => { try { localStorage.setItem("mrs-theme", th); } catch (e) {} }, th);
    const p = await ctx.newPage(), errs = [];
    p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
    p.on("pageerror", e => errs.push(String(e)));
    await p.goto(`${base}${pg}?genesis&gxat=${at}${extra ? "&" + extra : ""}`);
    try { await p.waitForFunction(() => window.__gxReady === true, null, { timeout: 300000, polling: 500 }); } catch (e) { errs.push("timeout"); }
    await p.waitForTimeout(900);   /* HUD fades run on real time */
    await p.evaluate(() => { window.__gxFreeze = true; }); await p.waitForTimeout(300);
    const name = `${pg.replace(/[\/.]/g, "") || "en"}-${th}-${at}.png`;
    await p.screenshot({ path: `${out}/${name}`, timeout: 120000 });
    if (errs.length) { bad++; console.log("ERR", name, errs.slice(0, 3).join(" | ")); } else console.log("ok ", name);
    await ctx.close();
  };
  const queue = jobs.slice();
  await Promise.all(Array.from({ length: Math.max(1, par) }, async () => { while (queue.length) await run(queue.shift()); }));
  await browser.close();
  process.exit(bad ? 1 : 0);
})();
