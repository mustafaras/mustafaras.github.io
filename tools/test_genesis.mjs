/* Numerical checks for the opening film's statistics, run on the film's own functions.
   The pure functions (rng, kdeCore, iseCore, ripleyL, lisaFrom, olsSlope) are lifted from tools/genesis.src.js
   as text and run here, so the film and the test share one implementation; every check compares it with an
   analytic result or an independent computation. Also checks the city data files.
   node tools/test_genesis.mjs   → exit 1 on any failure */
import fs from "fs";
import path from "path";
import vm from "vm";
import { fileURLToPath } from "url";

const here = path.dirname(fileURLToPath(import.meta.url));
const src = fs.readFileSync(path.join(here, "genesis.src.js"), "utf8");
const grab = re => { const m = src.match(re); if (!m) throw new Error("not found: " + re); return m[0]; };
/* a function declaration up to its closing brace at column 0 */
const fn = name => grab(new RegExp(`^function ${name}\\([^]*?\\n}\\n`, "m"));
const ctx = { Math, Float32Array, Float64Array, Uint8Array, Int32Array, NaN, isNaN, Array };
vm.createContext(ctx);
vm.runInContext(`var LN, HXN, HYN, UW, UH;\n${grab(/^function rng\(s\).*$/m)}\n${fn("kdeCore")}\n${fn("iseCore")}\n${fn("ripleyL")}\n${fn("lisaFrom")}\n${grab(/^const olsSlope = .*$/m).replace(/^const /, "var ")}\n${grab(/^const tq975 = .*$/m).replace(/^const /, "var ")}\n${fn("olsFit")}\n${grab(/^const sph = .*$/m).replace(/^const /, "var ")}\n${fn("solveInv")}\n${fn("largestCluster")}`, ctx);
const { rng, kdeCore, iseCore, ripleyL, lisaFrom, olsSlope, olsFit, tq975, sph, solveInv, largestCluster } = ctx;

let fails = 0, n = 0;
const ok = (cond, what, detail = "") => { n++; if (!cond) { fails++; console.log(`FAIL ${what} ${detail}`); } else console.log(`ok   ${what}${detail ? " · " + detail : ""}`); };
const near = (a, b, tol) => Math.abs(a - b) <= tol;

/* OLS: an exact line comes back exactly */
{ const X = [0, 1, 2, 3, 4], [b, a] = olsSlope(X, X.map(x => 2.5 - 1.25 * x)); ok(near(b, -1.25, 1e-12) && near(a, 2.5, 1e-12), "olsSlope recovers an exact line", `b = ${b}, a = ${a}`); }

/* the t quantile and the slope's standard error (textbook values) */
{ ok(near(tq975(6), 2.4469, .03) && near(tq975(398), 1.9659, .001), "tq975: t(.975) for 6 and 398 df", `${tq975(6).toFixed(3)} · ${tq975(398).toFixed(4)}`);
  const X = [1, 2, 3, 4, 5], Y = [2.1, 3.9, 6.2, 7.8, 10.1], f = olsFit(X, Y);
  ok(near(f.b, 1.99, 1e-9) && near(f.se, 0.0597216, 1e-6), "olsFit: slope 1.99, SE 0.0597 (as numpy.polyfit)", `b = ${f.b.toFixed(4)}, SE = ${f.se.toFixed(5)}`); }

/* kriging: the spherical model's ends, and the inverse the kriging system uses */
{ const F = { a: .5, c0: .1, c: .9 }; ok(sph(0, F) === 0 && Math.abs(sph(.5, F) - 1) < 1e-12 && Math.abs(sph(2, F) - 1) < 1e-12 && sph(.25, F) > .1 && sph(.25, F) < 1, "sph: 0 at h = 0, the sill from h = a on");
  const A = [[4, 1, 2], [1, 5, 1], [2, 1, 6]], I = solveInv(A); let e = 0; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { let v = 0; for (let k = 0; k < 3; k++) v += A[i][k] * I[k][j]; e = Math.max(e, Math.abs(v - (i === j ? 1 : 0))); }
  ok(e < 1e-12, "solveInv: A·A⁻¹ = I", `max error ${e.toExponential(1)}`); }

/* percolation: the largest 4-connected cluster of a known pattern */
{ const W = 10, H = 6; Object.assign(ctx, { LN: W * H, HXN: W, HYN: H }); const cv = new Float32Array(W * H), lab = new Int32Array(W * H);
  for (let i = 0; i < 7; i++) cv[2 * W + i] = 1; cv[0] = cv[1] = 1; cv[W * 5 + 9] = 1;   /* a bar of 7, a pair, a single */
  const r = largestCluster(cv, .5, lab); ok(r.best === 7 && r.occ === 10, "largestCluster: bar of 7 among 10 occupied", `best ${r.best} · occupied ${r.occ}`); }

/* KDE: one point, full weight, is the unnormalised Gaussian exp(−d²/2h²); the maximum is 1 at the point */
{ const h = .1, XS = Float32Array.from([0, .1, .2]), YS = Float32Array.from([0]), r = kdeCore([[0, 0]], Float32Array.from([1]), h, XS, YS);
  ok(near(r.f[0], 1, 1e-6) && near(r.f[1], Math.exp(-.5), 1e-6) && near(r.f[2], Math.exp(-2), 1e-6), "kdeCore = Gaussian kernel for one point", [...r.f].map(v => v.toFixed(4)).join(" "));
  const r0 = kdeCore([[0, 0]], Float32Array.from([0]), h, XS, YS); ok(r0.f.every(v => v === 0), "kdeCore ignores zero-weight points"); }

