import { A, B, W, origin, pole, barrierX } from "./field.mjs";
import frames from "./plates.mjs";
import { chapters } from "./chapters.mjs";
import { marker } from "./physics.mjs";

export function ease(a, b, x) {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
}
const { sin, cos, exp, PI, hypot } = Math;
const mix = (a, b, u) => a + (b - a) * u;
const point = (a, b, u) => a.map((v, i) => mix(v, b[i], u));

function trajectory(x, rossler = false) {
  let p = [x, 1, 1];
  const rate = rossler ? ([x,y,z]) => [-y-z, x+.2*y, .2+z*(x-5.7)] :
    ([x, y, z]) => [10 * (y - x), x * (28 - z) - y, x * y - 8 * z / 3];
  return Array.from({ length: rossler ? 8001 : 4001 }, () => {
    const k = rate(p), mid = rate(p.map((v, i) => v + 0.005 * k[i]));
    p = p.map((v, i) => v + 0.01 * mid[i]);
    return rossler ? [22 + 1.65*p[0], 16 - 1.22*p[1], .44*p[2]] :
      [23 + p[0], 30 - p[2] * 0.57, p[1] * .28];
  });
}
const orbits = [trajectory(1), trajectory(1.0001)];
const spiral = trajectory(1, true);
function sample(orbit, t) {
  const k = Math.floor(t);
  return point(orbit[k], orbit[k+1] || orbit[k], t - k);
}
const ridge = (x, y) => 7 * exp(-((x - 13) ** 2 / 65 + (Math.abs(y - 16) - 8) ** 2 / 28))
  + 3 * A(x, y) + 0.55 * sin(x * 0.5 + y * 0.2) * sin(y * 0.7);
const ground = Array.from({ length: 81 }, (_, j) =>
  Array.from({ length: 97 }, (_, i) => [i / 2, j * 0.4, ridge(i / 2, j * 0.4)]));
const modelStep = age => Math.round(320 * ease(2, 16, age));

function terrain(x, y, plan, z = ridge(x, y)) {
  return [x + (1 - plan) * (16 - y) * 0.24 + 0.64 * sin(y / 4),
    16 + (y - 16) * (0.54 + 0.4 * plan) + (1 - plan) * (2 - z + (x - 24) * 0.1) + sin(x / 5), z * (1 - plan)];
}

// Shared material coordinates for the WebGL membrane and the engraved traces.
function surface(i, age, scroll) {
  if (chapters[i].field) return chapters[i].field(age);
  const tilt = ease(1, 13, age);
  const plan = Math.max(scroll, ease(5, 8, age));
  const orbital = ease(10, 15, age);
  const spiralMix = ease(12, 16, age);
  return (u, v) => {
    const x = 48 * u, a = 2 * PI * u;
    if (!i) return terrain(x, 16 + v, plan);
    if (i === 1) {
      const y = 16 + v + 2.6 * sin(a + age * 0.42);
      const r = hypot(x - 12, y - 9), s = hypot(x - 12, y - 23);
      const amplitude = cos(0.53 * (r - s) - age * 0.54);
      const z = 3 * amplitude * sin(0.53 * (r + s) - age * 1.18);
      const theta = a + v * .018;
      const rOrbital = (17 + .24 * v) * Math.abs(sin(2 * theta));
      return [mix(x, 24 + rOrbital*cos(theta), orbital),
        mix(y * 0.76 + 3.84 - z * 0.58, 16 + .82*rOrbital*sin(theta), orbital),
        mix(z, v*.38 + 4*cos(2*theta), orbital), mix(amplitude * amplitude, 1, orbital)];
    }
    if (i === 2) {
      const wall = 4 * sin(x / 5 + age * 0.25);
      return [x, 16 + wall + v * 0.74, 4 * Math.tanh(v * 0.48)];
    }
    if (i === 3) {
      const well = 14 / (1 + ((x - 24) ** 2 + v*v) / 44);
      return [x, 10 + (0.16 + 0.32 * tilt) * v + well, v * 0.55 - well];
    }
    if (i === 4) {
      // Two halves of the sheet follow the two solutions. Their shared
      // boundary thins as the trajectories separate, not an imposed split.
      const j = ease(-.03, 1.03, u);
      const p = sample(orbits[v < 0 ? 0 : 1], 2100 + 920 * j);
      const [px,py,pz] = spiralMix ? point(p, sample(spiral, 5600 + 2300*j), spiralMix) : p;
      return [px + v * .11*cos(5*a), py + v * .1*sin(5*a), pz + v * .23, .62];
    }
    // Enter and leave along a common tangent instead of folding the ends
    // of a closed knot back over the incoming and outgoing sheet.
    const angle = a - PI / 4;
    const r = 13 + 4 * cos(3*angle) + v * 0.24;
    const knot = tilt * ease(-.045,.16,u) * (1 - ease(.84,1.045,u));
    return [mix(x, 24 + r * cos(2*angle), knot),
      mix(16 + v * 0.8 + 4 * sin(a + age * 0.3), 16 + r * sin(2*angle) * 0.61 + 4 * sin(3*angle) + v * 0.12, knot),
      mix(4 * cos(a), 7 * sin(3*angle), knot) + v * 0.15];
  };
}

