"use strict";
/* Interaction smoke test of the opening film, on every front page × theme:
   the film opens; space pauses and plays; → jumps a scene; a timeline segment seeks; the wheel switches to
   scroll mode; c opens the chapter menu and Esc closes only the menu; ? opens the shortcuts; a deep link
   (#genesis=<scene>) lands on its scene; Esc ends the film and the page is left clean; the header's replay
   button plays it again in the same theme. The other pages must load without console errors.
   node tools/qa/smoke.js [--base http://localhost:8765] [--themes dark,light,forge] [--pages /,/tr/,/de/]
   Needs a local server at the repository root:  python3 -m http.server 8765 */
const { chromium } = require("playwright");
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const base = arg("base", "http://localhost:8765");
const themes = arg("themes", "dark,light,forge").split(","), pages = arg("pages", "/,/tr/,/de/").split(",");
/* slow machines (CI runners have no GPU): QA_SLOW=3 stretches every wait */
const K = +process.env.QA_SLOW || 1, ms = v => Math.round(v * K);
const OTHER = ["/work.html", "/math.html", "/tr/work.html", "/tr/math.html", "/de/work.html", "/de/math.html", "/404.html"];

(async () => {
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const fails = [];
  const check = (ok, what) => { if (!ok) fails.push(what); return ok; };
  const name = p => p.$eval("#genesis .gx-name", e => e.textContent).catch(() => "");
  const idx = async p => parseInt((await name(p)) || "0", 10);
  /* poll a condition in the page instead of sleeping a fixed time */
  const until = (p, fn, arg, t) => p.waitForFunction(fn, arg, { timeout: ms(t), polling: 200 }).then(() => true, () => false);
  for (const th of themes) for (const pg of pages) {
    const tag = `${pg} ${th}`;
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await ctx.addInitScript(th => { try { if (!sessionStorage.getItem("qa-theme-set")) { localStorage.setItem("mrs-theme", th); sessionStorage.setItem("qa-theme-set", "1"); } } catch (e) {} }, th);
    const p = await ctx.newPage(), errs = [];
    p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
    p.on("pageerror", e => errs.push(String(e)));
    try {
      await p.goto(`${base}${pg}?genesis`);
      await p.waitForSelector("#genesis[open]", { timeout: ms(20000) });
      await p.waitForFunction(() => /t = [1-9]/.test(document.querySelector("#genesis .gx-clock")?.textContent || ""), null, { timeout: ms(30000) });
      check(!/[?&]genesis/.test(p.url()), `${tag}: ?genesis left in the address`);
      check(await p.evaluate(() => document.documentElement.getAttribute("data-theme")) === th, `${tag}: theme not ${th}`);
      // space pauses, space plays
      await p.keyboard.press(" ");
      check(await until(p, () => document.querySelector("#genesis .gx-play").classList.contains("is-paused"), null, 3000), `${tag}: space did not pause`);
      await p.keyboard.press(" ");
      check(await until(p, () => !document.querySelector("#genesis .gx-play").classList.contains("is-paused"), null, 3000), `${tag}: space did not play`);
      // → jumps
      const i0 = await idx(p); await p.keyboard.press("ArrowRight");
      check(await until(p, i0 => parseInt(document.querySelector("#genesis .gx-name").textContent, 10) > i0, i0, 8000), `${tag}: → did not move on (${i0} → ${await idx(p)})`);
      // the timeline seeks
      await p.click("#genesis .gx-seg:nth-of-type(8)"); await until(p, () => /^08 /.test(document.querySelector("#genesis .gx-name").textContent), null, 30000);
      check((await name(p)).startsWith("08 "), `${tag}: timeline click did not reach scene 08 (${await name(p)})`);
      // the wheel scrubs and switches to scroll mode
      await p.mouse.move(640, 300); await p.mouse.wheel(0, 900);
      check(await until(p, () => document.querySelector("#genesis .gx-mode").getAttribute("aria-pressed") === "true", null, 3000), `${tag}: wheel did not switch to scroll mode`);
      // chapters: c opens, Esc closes only the menu
      await p.keyboard.press("c"); await p.waitForTimeout(ms(200));
      check(await p.$eval("#genesis .gx-menu", m => !m.hidden && m.querySelectorAll("[data-i]").length), `${tag}: chapter menu did not open`);
      await p.keyboard.press("Escape"); await p.waitForTimeout(ms(300));
      check(await p.$eval("#genesis .gx-menu", m => m.hidden), `${tag}: Esc did not close the menu`);
      check(!!(await p.$("#genesis[open]")), `${tag}: Esc on the menu closed the film`);
      // shortcuts
      await p.keyboard.press("?"); await p.waitForTimeout(ms(200));
      check(await p.$eval("#genesis .gx-help", m => !m.hidden), `${tag}: ? did not open the shortcuts`);
      await p.keyboard.press("Escape"); await p.waitForTimeout(ms(200));
      // a hidden tab pauses
      await p.evaluate(() => { document.querySelector("#genesis .gx-mode").click(); });
      await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
      await p.waitForTimeout(ms(200));
      check(await p.$eval("#genesis .gx-play", b => b.classList.contains("is-paused")), `${tag}: hidden tab did not pause`);
      await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => false }); document.dispatchEvent(new Event("visibilitychange")); });
      await p.waitForTimeout(ms(200));
      check(!(await p.$eval("#genesis .gx-play", b => b.classList.contains("is-paused"))), `${tag}: visible tab did not resume`);
      // a deep link while playing
      await p.evaluate(() => { location.hash = "genesis=lisa"; });
      await until(p, () => /LISA/.test(document.querySelector("#genesis .gx-name").textContent), null, 60000);
      check(/LISA/.test(await name(p)), `${tag}: #genesis=lisa did not reach LISA (${await name(p)})`);
      // Esc ends the film, the page is clean
      await p.keyboard.press("Escape");
      await until(p, () => !document.getElementById("genesis"), null, 20000);
      check(!(await p.$("#genesis")), `${tag}: Esc did not end the film`);
      check(!(await p.evaluate(() => document.documentElement.classList.contains("genesis-on"))), `${tag}: genesis-on left on <html>`);
      // the replay button
      const magic = await p.$(".genesis-magic");
      if (check(!!magic, `${tag}: no replay button`)) {
        await Promise.all([p.waitForNavigation({ timeout: ms(20000) }), magic.click()]);
        await p.waitForSelector("#genesis[open]", { timeout: ms(20000) }).catch(() => {});
        check(!!(await p.$("#genesis[open]")), `${tag}: replay did not open the film`);
        check(await p.evaluate(() => document.documentElement.getAttribute("data-theme")) === th, `${tag}: replay changed the theme`);
        await p.keyboard.press("Escape");
        await until(p, () => !document.getElementById("genesis"), null, 20000);
      }
    } catch (e) { fails.push(`${tag}: ${e.message.split("\n")[0]}`); }
    if (errs.length) fails.push(`${tag}: console: ${errs.slice(0, 3).join(" | ")}`);
    console.log(`${fails.some(f => f.startsWith(tag)) ? "FAIL" : "ok  "} ${tag}`);
    await ctx.close();
  }
  // a deep link from a fresh load
  { const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } }), p = await ctx.newPage();
    await p.goto(`${base}/#genesis=zipf`); await p.waitForSelector("#genesis[open]", { timeout: ms(20000) }).catch(() => {});
    await until(p, () => /Rank|Sıra|Rang/.test(document.querySelector("#genesis .gx-name")?.textContent || ""), null, 60000);
    console.log(check(/Rank|Sıra|Rang/.test(await name(p)), `deep link #genesis=zipf did not land (${await name(p)})`) ? "ok   deep link /#genesis=zipf" : "FAIL deep link");
    await ctx.close(); }
  for (const pg of OTHER) {
    const ctx = await browser.newContext(), p = await ctx.newPage(), errs = [];
    p.on("console", m => { if (m.type() === "error") errs.push(m.text()); }); p.on("pageerror", e => errs.push(String(e)));
    const r = await p.goto(base + pg); await p.waitForTimeout(ms(800));
    if (pg !== "/404.html") check(r && r.ok(), `${pg}: HTTP ${r && r.status()}`);
    check(!errs.length, `${pg}: console: ${errs.slice(0, 2).join(" | ")}`);
    await ctx.close();
  }
  await browser.close();
  if (fails.length) { console.log("\n" + fails.join("\n")); process.exit(1); }
  console.log("all checks passed");
})();
