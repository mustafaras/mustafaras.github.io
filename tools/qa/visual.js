"use strict";
/* Visual regression for the opening film: every scene × every theme, frozen mid-scene (?genesis&gxat=),
   compared pixel by pixel with a baseline. The film is deterministic for a given second (seeded models,
   time-keyed grain), so any change shows.
     node tools/qa/visual.js --update            write the baseline (qa-out/baseline)
     node tools/qa/visual.js                     compare with it → qa-out/current, qa-out/diff, exit 1 on change
   Options: --themes dark,light,forge  --scenes kde,lisa  --page /  --par 3  --tol 24  --max 0.3 (% of pixels)
            --base http://localhost:8765  --out qa-out
   Needs a local server at the repository root:  python3 -m http.server 8765 */
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const base = arg("base", "http://localhost:8765"), out = arg("out", "qa-out"), page = arg("page", "/");
const themes = arg("themes", "dark,light,forge").split(","), par = +arg("par", 3), tol = +arg("tol", 24), maxPct = +arg("max", .3);
const update = process.argv.includes("--update");

/* the scene list and the timeline, read from the film's own source */
const src = fs.readFileSync(path.join(__dirname, "..", "genesis.src.js"), "utf8");
const T = Function(`return (${src.match(/const T = (\{[\s\S]*?\});/)[1]})`)();
const ORDER = JSON.parse(src.match(/const ORDER = (\[[^\]]*\]);/)[1]);
const only = arg("scenes", "") ? arg("scenes", "").split(",") : null;
const shots = ORDER.map((id, i) => { const d = (i + 1 < ORDER.length ? T[ORDER[i + 1]] : T.c0) - T[id]; return { id, i, at: +(T[id] + Math.min(2.2, d * .6)).toFixed(2) }; })
  .filter(s => !only || only.includes(s.id));
const dir = k => { const d = path.join(out, k); fs.mkdirSync(d, { recursive: true }); return d; };
const B = dir("baseline"), C = update ? B : dir("current"), D = update ? null : dir("diff");

(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const jobs = []; for (const th of themes) for (const s of shots) jobs.push({ th, ...s });
  const res = [];
  const run = async j => {
    const name = `${String(j.i + 1).padStart(2, "0")}-${j.id}-${j.th}.png`;
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
    await ctx.addInitScript(th => { try { localStorage.setItem("mrs-theme", th); } catch (e) {} }, j.th);
    const p = await ctx.newPage(), errs = [];
    p.on("pageerror", e => errs.push(String(e))); p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
    await p.goto(`${base}${page}?genesis&gxat=${j.at}&gxq=2&gxdpr=1`);
    try { await p.waitForFunction(() => window.__gxReady === true, null, { timeout: 300000, polling: 500 }); } catch (e) { errs.push("timeout"); }
    await p.waitForTimeout(700);
    await p.evaluate(() => { window.__gxFreeze = true; }); await p.waitForTimeout(300);
    const buf = await p.screenshot({ timeout: 120000 }); fs.writeFileSync(path.join(C, name), buf);
    let pct = null;
    if (!update) {
      const bp = path.join(B, name);
      if (fs.existsSync(bp)) {
        const r = await p.evaluate(async ([a, b, tol]) => {
          const load = u => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = u; });
          const [A, Bm] = await Promise.all([load(a), load(b)]), w = A.width, h = A.height;
          const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const g = cv.getContext("2d", { willReadFrequently: true });
          g.drawImage(A, 0, 0); const da = g.getImageData(0, 0, w, h); g.drawImage(Bm, 0, 0); const db = g.getImageData(0, 0, w, h);
          const o = g.createImageData(w, h); let n = 0;
          for (let i = 0; i < da.data.length; i += 4) {
            const d = Math.max(Math.abs(da.data[i] - db.data[i]), Math.abs(da.data[i + 1] - db.data[i + 1]), Math.abs(da.data[i + 2] - db.data[i + 2]));
            const l = (db.data[i] + db.data[i + 1] + db.data[i + 2]) / 12;
            if (d > tol) { n++; o.data[i] = 255; o.data[i + 1] = 40; o.data[i + 2] = 40; } else { o.data[i] = o.data[i + 1] = o.data[i + 2] = l; }
            o.data[i + 3] = 255;
          }
          g.putImageData(o, 0, 0); return { pct: 100 * n / (w * h), url: cv.toDataURL("image/png") };
        }, [`data:image/png;base64,${fs.readFileSync(bp).toString("base64")}`, `data:image/png;base64,${buf.toString("base64")}`, tol]);
        pct = r.pct; if (pct > maxPct) fs.writeFileSync(path.join(D, name), Buffer.from(r.url.split(",")[1], "base64"));
      }
    }
    await ctx.close();
    const bad = errs.length || (pct !== null && pct > maxPct);
    res.push({ name, pct, errs, bad });
    console.log(`${bad ? "FAIL" : update ? "base" : pct === null ? "new " : "ok  "} ${name} t=${j.at}${pct !== null ? ` · ${pct.toFixed(3)}% changed` : ""}${errs.length ? " · " + errs.slice(0, 2).join(" | ") : ""}`);
  };
  const q = jobs.slice();
  await Promise.all(Array.from({ length: Math.max(1, par) }, async () => { while (q.length) await run(q.shift()); }));
  await browser.close();
  const bad = res.filter(r => r.bad);
  console.log(`\n${res.length} frames · ${bad.length} changed or failing${bad.length && !update ? ` · diffs in ${D}` : ""}`);
  process.exit(bad.length ? 1 : 0);
})();
