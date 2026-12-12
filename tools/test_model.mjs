import assert from "node:assert/strict";
import { defaults, advance, start, limit } from "../assets/js/model.mjs";
const s = defaults();
const run = state => {
  let u = start();
  for (let i = 0; i < state.step; i++) u = advance(u, state);
  return u;
};
const baseline = run({ ...s, step: limit });
const replay = run({ ...defaults(), step: limit });
assert.ok(baseline.every((v, i) => v - replay[i] === 0));
for (let i = 0; i < 4; i++) {
  const p = s.p.slice();
  p[i] = 0;
  const enabled = "1111".split("");
  enabled[i] = "0";
  assert.deepEqual(run({ ...s, p, step: 90 }), run({ ...s, enabled: enabled.join(""), step: 90 }));
}
const diffusion = { ...s, enabled: "1000" };
const corner = start().fill(0);
corner[0] = 1;
const spread = advance(corner, diffusion);
assert.equal(spread.filter(v => v > 0).length, 3);
assert.ok(Math.abs(spread.reduce((a, b) => a + b) - 1) < 1e-12);
assert.deepEqual(advance(corner.fill(1), diffusion), corner);
assert.throws(() => advance(corner.fill(NaN), s));
for (let mask = 0; mask < 16; mask++) run({ p: [60, 60, 60, 60], enabled: mask.toString(2).padStart(4, "0"), step: limit });
