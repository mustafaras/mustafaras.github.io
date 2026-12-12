import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js";

const TAU = Math.PI * 2;
const HOLD = 18;
const DISSOLVE = 6;
// Wide and compact leads, then three pairs of related equations.
const equations = [
  ["iℏ ∂ψ/∂t = −(ℏ²/2m) ∇²ψ + Vψ", "iℏ ∂ₜψ = Ĥψ",
    "ψ = ψ₁ + ψ₂", "ρ = |ψ|²", "p = ℏk", "E = ℏω", "λ = h/p", "Δx Δp ≥ ℏ/2"],
  ["H = −J ∑⟨ᵢⱼ⟩ sᵢ sⱼ − h ∑ᵢ sᵢ", "sᵢ ∈ {−1, +1}",
    "β = 1/(kT)", "Z = ∑ᵢ exp(−βEᵢ)", "Pᵢ = exp(−βEᵢ)/Z", "F = −kT ln Z", "F = U − TS", "S = −k ∑ᵢ Pᵢ ln Pᵢ"],
  ["G_{μν} + Λg_{μν} = (8πG/c⁴) T_{μν}", "G_{μν} = κT_{μν}",
    "rₛ = 2GM/c²", "f = 1 − rₛ/r", "gₜₜ = −c² f", "gᵣᵣ = 1/f", "dτ = √f dt", "z = 1/√f − 1"],
  ["ẋ = σ(y − x),   ẏ = x(ρ − z) − y,   ż = xy − βz", "ẋ = σ(y − x)",
    "σ = 10", "ρ = 28", "β = 8/3", "∇·F = −σ − 1 − β", "δ(t) ≈ δ₀ exp(λ₁t)", "λ₁ > 0"],
  ["∂ₜv + (v·∇)v = −∇p/ρ + ν∇²v", "∇·v = 0",
    "ν = μ/ρ", "Re = UL/ν", "ω = ∇ × v", "Γ = ∮ v·dℓ", "Γ = ∫ ω·dS", "∇·ω = 0"],
  ["∂u/∂t = D∇²u + ru(1−u) − β∇·(u∇A(x,y)) − λB(x,y)u", "∂ₜu = D∇²u",
    "J = −D∇u", "∂ₜu + ∇·J = 0", "L = D − A", "∑ⱼ Lᵢⱼ = 0", "N(ε) ∝ ε⁻ᴰ", "log N ≈ −D log ε + C"]
];
const controls = {
  tr: ["Kuantum", "Spin ağı", "Uzay-zaman", "Kaos", "Akışkanlar", "Kent dokusu", "Sonraki sahne", "Duraklat", "Oynat"],
  en: ["Quantum", "Spin lattice", "Spacetime", "Chaos", "Fluid flow", "Urban fabric", "Next scene", "Pause", "Play"],
  de: ["Quanten", "Spingitter", "Raumzeit", "Chaos", "Strömung", "Stadtgefüge", "Nächste Szene", "Pause", "Abspielen"]
};

function themeColor(name, fallback) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
}

function makeLoop(points, material) {
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  return new THREE.LineLoop(geometry, material);
}

function makeFrameFill(phase) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uInk: { value: new THREE.Color("#eceae5") },
      uSignal: { value: new THREE.Color("#ff6b35") },
      uTime: { value: 0 },
      uPhase: { value: phase }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uInk;
      uniform vec3 uSignal;
      uniform float uTime;
      uniform float uPhase;
      varying vec2 vUv;
      void main() {
        vec2 p = (vUv - 0.5) * vec2(1.0, 0.86);
        float radial = exp(-dot(p, p) * 7.0);
        float wave = 0.5 + 0.5 * sin((vUv.x * 0.7 + vUv.y + uTime * 0.04 + uPhase) * 6.28318);
        float edge = smoothstep(0.0, 0.14, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)));
        float alpha = (0.018 + radial * 0.065 + wave * 0.035) * edge;
        vec3 color = mix(uInk, uSignal, 0.24 + wave * 0.52);
        gl_FragColor = vec4(color, alpha);
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false
  });
}