export function engraving(canvas) {
  const ctx = canvas.getContext("2d");
  let ink, copper, scale;
  function resize() {
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    scale = Math.min(canvas.width / 50, canvas.height / 34);
    ctx.setTransform(scale, 0, 0, scale, canvas.width / 2 - 24 * scale, canvas.height / 2 - 16 * scale);
    const css = getComputedStyle(canvas);
    ink = css.color;
    copper = css.getPropertyValue("--copper");
  }
  function line(points, color, alpha, width = 0.12, fill = false) {
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = ctx.fillStyle = color;
    ctx.lineWidth = width;
    if (fill) ctx.fill();
    else ctx.stroke();
  }
  function dot([x, y], radius, color, alpha) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * PI);
    ctx.fill();
  }
  function city(age, scroll, weight, low) {
    const plan = Math.max(scroll, ease(5, 8, age));
    const pull = ease(8, 12, age);
    const project = (x, y, z) => terrain(x, y, plan, z);
    for (let j = 0; j < ground.length; j += low ? 2 : 1) {
      const row = ground[j];
      line(row.map(v => project(...v)), ink, weight * (j % 5 ? 0.28 : 0.64) * (1 - 0.76 * plan), j % 5 ? 0.085 : 0.14);
    }
    for (let i = 2; i < 96; i += 4) line(ground.map(row => project(...row[i])), ink, weight * (0.11 + 0.12 * plan), 0.09);
    for (let y = 7; y <= 25; y += 0.54) {
      const x = barrierX(y);
      line([project(x - 1, y), project(x + 1, y - 0.5)], age >= 5 && age < 8 ? copper : ink, weight * B(x, y) * 0.84, 0.2);
    }
    const frame = modelStep(age) / 80;
    const k = Math.min(3, Math.floor(frame));
    if (plan) for (let j = 0; j < frames[k].length; j++) {
      const x = j % (W / 2) * 2, y = Math.floor(j / (W / 2)) * 2;
      const v = mix(frames[k][j], frames[k + 1][j], frame - k) / 1000;
      if (x === 0 || y === 0 || v < 0.04) continue;
      const r = (0.74 + 0.08 * sin(x + 2*y)) * plan * ease(0.04, 0.52, v);
      const block = [[-r,-r],[r,-r],[r,r],[-r,r],[-r,-r]].map(([dx, dy]) => project(x + dx, y + dy));
      line(block, age > 13 && v < 0.5 ? copper : ink, weight * plan * (0.08 + 0.35 * v), 0, true);
      line(block, ink, weight * plan * 0.56);
    }
    const travel = ease(2, 5, age);
    const start = project(...origin);
    if (age > 2 && age < 5) {
      const radius = 8 * travel;
      line(Array.from({length: 65}, (_, i) => project(origin[0] + radius * cos(i * PI / 32), origin[1] + radius * sin(i * PI / 32))), copper, weight * sin(PI * travel) * 0.68);
    }
    let tip = start;
    for (const side of [1, -1]) {
      const path = [start];
      for (let i = 1; i <= 80; i++) {
        const u = i * travel / 80;
        const bend = ease(0.16, 0.62, u);
        // The gradient of the radial potential A points toward its pole.
        const a = point([origin[0] + 18 * u, origin[1] + side * 9 * bend], pole, side < 0 ? pull * ease(0.8, 1, u) : 0);
        path.push(project(...a));
      }
      line(path, copper, weight * (side < 0 ? 1 : 0.68), side < 0 ? 0.34 : 0.22);
      tip = path.at(-1);
    }
    return tip;
  }
  function draw(i, age, weight, scroll, low, path) {
    if (!i) return city(age, scroll, weight, low);
    if (i === 4) {
      const n = 100 + Math.floor(3900 * ease(0, 18, age));
      orbits.forEach((o, j) => line(o.slice(Math.max(0, n - 980), n + 1), j ? copper : ink, weight * 0.84, 0.15));
      return orbits[1][n];
    }
    if (i === 1) {
      for (let v = -13; v <= 13; v += low ? 1 : 0.65) for (let x = 1; x < 47; x += low ? 1 : 0.65) {
        const p = path(x / 48, v);
        dot(p, low ? 0.28 : 0.18, p[3] > 0.9 ? copper : ink, weight * p[3] ** 2);
      }
      // Follow one constructive fringe without switching orders at phase wrap.
      const x = 12 + 18 * sin(age * PI / 18);
      const d = (age * 1.08 - 2 * PI) / 1.06;
      return path(x / 48, d / 2 * Math.sqrt(1 + (x - 12) ** 2 / (49 - d*d / 4)) - 2.6 * sin(x * PI / 24 + age * 0.42));
    }
    if (i === 2) {
      const gap = 4.8 - 2.9 * ease(0, 9, age);
      for (let x = 2; x < 47; x += gap) for (let v = gap / 2; v < 14; v += gap) for (const sign of [-1, 1]) {
        const [,y] = path(x / 48, sign * v);
        const d = -sign * gap * 0.26;
        line([[x,y+d],[x,y-d],[x-0.4*d,y-0.5*d]], d > 0 ? ink : copper, weight * 0.84, 0.17);
      }
      const x = 24 + 20 * sin(age * 0.3);
      return path(x / 48, 0);
    }
    return path((1 - cos(age * PI / 9)) / 2, 1);
  }
  return { resize, paint(from, to, age, blend, scroll, low, clock = 0, fallback = true) {
    // Bring the local drawing to rest at both ends of the handoff.
    const local = chapters[from].field ? age : age < 1 ? age * age * (2 - age) :
      age > 17 ? 18 - (18 - age) ** 2 * (age - 16) : age;
    const source = surface(from, local, scroll);
    const dest = blend ? surface(to, 0, scroll) : source;
    const path = blend ? (u,v) => {
      const a = source(u,v), b = dest(u,v);
      const t = ease(0, 1, blend + (0.5 - u) * blend * (1 - blend));
      return [mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t),mix(a[3] ?? 1,b[3] ?? 1,t)];
    } : source;
    const weight = i => (from === i ? 1 - blend : 0) + (to === i ? blend : 0);
    path.urban = weight(0);
    path.spin = weight(2);
    path.study = mix(chapters[from].field ? 1 : 0, chapters[to].field ? 1 : 0, blend);
    path.chaos = weight(4) * (from === 4 ? 1 - ease(12,16,local) : 1);
    path.cityAge = from === 0 ? local : 0;
    path.spinAge = from === 2 ? local : 0;
    path.plan = Math.max(scroll, ease(5,8,path.cityAge));
    const f = modelStep(path.cityAge) / 80, k = Math.min(3, Math.floor(f));
    path.density = i => mix(frames[k][i], frames[k+1][i], f-k) / 1000;
    path.spark = (4 * blend * (1 - blend)) ** 5;
    const travel = ease(2,5,path.cityAge), pull = ease(8,12,path.cityAge);
    path.tracer = point([.5 + .43 * sin(clock * .45), .5 + .23 * sin(clock * .73)],
      [(13 + 18 * travel + 3 * pull) / 48, .5 - (9 * ease(.16,.62,travel) - 3 * pull) / 32], path.urban);
    if (path.study) {
      const start = chapters[from].field ? marker(chapters[from].id, local) : path.tracer;
      const end = chapters[to].field ? marker(chapters[to].id, 0) : path.tracer;
      path.tracer = point(start, end, blend);
    }
    if (!fallback) return path;
    ctx.clearRect(-100, -100, 250, 250);
    const a = draw(from, local, (1 - blend) ** 2, scroll, low, source);
    const b = blend ? draw(to, 0, blend ** 2, scroll, low, dest) : a;
    const tip = path.study ? path(path.tracer[0], 32 * (path.tracer[1] - .5)) : point(a.slice(0,2), b, blend);
    const strength = mix(from ? 1 : 0, to ? 1 : 0, blend);
    if (strength) for (let v = -14; v <= 14; v += low ? 2 : 1) {
      const trace = Array.from({length: 145}, (_, j) => path(j / 144, v));
      line(trace, v === 0 ? copper : ink, strength * (v === 0 ? 0.98 : 0.25), v ? 0.08 : 0.21);
    }
    const pulse = 4 * blend * (1 - blend);
    if (pulse) {
      const p = path(blend, 0);
      tip[0] = mix(tip[0], p[0], pulse);
      tip[1] = mix(tip[1], p[1], pulse);
      for (let j = 0; j < 8; j++) {
        const angle = j * PI / 4 + blend;
        const ray = r => [tip[0] + r * cos(angle), tip[1] + r * sin(angle)];
        line([ray(0.7), ray(0.7 + pulse ** 4 * (j % 2 ? 1.1 : 2.6))], copper, pulse ** 3, 0.16);
      }
    }
    dot(tip, 1.18, copper, 0.21);
    dot(tip, 0.57, copper, 1);
    dot(tip, 0.2, ink, 1);
    return path;
  }};
}
