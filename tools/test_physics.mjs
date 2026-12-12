import assert from "node:assert/strict";
import { fields, marker } from "../assets/js/physics.mjs";
import { passages } from "../assets/js/hero-math.mjs";

function near(actual, expected, tolerance = 1e-8) {
  assert.ok(Math.abs(actual - expected) < tolerance, `${actual} ≠ ${expected}`);
}
assert.deepEqual(Object.keys(fields).sort(), Object.keys(passages).sort());
for (const [id, field] of Object.entries(fields)) {
  for (const age of [0, 5.5, 9, 12, 14, 18]) {
    const surface = field(age);
    for (const u of [-.24, 0, .25, .5, .75, 1, 1.24]) {
      for (const v of [-16, 0, 16]) assert.ok(surface(u, v).every(Number.isFinite), id);
    }
    const [x, y] = marker(id, age);
    assert.ok(x >= 0 && x <= 1 && y >= 0 && y <= 1, id);
  }
}

const strip = fields.mobius(7);
strip(0, 8).forEach((x,i) => near(x, strip(1, -8)[i]));
const length = f => Math.hypot(...f(.4 + 1e-6,4).map((x,i) => (x - f(.4 - 1e-6,4)[i]) / 2e-6));
near(length(fields.minimal(0)), length(fields.minimal(18)), 1e-6);
for (const age of [2, 9, 15]) {
  near(fields.drum(age)(.5,16)[1], 16);
  near(fields.string(age)(1,0)[1], 16);
  const [u] = marker("soliton",age);
  near(fields.soliton(age)(u,0)[1], 21 - 17*.9);
  const [sigma] = marker("heat",age);
  const heat = fields.heat(age);
  near((21 - heat(sigma,0)[1]) / (21 - heat(.5,0)[1]), Math.exp(-.5));
}
const orbit = fields.kepler();
for (const u of [.04,.2,.5,.8]) {
  const E = Math.acos((orbit(u,0)[0] - 24)/16);
  near(E - .62*Math.sin(E), 2*Math.PI*Math.min(u,1-u));
}
for (const u of [0,.1,.3,.7]) {
  const [,y,z] = fields.light(16)(u,0);
  near(Math.hypot(y-16,z),8);
}