// Particles travel along a spline in screen space. The transverse wave folds
// the sheet in depth, concentrating light where it turns edge-on.
function makeCurrent() {
  const geometry = new THREE.BufferGeometry();
  const seeds = new Float32Array(42000 * 3);
  for (let i = 0; i < seeds.length / 3; i++) {
    seeds[i * 3] = (i * 0.618033989) % 1;
    seeds[i * 3 + 1] = (i * 0.414213562) % 1;
    seeds[i * 3 + 2] = (i * 0.732050808) % 1;
  }
  geometry.setAttribute("position", new THREE.BufferAttribute(seeds, 3));
  const material = new THREE.ShaderMaterial({
    uniforms: {
      clock: { value: 0 },
      weights: { value: new THREE.Vector3() },
      fields: { value: new THREE.Vector3() },
      viewport: { value: new THREE.Vector2() },
      center: { value: new THREE.Vector2() },
      halfSize: { value: new THREE.Vector2() },
      copyEdge: { value: 0 },
      cursor: { value: new THREE.Vector2() },
      ink: { value: new THREE.Color() },
      signal: { value: new THREE.Color() },
      dpr: { value: 1 },
      compact: { value: false }
    },
    vertexShader: `
      uniform float clock, dpr, copyEdge;
      uniform vec3 weights, fields;
      uniform vec2 viewport, center, halfSize, cursor;
      uniform bool compact;
      varying float intensity, heat;
      vec2 curve(vec2 a, vec2 b, vec2 c, vec2 d, float t) {
        float s = 1.0 - t;
        return s*s*s*a + 3.0*s*t*(s*b + t*c) + t*t*t*d;
      }
      void main() {
        float u = fract(position.x + clock * (0.048 + 0.012 * position.y));
        float v = 2.0 * position.y - 1.0;
        float grain = position.z - 0.5;
        vec2 anchor = center + halfSize * vec2(compact ? 1.22 : -1.29, 0.0);
        vec2 start = compact ? vec2(-60.0, center.y + halfSize.y * 1.18)
                             : vec2(-80.0, viewport.y * 0.92);
        vec2 end = compact ? vec2(-60.0, center.y - halfSize.y * 1.2)
                           : vec2(viewport.x + 100.0, center.y - halfSize.y * 0.84);
        vec2 p;
        if (u < 0.5) {
          p = curve(start, vec2(anchor.x * 0.58, start.y + 10.0),
                    anchor + vec2(0.0, halfSize.y * 1.65), anchor, 2.0 * u);
        } else {
          p = curve(anchor, anchor - vec2(0.0, halfSize.y * 1.65),
                    vec2(mix(anchor.x, end.x, 0.48), end.y - halfSize.y * 0.38), end, 2.0 * u - 1.0);
        }
        float twist = 16.0 * u - clock * 0.87 + 1.8 * v;
        float wave = sin(27.0 * u + clock * 0.72 + v * 2.4);
        float z = v * sin(twist) + 0.25 * wave;
        float spread = v * cos(twist) + 0.28 * wave + grain * (0.06 + 0.42 * pow(abs(v), 4.0));
        float angle = 3.14159 * (compact ? -u : u);
        vec2 normal = vec2(sin(angle), cos(angle));
        float amplitude = min(halfSize.x * 0.63, halfSize.y * 0.55);
        p += normal * amplitude * (spread + 0.18 * sin(13.0 * u + clock));
        float pulse = pow(max(0.0, cos(18.85 * u - clock * 1.7)), 12.0);
        heat = clamp(0.12 + 0.65 * pulse + 0.24 * z + 0.18 * grain, 0.0, 1.0);
        intensity = (0.46 + 0.22 * z + 0.26 * pulse) * (1.0 - smoothstep(0.72, 1.0, abs(v)));

        // Two coherent sources: square the amplitude, not the phase.
        vec2 q = (p - anchor) / amplitude;
        float phase = 11.0 * (length(q - vec2(0.0, 0.86)) - length(q + vec2(0.0, 0.86))) - clock * 1.8;
        float fringe = 0.5 + 0.5 * cos(phase);
        intensity *= 0.16 + 1.45 * fringe;
        heat = mix(heat, fringe, 0.58);

        // A common lattice becomes spin domains and then a stepped city.
        vec2 grid = compact ? vec2(23.0, 19.0) : vec2(52.0, 32.0);
        vec2 cell = floor(position.xy * grid);
        vec2 local = fract(position.xy * grid) - 0.5;
        vec2 uv = (cell + 0.5) / grid - 0.5;
        float noise = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
        vec2 size = compact ? vec2(viewport.x, halfSize.y * 2.5) : vec2(viewport.x * 0.8, viewport.y * 1.15);
        vec2 origin = compact ? vec2(viewport.x * 0.5, center.y) : vec2(viewport.x * 0.7, viewport.y * 0.57);
        float order = sin(uv.x * 21.0 + clock * 0.57) + cos(uv.y * 17.0 - clock * 0.85)
                    + sin(13.0 * (uv.x + uv.y) + clock) + (noise - 0.5) * (1.4 + sin(clock));
        float spin = tanh(4.0 * order);
        vec2 site = origin + size * (uv + vec2(local.x * 0.19, local.y * 0.68) / grid);
        site.x += 0.14 * (site.y - origin.y) + local.y * spin * size.x / grid.x * 0.54;
        site.y += amplitude * 0.18 * spin;
        vec2 wavePosition = p;
        heat = mix(heat, 0.5 + 0.5 * spin, weights.y);
        intensity = mix(intensity, 0.22 + 0.42 * abs(spin), weights.y);

        vec2 streets = compact ? vec2(11.0, 9.0) : vec2(24.0, 16.0);
        vec2 lot = floor(position.xy * streets);
        vec2 offset = fract(position.xy * streets) - 0.5;
        vec2 district = (lot + 0.5) / streets - 0.5;
        float density = fract(sin(dot(lot, vec2(27.31, 51.72))) * 15317.3);
        float core = exp(-24.0 * dot(district, district));
        float height = (0.25 + core) * (0.16 + 0.84 * density) * (0.83 + 0.17 * sin(clock + district.x * 16.0));
        bool road = position.z < 0.36;
        bool wall = position.z > 0.72;
        if (road) {
          if (position.z < 0.18) offset.x = -0.5;
          else offset.y = -0.5;
        } else {
          offset *= 0.68;
          if (wall) offset = sign(offset) * 0.34;
          else if (position.z < 0.54) offset.x = sign(offset.x) * 0.34;
          else offset.y = sign(offset.y) * 0.34;
        }
        vec2 block = district + offset / streets;
        float roof = road ? 0.0 : (wall ? (position.z - 0.72) / 0.28 : 1.0);
        vec2 city = origin + size * vec2(block.x - 0.45 * block.y, block.y * 0.82 + block.x * 0.32);
        city.y -= height * roof * amplitude * 1.2;
        city.x += cursor.x * roof * height * amplitude * 0.4;
        vec2 polar = vec2(cos(6.283185 * position.x), sin(6.283185 * position.x));
        float r = sqrt(position.y);
        vec2 well = anchor + amplitude * vec2(2.4 * r * polar.x, 1.3 * r * polar.y + 0.22 / (0.12 + r));
        float orbit = position.x * 6.283185 + clock * 0.24;
        vec2 knot = anchor + amplitude * vec2(1.34 * sin(orbit), 0.98 * sin(2.0 * orbit + grain * 0.7));
        vec2 vortex = anchor + amplitude * vec2(0.96 * cos(twist) * r, 3.6 * (u - 0.5) + 0.38 * sin(twist) * r);
        p = weights.x * wavePosition + weights.y * site + weights.z * city
          + fields.x * well + fields.y * knot + fields.z * vortex;
        float traffic = pow(max(0.0, cos(31.0 * (block.x + block.y) - clock * 2.4)), 14.0);
        heat = mix(heat, road ? 0.06 : 0.52 + 0.45 * roof, weights.z);
        intensity = mix(intensity, road ? 0.48 + traffic : 0.16 + height * 0.42 + 0.16 * roof, weights.z);
        intensity *= 1.0 - 0.78 * (1.0 - dot(weights, weights) - dot(fields, fields));
        p += cursor * amplitude * (0.34 + 0.27 * z);
        if (compact) {
          intensity *= 1.0 - 0.76 * smoothstep(center.x + halfSize.x, center.x + halfSize.x * 1.48, p.x);
        } else {
          float clear = max(smoothstep(copyEdge - 36.0, copyEdge + 36.0, p.x),
                            smoothstep(0.68, 0.81, p.y / viewport.y));
          clear = max(clear, smoothstep(0.36, 0.47, p.x / viewport.x) * (1.0 - smoothstep(0.24, 0.42, p.y / viewport.y)));
          intensity *= mix(0.06, 1.0, clear);
          intensity *= mix(0.16, 0.48, weights.x) + mix(0.84, 0.52, weights.x) * smoothstep(0.32, 0.48, p.x / viewport.x);
        }
        intensity *= 0.43;
        gl_PointSize = max(1.0, dpr * (3.0 + weights.x * (z * 0.85 + pulse * 1.9 + (grain > 0.48 ? 5.0 : 0.0))));
        gl_Position = vec4((p / viewport * 2.0 - 1.0) * vec2(1.0, -1.0), z * 0.1, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 ink, signal;
      varying float intensity, heat;
      void main() {
        float r = length(gl_PointCoord - 0.5);
        float light = exp(-36.0 * r * r) + 0.12 * exp(-12.0 * r * r);
        gl_FragColor = vec4(mix(signal, ink, heat), intensity * light);
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthTest: false,
    depthWrite: false
  });
  const current = new THREE.Points(geometry, material);
  current.frustumCulled = false;
  current.renderOrder = 1;
  return current;
}

// Transport a local frame along the sweep only on resize. The GPU folds the
// two sheets around that frame without rebuilding their triangles each frame.
function makeRibbons(flow) {
  const steps = 256;
  const across = 16;
  const geometry = new THREE.PlaneGeometry(1, 1, steps, across);
  const { position, normal } = geometry.attributes;
  const binormal = new THREE.BufferAttribute(new Float32Array(position.count * 3), 3);
  geometry.setAttribute("binormal", binormal);
  const material = new THREE.ShaderMaterial({
    uniforms: { ...flow, radius: { value: 1 } },
    vertexShader: `
      attribute vec3 binormal;
      uniform vec3 weights, fields;
      uniform vec2 cursor;
      uniform float clock, radius;
      varying vec3 eye;
      varying vec2 ribbonUV;
      varying float side;
      void main() {
        float u = uv.x;
        float v = uv.y * 2.0 - 1.0;
        side = float(gl_InstanceID) * 2.0 - 1.0;
        float phase = u * 21.0 - clock * 0.65;
        float beat = sin(phase * 0.57 + clock * 0.23);
        float turn = phase + 0.7 * beat + cursor.x;
        // Paired helices, a folded domain wall, then channels splitting at nodes.
        vec2 helix = (side * 0.55 + v * 0.42) * vec2(cos(turn), sin(turn));
        helix += 0.28 * vec2(sin(phase + v), cos(phase - v));
        float wall = tanh(2.1 * sin(phase * 0.68 + 1.3 * v));
        vec2 domains = vec2(v * 0.71 + side * 0.22, wall * 0.8 + side * 0.34);
        float fork = pow(abs(sin(phase * 0.48)), 1.6);
        vec2 channels = vec2(side * fork * 0.88 + v * (0.44 - 0.18 * fork),
                             side * 0.46 * sin(phase) + v * beat);
        vec2 gravity = vec2(v * 0.88, side * 0.3 - 0.88 / (1.0 + 9.0 * v * v) + 0.42 * beat);
        vec2 chaos = vec2(side * sin(turn) + v * 0.38, sin(2.0 * turn + v) * 0.68);
        float curl = turn * 1.45 + v * 2.6;
        vec2 vortex = side * (0.63 + 0.26 * v) * vec2(cos(curl), sin(curl));
        vec2 crossSection = weights.x * helix + weights.y * domains + weights.z * channels
          + fields.x * gravity + fields.y * chaos + fields.z * vortex;
        crossSection.x += 0.17 * beat + 0.32 * cursor.y;
        crossSection.y += 0.24 * sin(phase + v * 2.0);
        vec3 point = position + radius * (normal * crossSection.x + binormal * crossSection.y);
        point.xy += cursor * radius * (0.23 + 0.22 * crossSection.y);
        eye = (modelViewMatrix * vec4(point, 1.0)).xyz;
        ribbonUV = uv;
        gl_Position = projectionMatrix * vec4(eye, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 ink, signal;
      uniform float clock, copyEdge, dpr;
      uniform bool compact;
      uniform vec2 viewport, center, halfSize;
      varying vec3 eye;
      varying vec2 ribbonUV;
      varying float side;
      void main() {
        vec3 n = normalize(cross(dFdx(eye), dFdy(eye)));
        vec3 view = normalize(-eye);
        vec3 light = normalize(vec3(-0.48, 0.8, 0.42));
        float rim = pow(1.0 - abs(dot(n, view)), 2.0);
        float specular = pow(abs(dot(n, normalize(view + light))), 22.0);
        float diffuse = abs(dot(n, light));
        float u = ribbonUV.x, v = ribbonUV.y;
        float stripe = v * 31.0;
        float width = max(fwidth(stripe), 0.001);
        float thread = 1.0 - smoothstep(0.0, width, abs(fract(stripe + 0.5) - 0.5));
        thread *= 1.0 - smoothstep(0.5, 1.25, width);
        float edge = 1.0 - smoothstep(0.0, max(0.018, fwidth(v)), min(v, 1.0 - v));
        float pulse = pow(0.5 + 0.5 * cos(31.416 * u - clock * 2.6 + side + 1.7 * v), 7.0);
        float shine = 0.12 * diffuse + 0.48 * specular + 0.3 * rim + 0.32 * pulse;
        vec3 base = mix(signal, ink, side > 0.0 ? 0.035 : 0.38);
        vec3 color = mix(base, ink, clamp(specular + 0.46 * pulse + 0.36 * edge, 0.0, 1.0));
        float alpha = 0.09 + shine * 0.62 + thread * 0.41 + edge * 0.66;
        vec2 px = gl_FragCoord.xy / dpr;
        if (compact) {
          alpha *= 1.0 - 0.85 * smoothstep(center.x + halfSize.x, center.x + halfSize.x * 1.43, px.x);
          alpha *= 1.0 - smoothstep(-4.0, 28.0, viewport.y - px.y - center.y - halfSize.y);
        } else {
          float clear = max(smoothstep(copyEdge - 28.0, copyEdge + 48.0, px.x),
                            1.0 - smoothstep(0.15, 0.29, px.y / viewport.y));
          alpha *= mix(0.055, 1.0, clear);
          alpha *= 0.12 + 0.88 * smoothstep(0.32, 0.49, px.x / viewport.x);
          alpha *= 0.42 + 0.58 * smoothstep(0.06, 0.24, 1.0 - px.y / viewport.y);
          float focus = distance(px, viewport * vec2(0.508, 0.172)) / viewport.y;
          alpha *= 0.22 + 0.78 * smoothstep(0.055, 0.19, focus);
        }
        alpha *= smoothstep(0.0, 0.09, min(u, 1.0 - u));
        if (alpha < 0.015) discard;
        gl_FragColor = vec4(color, min(alpha, 0.96));
        #include <colorspace_fragment>
      }
    `,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: true,
    forceSinglePass: true
  });
  const mesh = new THREE.InstancedMesh(geometry, material, 2);
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  function layout(width, height, scale) {
    const { x, y } = flow.center.value;
    const { x: w, y: h } = flow.halfSize.value;
    const compact = flow.compact.value;
    const radius = Math.min(w, h) * (compact ? 0.41 : 0.62);
    material.uniforms.radius.value = radius * scale;
    const knots = compact ? [
      [-40, y + h, 0], [x, y + h * 1.16, -0.3], [x + w * 1.24, y + h * 0.8, 0.55],
      [x + w * 1.15, y - h * 0.32, -0.5], [x + w * 0.8, y - h, 0.4], [-60, y - h, 0]
    ] : [
      [-100, height * 0.92, 0], [width * 0.36, height * 0.93, -0.4],
      [x - w * 1.93, y + h * 1.16, 0.58], [x - w * 1.24, y + h * 0.42, -0.3],
      [x - w * 1.44, y - h * 0.64, 0.45], [x - w * 0.33, y - h * 1.18, -0.52],
      [x + w * 1.15, y - h * 0.89, 0.3], [width + 180, y + h * 0.65, 0]
    ];
    const path = new THREE.CatmullRomCurve3(knots.map(([px, py, z]) =>
      new THREE.Vector3((px - width / 2) * scale, (height / 2 - py) * scale, z * radius * scale)));
    const frames = path.computeFrenetFrames(steps, false);
    const centers = path.getSpacedPoints(steps);
    for (let i = 0; i < position.count; i++) {
      const j = i % (steps + 1);
      centers[j].toArray(position.array, i * 3);
      frames.normals[j].toArray(normal.array, i * 3);
      frames.binormals[j].toArray(binormal.array, i * 3);
    }
    position.needsUpdate = normal.needsUpdate = binormal.needsUpdate = true;
  }
  return { mesh, layout };
}

// Sample each figure once. Independent segments keep disconnected orbits and
// branches separate while allowing one draw per figure.
function makeFigures(flow) {
  const { sin, cos, PI } = Math;
  const figures = [];
  function figure(build) {
    const vertices = [];
    function trace(steps, point) {
      let previous = point(0);
      for (let i = 1; i <= steps; i++) {
        const next = point(i / steps);
        vertices.push(...previous, ...next);
        previous = next;
      }
    }
    build(trace);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    const material = new THREE.ShaderMaterial({
      uniforms: { clock: flow.clock, ink: flow.ink, signal: flow.signal, strength: { value: 0 } },
      vertexShader: `
        uniform float clock;
        varying float light, depth;
        void main() {
          vec4 eye = modelViewMatrix * vec4(position, 1.0);
          depth = clamp(0.52 + (eye.z + 10.0) * 0.6, 0.0, 1.0);
          light = pow(0.5 + 0.5 * cos(4.0 * position.y + 2.0 * position.x - clock * 0.95), 5.0);
          gl_Position = projectionMatrix * eye;
        }`,
      fragmentShader: `
        uniform vec3 ink, signal;
        uniform float strength;
        varying float light, depth;
        void main() {
          gl_FragColor = vec4(mix(signal, ink, 0.12 + 0.84 * light),
            strength * (0.12 + 0.46 * depth + 0.36 * light));
          #include <colorspace_fragment>
        }`,
      transparent: true, depthWrite: false, depthTest: false
    });
    const lines = new THREE.LineSegments(geometry, material);
    lines.renderOrder = 3;
    figures.push(lines);
  }

  // Real d_xy harmonic, with radius proportional to its absolute amplitude.
  figure((trace) => {
    function orbital(a, b) {
      const r = Math.abs(sin(2 * a)) * sin(b) ** 2;
      return [r * sin(b) * cos(a), r * sin(b) * sin(a), r * cos(b)];
    }
    for (let j = 0; j < 48; j++) {
      trace(80, (t) => orbital(TAU * j / 48, PI * t));
    }
    for (let j = 1; j < 24; j++) {
      trace(120, (t) => orbital(TAU * t, PI * j / 24));
    }
    for (let j = 1; j <= 3000; j++) {
      const point = orbital(TAU * (j * 0.618033989 % 1), Math.acos(2 * (j * 0.414213562 % 1) - 1));
      const radius = Math.cbrt(j * 0.732050808 % 1);
      trace(1, (t) => point.map((v) => v * (radius + t * 0.02)));
    }
  });
  figure((trace) => {
    for (let i = -3; i <= 3; i++) {
      for (let j = -3; j <= 3; j++) {
        const x = i * 0.23, z = j * 0.23;
        const spin = i + sin(j * 1.5) * 2 > 0 ? 1 : -1;
        for (let k = -1; k <= 1; k++) {
          const y = k * 0.46;
          trace(1, (t) => [x, y + spin * (t - 0.5) * 0.36, z]);
          for (const sign of [-1, 1]) {
            trace(1, (t) => [x + sign * t * 0.064, y + spin * (0.18 - t * 0.11), z]);
          }
        }
      }
    }
  });
  figure((trace) => {
    // Two sheets of a Flamm paraboloid, joined at the throat.
    function bridge(a, h) {
      const r = 0.17 + h * h * 0.83;
      return [r * cos(a), h * 0.75, r * sin(a)];
    }
    for (let j = 0; j < 36; j++) trace(48, (t) => bridge(j * TAU / 36, 2 * t - 1));
    for (let j = -14; j <= 14; j++) trace(96, (t) => bridge(t * TAU, j / 14));
  });
  figure((trace) => {
    // Midpoint integration, with a short transient discarded before drawing.
    function orbit(rate, dt, project) {
      let p = [1, 1, 1];
      function step() {
        const slope = rate(...p);
        const mid = rate(...p.map((v, i) => v + dt * slope[i] / 2));
        p = p.map((v, i) => v + dt * mid[i]);
        return project(...p);
      }
      for (let i = 0; i < 1200; i++) step();
      trace(3800, step);
    }
    orbit((x, y, z) => [10 * (y - x), x * (28 - z) - y, x * y - 8 * z / 3],
      0.009, (x, y, z) => [x / 21, (z - 25) / 24, y / 35]);
    orbit((x, y, z) => [-y - z, x + 0.2 * y, 0.2 + z * (x - 5.7)],
      0.028, (x, y, z) => [x / 13, (z - 7) / 25, y / 13]);
  });
  figure((trace) => {
    for (let j = 0; j < 20; j++) {
      trace(240, (t) => {
        const a = TAU * t, b = 3 * a + j * TAU / 20;
        const r = 0.65 + 0.22 * cos(3 * a) + 0.1 * cos(b);
        return [r * cos(2 * a), r * sin(2 * a), 0.42 * sin(3 * a) + 0.1 * sin(b)];
      });
    }
  });
  figure((trace) => {
    function district(x, z, size, level) {
      const y = 0.18 * level - 0.43;
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const a = x + dx * size, b = z + dz * size;
        trace(1, (t) => [x + t * dx * size, y, z + t * dz * size]);
        trace(1, (t) => [a, y + 0.18 * t, b]);
        if (level < 4) district(a, b, size * 0.48, level + 1);
      }
    }
    district(0, 0, 0.52, 0);
  });
  return figures;
}

function makeLabel(text) {
  const source = document.createElement("canvas");
  const fontSize = 52;
  const context = source.getContext("2d");
  const font = `italic ${fontSize}px Georgia, serif`;
  const runs = text.split(/_\{([^}]+)\}/).map((part, i) => {
    context.font = i % 2 ? `italic ${fontSize * 0.65}px Georgia, serif` : font;
    return { part, font: context.font, width: context.measureText(part).width, y: i % 2 ? 53 : 40 };
  });
  source.width = Math.ceil(runs.reduce((sum, run) => sum + run.width, 0)) + 24;
  source.height = 80;
  context.font = font;
  context.textBaseline = "middle";
  const texture = new THREE.CanvasTexture(source);
  texture.colorSpace = THREE.SRGBColorSpace;
  function paint(color, background) {
    context.clearRect(0, 0, source.width, source.height);
    context.fillStyle = color;
    context.shadowColor = background;
    context.shadowBlur = 8;
    let x = 12;
    for (const run of runs) {
      context.font = run.font;
      context.fillText(run.part, x, run.y);
      x += run.width;
    }
    texture.needsUpdate = true;
  }
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    depthTest: false,
    color: 0xffffff,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    toneMapped: false
  });
  const geometry = new THREE.PlaneGeometry(1, 1, 80, 1);
  geometry.attributes.position.setUsage(THREE.DynamicDrawUsage);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.visible = false;
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  return { mesh, material, paint, aspect: source.width / source.height };
}

export function mountHeroThree(hero) {
  const portrait = hero.querySelector(".portrait-frame");
  if (!portrait) return null;

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "low-power"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.className = "hero-three";
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new THREE.Scene();
  const current = makeCurrent();
  const flow = current.material.uniforms;
  const pointer = new THREE.Vector2();
  scene.add(current);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.z = 10;

  const root = new THREE.Group();
  scene.add(root);
  const inkMaterial = new THREE.LineBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.24,
    depthWrite: false
  });
  const softMaterial = new THREE.LineBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.12,
    depthWrite: false
  });
  const signalMaterial = new THREE.LineBasicMaterial({
    color: 0xff6b35,
    transparent: true,
    opacity: 0.52,
    depthWrite: false
  });

  const graph = new THREE.Group();
  root.add(graph);
  const fillGeometry = new THREE.PlaneGeometry(1, 1);
  const fillMaterials = [];
  const phasePoints = [];
  const flowPoints = [];
  const wavePoints = [];
  for (let i = 0; i <= 240; i += 1) {
    const theta = (i / 240) * TAU;
    phasePoints.push(new THREE.Vector3(
      Math.cos(theta),
      0.66 * Math.sin(theta * 2),
      0.42 * Math.sin(theta)
    ));
    flowPoints.push(new THREE.Vector3(
      1.12 * Math.cos(theta),
      0.52 * Math.sin(theta),
      0.34 * Math.sin(theta * 3 + 0.4)
    ));
    wavePoints.push(new THREE.Vector3(
      1.18 * Math.cos(theta),
      0.82 * Math.sin(theta),
      0.12 * Math.sin(theta * 7)
    ));
  }
  graph.add(makeLoop(phasePoints, signalMaterial));
  graph.add(makeLoop(flowPoints, inkMaterial));
  graph.add(makeLoop(wavePoints, softMaterial));

  // Traversing twice closes each filament across the half-twist.
  const band = new THREE.Group();
  for (let j = 1; j <= 8; j++) {
    const points = [];
    for (let k = 0; k < 384; k++) {
      const a = 2 * TAU * k / 384;
      const r = 1.25 + 0.028 * j * Math.cos(a / 2);
      points.push(new THREE.Vector3(r * Math.cos(a), r * Math.sin(a), 0.055 * j * Math.sin(a / 2)));
    }
    band.add(makeLoop(points, j === 8 ? signalMaterial : softMaterial));
  }
  graph.add(band);

  const markerGlow = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 12, 8),
    new THREE.MeshBasicMaterial({ color: 0xff6b35, transparent: true, opacity: 0.16, depthWrite: false, toneMapped: false })
  );
  const marker = new THREE.Mesh(
    new THREE.SphereGeometry(0.035, 12, 8),
    new THREE.MeshBasicMaterial({ color: 0xff6b35, toneMapped: false })
  );
  graph.add(markerGlow, marker);

  const contourField = new THREE.Group();
  contourField.position.z = -0.48;
  for (let level = 0; level < 15; level += 1) {
    const points = [];
    const phase = level * 0.11;
    const radius = 0.54 + level * 0.061;
    for (let i = 0; i < 240; i += 1) {
      const theta = (i / 240) * TAU;
      const warped = radius * (1 + 0.14 * Math.sin(theta * 3 + phase)
        + 0.07 * Math.cos(theta * 5 - phase));
      points.push(new THREE.Vector3(
        Math.cos(theta) * warped,
        Math.sin(theta) * warped * 0.78,
        1 - radius * radius
      ));
    }
    contourField.add(makeLoop(points, level % 5 === 0 ? inkMaterial : softMaterial));
  }
  root.add(contourField);

  const ribbons = makeRibbons(flow);
  const figures = makeFigures(flow);
  scene.add(ribbons.mesh, ...figures);

  const frames = [];
  const unitRect = [
    new THREE.Vector3(-0.5, -0.5, 0),
    new THREE.Vector3(0.5, -0.5, 0),
    new THREE.Vector3(0.5, 0.5, 0),
    new THREE.Vector3(-0.5, 0.5, 0)
  ];
  [
    { material: inkMaterial, x: 1.2, y: 1.1, speed: 0.14 },
    { material: signalMaterial, x: 1.28, y: 1.2, speed: -0.19 },
    { material: softMaterial, x: 1.36, y: 1.28, speed: 0.11 }
  ].forEach((spec, index) => {
    const group = new THREE.Group();
    const fillMaterial = makeFrameFill(index * 0.37);
    const fill = new THREE.Mesh(fillGeometry, fillMaterial);
    fill.position.z = -0.01;
    fill.renderOrder = 0;
    const outline = makeLoop(unitRect, spec.material);
    outline.renderOrder = 1;
    group.add(fill, outline);
    root.add(group);
    fillMaterials.push(fillMaterial);
    frames.push({ group, fillMaterial, ...spec, phase: index * 1.7 });
  });

  const lowerFrame = new THREE.Group();
  const lowerFillMaterial = makeFrameFill(1.8);
  const lowerFill = new THREE.Mesh(fillGeometry, lowerFillMaterial);
  lowerFill.position.z = -0.01;
  lowerFill.renderOrder = 0;
  const lowerOutline = makeLoop(unitRect, signalMaterial);
  lowerOutline.renderOrder = 1;
  lowerFrame.add(lowerFill, lowerOutline);
  root.add(lowerFrame);
  fillMaterials.push(lowerFillMaterial);

  // The equations ride the same moving cross-sections as the wire surface.
  const acts = equations.map((rows) => rows.map(makeLabel));
  const labels = acts.flat();
  const surface = new THREE.Group();
  scene.add(surface);
  const sections = Array.from({ length: 25 }, (_, i) => {
    const geometry = new THREE.BufferGeometry();
    const positions = new THREE.BufferAttribute(new Float32Array(97 * 3), 3);
    positions.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute("position", positions);
    const line = new THREE.Line(geometry, i % 8 === 0 ? inkMaterial : softMaterial);
    line.frustumCulled = false;
    surface.add(line);
    return positions;
  });
  labels.forEach(({ mesh }) => surface.add(mesh));
  let stacked;
  let span;
  let rise;
  let portraitTop;

  hero.insertBefore(renderer.domElement, hero.firstChild);
  hero.classList.add("has-hero-three");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const words = controls[document.documentElement.lang] || controls.en;
  const transport = document.createElement("div");
  transport.className = "field-controls";
  const next = document.createElement("button");
  const toggle = document.createElement("button");
  next.type = toggle.type = "button";
  transport.append(next, toggle);
  portrait.append(transport);
  let selected = -1;
  let elapsed = 0;
  let act = 0;
  let age = 0;
  let transition = 0;
  let advancing = false;
  let lastFrame = null;
  let paused = false;
  let visible = document.visibilityState === "visible";
  let onScreen = true;
  let raf = 0;
  let disposed = false;
  let viewWidth = 1;
  let viewHeight = 1;
  let portraitWidth = 1;
  let portraitHeight = 1;

  function applyTheme() {
    const ink = themeColor("--ink", "#eceae5");
    const signal = themeColor("--signal", "#ff6b35");
    inkMaterial.color.set(ink);
    softMaterial.color.set(ink);
    signalMaterial.color.set(signal);
    const background = themeColor("--bg", "#0a0b0c");
    acts.forEach((rows) => rows.forEach((label, i) =>
      label.paint(i >= 2 && i % 2 === 0 ? signal : ink, background)));
    fillMaterials.forEach((material) => {
      material.uniforms.uInk.value.set(ink);
      material.uniforms.uSignal.value.set(signal);
    });
    marker.material.color.set(signal);
    markerGlow.material.color.set(signal);
    flow.ink.value.set(ink);
    flow.signal.value.set(signal);
  }

  function layout() {
    const width = Math.max(1, hero.clientWidth);
    const height = Math.max(1, hero.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    viewHeight = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    viewWidth = viewHeight * camera.aspect;
    const heroRect = hero.getBoundingClientRect();
    const portraitRect = portrait.getBoundingClientRect();
    const scale = viewHeight / height;
    portraitWidth = portraitRect.width * scale;
    portraitHeight = portraitRect.height * scale;
    root.position.set(
      ((portraitRect.left + portraitRect.width / 2 - heroRect.left) / width - 0.5) * viewWidth,
      (0.5 - (portraitRect.top + portraitRect.height / 2 - heroRect.top) / height) * viewHeight,
      0
    );
    graph.scale.set(portraitWidth * 0.58, portraitHeight * 0.48, portraitWidth * 0.22);
    contourField.scale.set(portraitWidth * 0.84, portraitHeight * 0.72, portraitWidth * 0.14);

    frames.forEach((frame, index) => {
      frame.group.scale.set(
        portraitWidth * frame.x,
        portraitHeight * frame.y,
        1
      );
      frame.group.position.set(0, (index - 1) * -portraitHeight * 0.012, -0.16 - index * 0.08);
    });
    lowerFrame.scale.set(portraitWidth * 0.84, portraitHeight * 0.17, 1);
    lowerFrame.position.set(0, -portraitHeight * 0.56, -0.34);

    stacked = portraitRect.left < width / 3;
    flow.viewport.value.set(width, height);
    flow.center.value.set(portraitRect.left - heroRect.left + portraitRect.width / 2,
      portraitRect.top - heroRect.top + portraitRect.height / 2);
    flow.halfSize.value.set(portraitRect.width / 2, portraitRect.height / 2);
    flow.copyEdge.value = hero.querySelector(".hero-grid > :first-child").getBoundingClientRect().right - heroRect.left;
    flow.dpr.value = renderer.getPixelRatio();
    flow.compact.value = stacked;
    ribbons.layout(width, height, scale);
    current.geometry.setDrawRange(0, stacked ? 10500 : 42000);
    const gap = width - portraitRect.right + heroRect.left;
    const clearance = height - (hero.querySelector(".lead").getBoundingClientRect().bottom - heroRect.top);
    const radius = stacked ? Math.min(gap * 0.33, portraitRect.height * 0.175)
      : Math.min(clearance * 0.39, width * 0.085);
    figures.forEach((figure) => {
      figure.scale.setScalar(radius * scale);
      figure.position.set(stacked ? viewWidth / 2 - gap * scale / 2 : viewWidth * 0.008,
        stacked ? root.position.y - portraitHeight * 0.09 : -viewHeight / 2 + clearance * 0.51 * scale, 0);
    });
    portraitTop = (portraitRect.top - heroRect.top) * scale;
    span = stacked ? gap * scale : viewWidth * 0.68;
    rise = stacked ? portraitHeight : viewHeight * 0.37;
    surface.position.set(viewWidth / 2 - span, stacked ? root.position.y : viewHeight * 0.28, 0);
    acts.forEach((rows) => rows.forEach((label, i) => {
      const { aspect } = label;
      const w = Math.min(span * (stacked ? 0.78 : i === 0 ? 0.55 : 0.22), aspect * scale * (stacked ? 25 : i === 0 ? 41 : 32));
      label.width = w;
      label.height = w / aspect;
    }));
    const end = portraitRect.bottom - heroRect.top;
    renderer.domElement.style.setProperty("--field-mask", stacked
      ? `linear-gradient(to bottom, #000 ${end - 12}px, transparent ${end + 64}px)`
      : "linear-gradient(to right, transparent 32%, #000 45%), linear-gradient(to bottom, transparent 66%, #000 92%)");
  }

  function drawSurface(time) {
    time *= 0.52;
    sections.forEach((positions, row) => {
      const v = row / (sections.length - 1) - 0.5;
      for (let i = 0; i < positions.count; i++) {
        const u = i / (positions.count - 1);
        const phase = stacked ? 4 * u : 9 * u;
        const crest = Math.sin(phase + 4 * v - time * 0.75);
        const ripple = Math.cos(2 * phase - 5 * v + time * 0.58);
        const fold = Math.sin(phase * 0.67 + time * 0.45 + 2 * crest);
        const y = -v * 0.88 + (0.14 * crest + 0.055 * ripple + 0.06 * fold) * (stacked ? 0.24 : 1);
        const z = (0.32 * crest + v * 0.42 + 0.18 * fold) * (stacked ? 0.24 : 1);
        positions.setXYZ(i, u * span, y * rise, z);
      }
      positions.needsUpdate = true;
    });
    drawLabels(act, time, age, false);
    if (transition > 0) drawLabels((act + 1) % acts.length, time, 0, true);
  }

  function drawLabels(sceneIndex, time, seconds, entering) {
    const ease = THREE.MathUtils.smootherstep;
    acts[sceneIndex].forEach(({ mesh, material, width, height }, index) => {
      const i = index < 2 ? index : 2 + index % 2;
      // Each lane recedes completely before its successor comes into focus.
      const delay = i < 2 ? 1 : i === 2 ? 0 : 2;
      const fade = entering ? ease(transition, delay + 2, delay + 4)
        : 1 - ease(transition, delay, delay + 2);
      const pair = Math.floor(index / 2) - 1;
      const start = 6 * pair + (i === 2 ? -1 : 1);
      const appear = pair <= 0 ? 1 : ease(seconds, start, start + 2);
      const leave = pair < 0 || pair === 2 ? 0 : ease(seconds, start + 4, start + 6);
      const opacity = fade * appear * (1 - leave);
      mesh.visible = opacity > 0 && (i >= 2 || i === (stacked ? 1 : 0));
      if (!mesh.visible) return;
      const row = (stacked ? [0, 3, 8, 23] : [3, 4, 12, 20])[i];
      const path = sections[row];
      const center = (stacked ? 0.49 : [0.59, 0, 0.32, 0.29][i]) + 0.032 * Math.sin(time * 0.46 + i * 2);
      const positions = mesh.geometry.attributes.position;
      const columns = positions.count / 2;
      // Bend the texture along the wave, preserving vertical glyph strokes.
      for (let col = 0; col < columns; col++) {
        const fraction = col / (columns - 1);
        const x = center * span + (fraction - 0.5) * width;
        const sample = x / span * (path.count - 1);
        const j = Math.floor(sample);
        const y = THREE.MathUtils.lerp(path.getY(j), path.getY(j + 1), sample - j);
        const z = THREE.MathUtils.lerp(path.getZ(j), path.getZ(j + 1), sample - j)
          - (stacked ? 0.32 : 0.88) * (1 - opacity);
        const bend = Math.sin(TAU * fraction - time * 1.35 + i);
        const axis = (0.5 - row / (sections.length - 1)) * 0.88 * rise;
        let baseline = axis + (y - axis) * (stacked ? 0.55 : 0.45) + height * (0.28 + 0.16 * bend);
        if (i === 0) {
          const mid = (viewHeight - portraitTop) * 0.5 * (1 - z / camera.position.z) - surface.position.y;
          const range = Math.max(0, (portraitTop - height) * 0.45);
          baseline = mid + range * Math.tanh((y + height * 0.4 - mid) / (0.28 * rise));
        }
        positions.setXYZ(col, x, baseline + height / 2, z);
        positions.setXYZ(col + columns, x, baseline - height / 2, z);
      }
      positions.needsUpdate = true;
      material.opacity = opacity * (0.86 + 0.045 * Math.cos(time * 0.52 + i));
    });
  }

  function render(time) {
    const blend = THREE.MathUtils.smootherstep(transition, 0, DISSOLVE);
    const following = (act + 1) % acts.length;
    const active = blend < 0.5 ? act : following;
    flow.weights.value.setScalar(0);
    flow.fields.value.setScalar(0);
    figures.forEach((figure, i) => {
      const weight = i === act ? 1 - blend : i === following ? blend : 0;
      figure.visible = weight > 0;
      if (!figure.visible) return;
      if (i === 0 || i === 1 || i === 5) flow.weights.value.setComponent(i === 5 ? 2 : i, weight);
      else flow.fields.value.setComponent(i - 2, weight);
      figure.material.uniforms.strength.value = weight * (stacked ? 0.78 : 1);
      const tilt = [0.42, 0.48, 0.26, 0, 0.42, 0.65][i];
      figure.rotation.set(tilt + 0.18 * Math.sin(time * 0.25) + flow.cursor.value.y * 0.24,
        (i === 3 || i === 0 ? 0.68 * Math.sin(time * 0.22) : time * 0.14) + flow.cursor.value.x * 0.32,
        0.12 * Math.cos(time * 0.28));
    });
    if (active !== selected) {
      selected = active;
      next.textContent = `0${selected + 1} · ${words[selected]} →`;
      next.setAttribute("aria-label", `${next.textContent} · ${words[acts.length]}`);
    }
    softMaterial.opacity = 0.055 + 0.065 * flow.weights.value.x;
    inkMaterial.opacity = 0.13 + 0.11 * flow.weights.value.x;
    flow.clock.value = time;
    if (reducedMotion.matches) flow.cursor.value.set(0, 0);
    else if (!paused) flow.cursor.value.lerp(pointer, 0.065);
    camera.position.x = viewWidth * 0.004 * Math.sin(time * 0.13);
    camera.position.y = viewHeight * 0.005 * Math.sin(time * 0.17);
    root.rotation.y = flow.cursor.value.x * 0.18;
    root.rotation.x = flow.cursor.value.y * 0.13;
    band.rotation.set(0.36 * Math.sin(time * 0.18), 0.48 * Math.cos(time * 0.14), time * 0.11);
    graph.rotation.set(
      Math.cos(time * 0.16) * 0.08,
      Math.sin(time * 0.19) * 0.2,
      time * 0.012
    );
    contourField.rotation.set(
      0.32 + Math.sin(time * 0.32) * 0.28,
      Math.cos(time * 0.26) * 0.36,
      time * 0.075
    );
    const markerPhase = time * 0.34;
    marker.position.set(
      Math.cos(markerPhase),
      0.66 * Math.sin(markerPhase * 2),
      0.42 * Math.sin(markerPhase)
    );
    markerGlow.position.copy(marker.position);
    markerGlow.material.opacity = 0.12 + Math.sin(time * 1.1) * 0.04;
    fillMaterials.forEach((material) => {
      material.uniforms.uTime.value = time;
    });
    frames.forEach((frame) => {
      frame.group.rotation.set(
        Math.sin(time * 0.21 + frame.phase) * 0.13,
        Math.cos(time * 0.17 + frame.phase) * 0.2,
        time * frame.speed + frame.phase
      );
    });
    lowerFrame.rotation.set(
      Math.sin(time * 0.24) * 0.22,
      Math.cos(time * 0.18) * 0.16,
      -time * 0.17
    );
    drawSurface(time);
    signalMaterial.opacity = 0.42 + Math.sin(time * 0.44) * 0.1;
    renderer.render(scene, camera);
  }

  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
    lastFrame = null;
  }

  function advance() {
    acts[act].forEach(({ mesh }) => { mesh.visible = false; });
    act = (act + 1) % acts.length;
    age = transition = 0;
    advancing = false;
  }

  function animate(now) {
    raf = 0;
    if (disposed || !visible || !onScreen || reducedMotion.matches || paused) return;
    const delta = lastFrame === null ? 0 : Math.min(0.1, (now - lastFrame) / 1000);
    elapsed += delta;
    if (advancing || age >= HOLD) {
      transition += delta * (advancing ? 2 : 1);
      if (transition >= DISSOLVE) advance();
    } else age += delta;
    lastFrame = now;
    render(elapsed);
    raf = window.requestAnimationFrame(animate);
  }

  function play() {
    if (!raf && !disposed && visible && onScreen && !reducedMotion.matches && !paused) {
      raf = window.requestAnimationFrame(animate);
    }
  }

  const intersectionObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
      onScreen = entries[0].isIntersecting;
      if (onScreen) play();
      else stop();
    }, { threshold: 0 })
    : null;
  if (intersectionObserver) intersectionObserver.observe(hero);

  const resizeObserver = "ResizeObserver" in window
    ? new ResizeObserver(() => {
      layout();
      if (reducedMotion.matches || paused) render(elapsed);
    })
    : null;
  if (resizeObserver) resizeObserver.observe(hero);
  else window.addEventListener("resize", layout, { passive: true });

  const themeObserver = new MutationObserver(() => {
    applyTheme();
    if (reducedMotion.matches || paused) render(elapsed);
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "class"]
  });
  const onVisibilityChange = () => {
    visible = document.visibilityState === "visible";
    if (visible) play();
    else stop();
  };
  const onMotionChange = () => {
    hero.classList.toggle("field-paused", paused);
    toggle.hidden = reducedMotion.matches;
    toggle.textContent = paused ? "▶" : "Ⅱ";
    toggle.setAttribute("aria-label", words[acts.length + (paused ? 2 : 1)]);
    if (reducedMotion.matches || paused) {
      stop();
      render(elapsed);
    } else {
      play();
    }
  };
  toggle.onclick = () => {
    paused = !paused;
    onMotionChange();
  };
  next.onclick = () => {
    if (!paused && !reducedMotion.matches) {
      advancing = true;
      return;
    }
    const destination = (selected + 1) % acts.length;
    advance();
    if (act !== destination) advance();
    render(elapsed);
  };
  function steer(event) {
    if (event.pointerType === "touch" || reducedMotion.matches) return;
    const bounds = hero.getBoundingClientRect();
    pointer.set((event.clientX - bounds.left) * 2 / bounds.width - 1,
      (event.clientY - bounds.top) * 2 / bounds.height - 1);
  }
  function recenter() { pointer.set(0, 0); }
  hero.addEventListener("pointermove", steer);
  hero.addEventListener("pointerleave", recenter);
  document.addEventListener("visibilitychange", onVisibilityChange);
  reducedMotion.addEventListener("change", onMotionChange);

  applyTheme();
  layout();
  render(0);
  onMotionChange();

  return function dispose() {
    disposed = true;
    stop();
    transport.remove();
    intersectionObserver?.disconnect();
    resizeObserver?.disconnect();
    themeObserver.disconnect();
    window.removeEventListener("resize", layout);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.removeEventListener("change", onMotionChange);
    hero.removeEventListener("pointermove", steer);
    hero.removeEventListener("pointerleave", recenter);
    current.geometry.dispose();
    current.material.dispose();
    ribbons.mesh.geometry.dispose();
    ribbons.mesh.material.dispose();
    ribbons.mesh.dispose();
    figures.forEach((figure) => {
      figure.geometry.dispose();
      figure.material.dispose();
    });
    labels.forEach((label) => {
      label.mesh.geometry.dispose();
      label.material.map.dispose();
      label.material.dispose();
    });
    fillMaterials.forEach((material) => material.dispose());
    fillGeometry.dispose();
    marker.geometry.dispose();
    markerGlow.geometry.dispose();
    marker.material.dispose();
    markerGlow.material.dispose();
    scene.traverse((object) => {
      if (object.isLine) object.geometry.dispose();
    });
    [inkMaterial, softMaterial, signalMaterial].forEach((material) => material.dispose());
    renderer.dispose();
    renderer.domElement.remove();
    hero.classList.remove("has-hero-three", "field-paused");
  };
}