/* ISE: points drawn from a known density; the error is positive and has an interior minimum in h */
{ const r = rng(7), P = []; while (P.length < 300) { const x = r() * 2 - 1, y = r() * 2 - 1; if (r() < Math.exp(-(x * x + y * y) / .18)) P.push([x, y]); }
  const G = [], g = 40, dA = (2 / g) ** 2; let Z = 0; for (let j = 0; j < g; j++) for (let i = 0; i < g; i++) { const x = (i + .5) / g * 2 - 1, y = (j + .5) / g * 2 - 1, p = Math.exp(-(x * x + y * y) / .18); G.push([x, y, p]); Z += p * dA; }
  const E = iseCore(P, G, Z, dA), k = E.reduce((b, e, i) => e[1] < E[b][1] ? i : b, 0);
  ok(E.length === 28 && E.every(e => e[1] > 0), "iseCore: 28 bandwidths, all errors positive");
  ok(k > 0 && k < 27, "iseCore: the optimal bandwidth is interior", `h_ISE = ${E[k][0].toFixed(3)}`); }

/* Ripley: complete spatial randomness gives L(r) ≈ r (away from the box edge); a clustered pattern lies above */
{ const r = rng(11), A = 4, P = Array.from({ length: 900 }, () => [r() * 2 - 1, r() * 2 - 1]), NB = 20, RMAX = .2, L = ripleyL(P, A, NB, RMAX);
  const dev = Math.max(...[...L].map((v, b) => Math.abs(v - (b + 1) / NB * RMAX) / ((b + 1) / NB * RMAX)).slice(4));
  /* without edge correction L is biased low by about the perimeter share; 12 % covers it at r ≤ 0.2 on a 2 × 2 box */
  ok(dev < .12, "ripleyL ≈ r under CSR (no edge correction)", `max relative deviation ${(dev * 100).toFixed(1)} %`);
  const C = []; for (let c = 0; c < 30; c++) { const cx = r() * 1.6 - .8, cy = r() * 1.6 - .8; for (let k = 0; k < 30; k++) C.push([cx + (r() - .5) * .08, cy + (r() - .5) * .08]); }
  const Lc = ripleyL(C, A, NB, RMAX); ok(Lc[4] - .05 > .05, "ripleyL: a clustered pattern lies above L = r", `L(0.05) − 0.05 = ${(Lc[4] - .05).toFixed(3)}`); }

/* LISA: a checkerboard is negatively autocorrelated (global I ≈ −1), a smooth gradient positively;
   p-values come from 99 permutations, so they lie in [0.01, 1] */
{ const W = 32, H = 20; Object.assign(ctx, { LN: W * H, HXN: W, HYN: H, UW: W, UH: H });
  const mk = f => { const d = new Float32Array(W * H), u = new Float32Array(W * H).fill(.5); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) d[j * W + i] = f(i, j); return [d, u, u]; };
  const chk = lisaFrom(...mk((i, j) => (i + j) % 2 ? 1 : -1)), grad = lisaFrom(...mk((i, j) => i / W + .2 * Math.sin(j)));
  ok(chk && chk.Ig < -.9, "lisaFrom: checkerboard global I ≈ −1", `I = ${chk && chk.Ig.toFixed(3)}`);
  ok(grad && grad.Ig > .5, "lisaFrom: smooth field global I > 0.5", `I = ${grad && grad.Ig.toFixed(3)}`);
  const ps = [...grad.p].filter(v => v < 1 || v === 1); ok(ps.every(v => v >= .01 - 1e-9 && v <= 1), "lisaFrom: p-values in [0.01, 1]");
  /* Gi*: a single hot block in a flat field is found hot; a checkerboard has no hot or cold spot */
  const blk = lisaFrom(...mk((i, j) => (i > 10 && i < 18 && j > 6 && j < 13 ? 5 : 0) + .01 * Math.sin(i * 7 + j * 3)));
  ok(blk.ghot > 20 && blk.gcold === 0, "lisaFrom: Gi* finds a hot block", `hot ${blk.ghot} · cold ${blk.gcold}`);
  ok(chk.ghot === 0 && chk.gcold === 0, "lisaFrom: Gi* finds no spot in a checkerboard", `hot ${chk.ghot} · cold ${chk.gcold}`); }

/* the city files: shapes, totals, and the D₀ and ζ the README states */
for (const [key, D0, Z] of [["ankara", 1.69, 1.05], ["izmir", 1.72, 1.03]]) {
  const f = path.join(here, "data", key + ".json"); if (!fs.existsSync(f)) { console.log(`skip ${key}: no data file`); continue; }
  const c = JSON.parse(fs.readFileSync(f, "utf8")), N = c.nx * c.ny;
  ok(c.area.length === N && c.crank.length === N && (!c.count || c.count.length === N), `${key}: grids are ${c.nx}×${c.ny}`);
  if (c.count) ok(c.count.reduce((a, v) => a + v, 0) === c.n, `${key}: building counts sum to n`, `${c.n}`);
  ok(c.pts.length === 140 && c.pts.every(([u, v]) => u >= 0 && u <= 1 && v >= 0 && v <= 1), `${key}: 140 points inside the box`);
  ok(c.zipf.every((v, i) => !i || v <= c.zipf[i - 1]), `${key}: cluster sizes ranked`);
  const [d] = olsSlope(c.box.map(e => Math.log(1 / e[0])), c.box.map(e => Math.log(e[1]))), [z] = olsSlope(c.zipf.map((_, r) => Math.log(r + 1)), c.zipf.map(v => Math.log(v)));
  ok(near(d, D0, .005), `${key}: D₀ = ${D0}`, `${d.toFixed(3)}`); ok(near(-z, Z, .005), `${key}: ζ = ${Z}`, `${(-z).toFixed(3)}`);
}

console.log(`\n${n - fails}/${n} checks passed`);
process.exit(fails ? 1 : 0);
