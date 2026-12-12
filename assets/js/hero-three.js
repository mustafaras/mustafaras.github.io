import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js";

// A single strip, with denser sampling where its fibres trace the equations.
// The outer columns carry the very same UVs into and out of the viewport.
function ribbon() {
  const columns = 512, rows = 24, margin = 128;
  const geometry = new THREE.PlaneGeometry(1, 1, columns, rows);
  const { position, uv } = geometry.attributes;
  const power = new THREE.BufferAttribute(new Float32Array(position.count), 1);
  geometry.setAttribute("power", power);
  position.setUsage(THREE.DynamicDrawUsage);
  power.setUsage(THREE.DynamicDrawUsage);
  const uniforms = {
    time: { value: 0 }, study: { value: 0 }, ink: { value: new THREE.Color() }, copper: { value: new THREE.Color() },
    focus: { value: new THREE.Vector2() }, unit: { value: 1 }, cursor: { value: new THREE.Vector2() },
    viewport: { value: new THREE.Vector2() }, copyEdge: { value: 0 },
    gutter: { value: 0 }, roots: { value: new THREE.Vector2() },
    urban: { value: 0 }, spin: { value: 0 }, chaos: { value: 0 }, phase: { value: 0 }, plan: { value: 0 },
    plate: { value: null }, spinAge: { value: 0 }, spark: { value: 0 }, tracer: { value: new THREE.Vector2() }
  };
  const material = new THREE.ShaderMaterial({
    uniforms, transparent: true, side: THREE.DoubleSide, forceSinglePass: true,
    depthWrite: false,
    vertexShader: `
      attribute float power;
      uniform vec2 focus, viewport, cursor, roots;
      uniform float time, unit, copyEdge, study, gutter;
      varying float separation, marginTrace;
      varying vec2 st, screen;
      varying vec3 eye;
      varying float energy;
      void main() {
        st = uv;
        energy = power;
        float u = uv.x, v = uv.y * 2. - 1.;
        // The selvedges use disjoint UV ranges. Start each on a narrow
        // bundle of the main sweep so its moving root never comes loose.
        marginTrace = abs(u) >= 6. ? u - sign(u) * 6. : 0.;
        float t = abs(marginTrace);
        if (abs(u) >= 6.) {
          u = u < 0. ? roots.x : roots.y;
          v *= .22;
        }
        float a = 6.283185 * u - time * .34;
        float outside = max(0., abs(u - .5) - .5);
        float wing = smoothstep(.0, 1.28, outside);
        float twist = 4.8 * u + .58 * sin(a + time * .13) + time * .21;
        float breadth = 14. + 4. * sin(2.6 * u - time * .37);
        float x = (u - .5) * 54.;
        float y = -7. * sin((u - .5) * 2.55) + 2.8 * sin(3.2 * u - time * .32);
        float z = 4. * cos(a * .71);
        float crossFold = twist + .72 * v;
        vec3 sweep = vec3(x + v * 6. * cos(twist),
          y + v * breadth * cos(crossFold), z + v * breadth * sin(crossFold));
        float field = mix(smoothstep(-.24,.12,u) * (1. - smoothstep(.88,1.24,u)),
          smoothstep(-.24,0.,u) * (1. - smoothstep(1.,1.24,u)), study);
        vec3 p = mix(sweep, position, field);
        // Bundles peel away in the free folds and rejoin at the scientific
        // surface. They keep the same material coordinates across chapters.
        float branch = sign(v) * smoothstep(.24,.42,abs(v));
        separation = (1. - field) * (.64 + .36 * sin(u * 5. - time * .85));
        float wind = 4.6 * u - time * .72 + 1.6 * branch;
        p.yz += separation * branch * vec2(13. * cos(wind), 12. * sin(wind));
        float drift = 1. - field * study;
        p.y += drift * 1.7 * sin(3.7 * u - time * .54 + v * .63);
        p.z += drift * 2.2 * cos(4.3 * u - time * .41 + v * .82);
        p.xy += cursor * p.z * .12;
        vec2 pixel = focus + p.xy * unit;
        float lower = mix(viewport.y * .915, focus.y + unit * 17., step(copyEdge, 0.));
        float upper = max(24., focus.y - unit * 19.);
        pixel.y += wing * (mix(lower, upper, step(.5, u)) - focus.y);
        pixel.y += wing * unit * 4. * sin(3.7 * u + time * .29);
        if (copyEdge > 0. && u < 0.) {
          float arc = smoothstep(.0, 1.1, -u);
          float bend = 64. * (-u) * smoothstep(0., .23, -u) * (1. - smoothstep(.42, 2.36, -u));
          pixel.x += unit * bend;
          pixel.y = mix(focus.y + unit * p.y, lower + unit * (p.y * .53 + 2. * sin(u * 3. + time * .31)), arc);
        }
        if (t > 0.) {
          float f = uv.y * 2. - 1.;
          float reach = min(gutter, viewport.y * .82);
          if (marginTrace < 0.) {
            float tide = time * .23;
            float fold = sin(9.4*t + .42*sin(tide) + .48*f);
            float fan = .19 + .12 * sin(6.8*t - .45 + .28*sin(tide));
            vec2 contour = vec2(gutter * .42 + reach * (.24*fold + f*fan - .17*t),
              viewport.y * (.91 - 1.03*t + .055*f*cos(7.*t + tide*.6)));
            float lift = smoothstep(0., .32, t);
            pixel = mix(pixel, contour, lift);
            p.z = mix(p.z, 3.*fold + 4.*f, lift);
          } else {
            // A raking projection of the current surface, including morphs.
            vec2 trace = position.xy + vec2(.19, -.34) * position.z;
            vec2 tip = vec2(viewport.x - .46*gutter, .745*viewport.y) + trace * reach / 68.;
            float turn = smoothstep(0., .2, t);
            pixel = mix(pixel, tip, turn);
            pixel.x += reach * (.14 + .035*f) * sin(6.283185*turn);
            p.z = mix(p.z, position.z * .22, turn);
          }
          pixel += cursor * p.z * .45;
        }
        vec3 world = vec3(pixel.x - viewport.x * .5, viewport.y * .5 - pixel.y, p.z * unit);
        eye = (modelViewMatrix * vec4(world, 1.)).xyz;
        gl_Position = projectionMatrix * vec4(eye, 1.);
        screen = vec2(.5 + .5 * gl_Position.x / gl_Position.w, .5 - .5 * gl_Position.y / gl_Position.w);
      }`,
    fragmentShader: `
      uniform vec3 ink, copper;
      uniform vec2 viewport, tracer;
      uniform float copyEdge, time, urban, spin, spinAge, chaos, phase, plan, spark, gutter;
      uniform sampler2D plate;
      varying vec2 st, screen;
      varying vec3 eye;
      varying float energy, separation, marginTrace;
      float filament(float x) {
        float w = max(.001, fwidth(x));
        return (1. - smoothstep(0., w * .86, abs(fract(x + .5) - .5))) * (1. - smoothstep(.58, 1.4, w));
      }
      void main() {
        float u = st.x, v = st.y;
        if (abs(marginTrace) > 0.) {
          float t = abs(marginTrace);
          bool left = marginTrace < 0.;
          float phaseAlong = left ? 1. - t : t;
          float travel = fract(time * .105 + (left ? .68 : .18));
          float lead = phaseAlong - travel;
          float glint = exp(-abs(lead)*42. - abs(v-.5)*24.) * smoothstep(.0,.14,travel) * (1.-smoothstep(.85,1.,travel));
          float lines = left ? 26. : 8.;
          float fibre = filament(v * lines);
          float master = 1. - smoothstep(.0, max(fwidth(v)*1.5,.003), abs(v-.5));
          float copperLine = filament(v * lines * .25);
          float crest = .5 + .5*cos(10.*t + 4.*v - .42*time);
          float strength = fibre * (.14 + .12*crest) + .15*copperLine + master*(.35 + .65*glint);
          float fade = smoothstep(94.,235.,gutter) * smoothstep(.0,.12,t);
          float inset = min(screen.x,1.-screen.x)*viewport.x;
          fade *= 1.-smoothstep(gutter*.76,gutter-8.,inset);
          fade *= smoothstep(.0,.08,screen.y) * (1.-smoothstep(.90,1.,screen.y));
          if (!left) fade *= (1.-smoothstep(.94,1.,t)) * mix(1.,energy,smoothstep(.25,.33,t));
          vec3 dye = mix(ink,copper,clamp(.15 + .35*crest + .6*copperLine + master,0.,1.));
          gl_FragColor = vec4(dye, min(.98,fade * (strength + .55*glint) * (left ? .82 : .94)));
          #include <colorspace_fragment>
          return;
        }
        vec3 n = normalize(cross(dFdx(eye), dFdy(eye)));
        vec3 look = normalize(-eye);
        float rim = pow(1. - abs(dot(n, look)), 2.);
        float gleam = pow(abs(dot(n, normalize(look + vec3(-.6,.8,.32)))), 16.);
        float front = smoothstep(-.03,.08,u) * (1. - smoothstep(.92,1.03,u));
        float strand = v * 39. + .35 * sin(u * 9. + v * 7. - time * .62);
        float thread = filament(strand);
        float wire = filament(v * 4. + .22 * sin(u * 6. - time * .55)) * .5;
        float pulse = pow(.5 + .5 * cos(u * 9. - time * 1.34 + v * 3.), 5.);
        float edge = 1. - smoothstep(.0, max(fwidth(v), .009), min(v, 1.-v));
        float shine = pow(pulse, 9.) * (gleam + edge);
        float heat = .08 + .65 * pulse + .25 * rim + .72 * edge + .97 * wire + shine;
        float alpha = .04 + .09 * rim + .19 * gleam + thread * (.29 + .16 * pulse)
          + wire * .65 + edge * .45 + shine * .65;
        float seam = abs(abs(v-.5)-1./6.);
        alpha *= 1. - smoothstep(.05,.44,separation) * (1. - smoothstep(.036,.059,seam));
        float filamentEdge = 1. - smoothstep(.0,.014,abs(seam-.061));
        heat += separation * filamentEdge;
        alpha += separation * filamentEdge * .64;
        alpha *= mix(1., energy, front);
        alpha *= 1. - chaos * (1. - smoothstep(.043,.065,abs(v-.5)));
        heat = mix(heat, step(.5,v), chaos * front);
        vec2 xy = vec2(u, v) * vec2(48.,32.);
        if (urban > 0. && front > 0.) {
          vec2 k = floor(xy * .5);
          float density = texture2D(plate, (k + .5) / vec2(24.,16.)).r;
          vec2 block = abs(fract(xy * .5) - .5);
          float buildings = (1. - smoothstep(.32,.43,max(block.x, block.y))) * density * plan;
          float pull = smoothstep(8.,12.,phase);
          float route = smoothstep(.16,.62,(xy.x-13.)/18.) * 9.;
          float branch = min(abs(xy.y - 16. - route) + max(0.,xy.x-31.),
            abs(xy.y - 16. + route - 3.*pull*smoothstep(28.,34.,xy.x)));
          float travel = smoothstep(2.,5.,phase);
          float road = (1.-smoothstep(.11,.35,branch)) * step(13.,xy.x) * step(xy.x,13.+18.*travel+3.*pull);
          float barrier = (1.-smoothstep(.3,1.,abs(xy.x - (23. + .32 * (xy.y - 16.)))))
            * step(7.,xy.y) * step(xy.y,25.);
          float hatch = barrier * filament(xy.y * 1.7);
          float weight = urban * front;
          alpha += weight * (buildings * .47 + road + hatch * .76);
          heat += weight * (road + buildings * .57 + hatch * .6);
        }
        if (spin > 0.) {
          vec2 cell = (st - .5) * mix(vec2(10.,6.),vec2(22.,14.),smoothstep(0.,9.,spinAge));
          vec2 q = fract(cell) - .5;
          q.y *= sign(v-.5);
          float arrow = min(max(abs(q.x)-.034,abs(q.y)-.28),
            max(abs(abs(q.x) - .26 - q.y)-.052,abs(q.y+.17)-.1));
          float mark = (1. - smoothstep(-.02,.04,arrow)) * spin * front;
          heat += mark * step(.5,v);
          alpha += mark;
        }
        vec2 delta = (st - tracer) * vec2(48.,32.);
        float d = length(delta);
        float beacon = exp(-d*d * 2.8) + .36 * exp(-d*d * .32);
        beacon += spark * exp(-abs(delta.x*delta.y)*9. - d*.52);
        heat += beacon * 2.;
        alpha += beacon;
        float readable = max(smoothstep(copyEdge - 32.,copyEdge + 38.,screen.x * viewport.x),
                             smoothstep(.77,.94,screen.y));
        alpha *= mix(.08,1.,readable);
        vec3 color = mix(ink, copper, clamp(heat,0.,1.));
        color = mix(color, ink, smoothstep(.86,1.28,beacon));
        gl_FragColor = vec4(color, min(alpha,.98));
        #include <colorspace_fragment>
      }`
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  const samples = columns - 2 * margin, neck = samples / 4, traceRows = 8;
  const edges = [-1, 1].map(side => {
    const segments = side < 0 ? 80 : samples + neck;
    const strip = new THREE.PlaneGeometry(1, 1, segments, traceRows);
    const { uv, position } = strip.attributes;
    strip.setAttribute("power", new THREE.BufferAttribute(new Float32Array(position.count), 1));
    for (let i = 0; i < uv.count; i++) uv.setX(i, side * (6 + uv.getX(i)));
    const edge = new THREE.Mesh(strip, material);
    edge.frustumCulled = false;
    mesh.add(edge);
    return edge;
  });
  function layoutEdges(gutter) {
    uniforms.gutter.value = gutter;
    edges.forEach(edge => edge.visible = uniforms.copyEdge.value > 0 && gutter > 94);
    if (!edges[0].visible) return;
    // Match sampled columns, including the bend below the copy.
    function closest(target, first, last) {
      let root = 0, distance = Infinity;
      for (let j = first; j <= last; j++) {
        const u = uv.getX(j);
        const bend = u < 0 ? 64 * -u * THREE.MathUtils.smoothstep(-u, 0, .23)
          * (1 - THREE.MathUtils.smoothstep(-u, .42, 2.36)) : 0;
        const x = uniforms.focus.value.x + uniforms.unit.value * (54 * (u - .5) + bend);
        if (Math.abs(x - target) < distance) {
          distance = Math.abs(x - target);
          root = u;
        }
      }
      return root;
    }
    uniforms.roots.value.set(closest(gutter * .48, 0, margin),
      closest(uniforms.viewport.value.x - gutter * .72, columns - margin, columns));
  }
  const data = new Uint8Array(24 * 16);
  const plate = new THREE.DataTexture(data, 24, 16, THREE.RedFormat);
  uniforms.plate.value = plate;
  for (let j = 0; j <= columns; j++) {
    const u = (j - margin) / (columns - 2 * margin);
    const t = Math.max(0, Math.abs(u - .5) - .5);
    const s = u + Math.sign(u - .5) * 28 * t ** 3;
    for (let r = 0; r <= rows; r++) uv.setXY(r * (columns + 1) + j, s, r / rows);
  }
  function update(time, path) {
    uniforms.time.value = time;
    uniforms.study.value = path.study;
    uniforms.urban.value = path.urban;
    uniforms.spin.value = path.spin;
    uniforms.chaos.value = path.chaos;
    uniforms.phase.value = path.cityAge;
    uniforms.spinAge.value = path.spinAge;
    uniforms.plan.value = path.plan;
    uniforms.spark.value = path.spark;
    uniforms.tracer.value.set(...path.tracer);
    if (path.urban) {
      for (let i = 0; i < data.length; i++) data[i] = Math.min(255, Math.round(path.density(i) * 255));
      plate.needsUpdate = true;
    }
    for (let j = 0; j <= columns; j++) {
      const u = uv.getX(j);
      if (u < -.24 || u > 1.24) continue;
      for (let r = 0; r <= rows; r++) {
        const i = r * (columns + 1) + j;
        const [x,y,z,e = 1] = path(u, 32 * (r / rows - .5));
        position.setXYZ(i, x - 24, y - 16, z);
        power.setX(i, e);
      }
    }
    position.needsUpdate = power.needsUpdate = true;
    if (edges[1].visible) {
      const echo = edges[1].geometry.attributes;
      for (let r = 0; r <= traceRows; r++) {
        // PlaneGeometry's native V runs opposite to the main strip's V.
        const row = rows / 2 + traceRows - 2*r;
        for (let j = 0; j <= samples + neck; j++) {
          const source = row * (columns + 1) + margin + Math.max(0, j - neck);
          const i = r * (samples + neck + 1) + j;
          echo.position.copyAt(i, position, source);
          echo.power.copyAt(i, power, source);
        }
      }
      echo.position.needsUpdate = echo.power.needsUpdate = true;
    }
  }
  return { mesh, uniforms, update, plate, edges, layoutEdges };
}

export function mountHeroThree(hero) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  const canvas = renderer.domElement;
  canvas.className = "hero-three";
  canvas.setAttribute("aria-hidden", "true");
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 1, 10000);
  const { mesh, uniforms, update, plate, edges, layoutEdges } = ribbon();
  scene.add(mesh);
  const frameGeometry = new THREE.PlaneGeometry();
  const frameFoot = { value: 0 };
  const frames = [0, 1, 2].map(i => {
    const material = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: {
        copper: uniforms.copper, ink: uniforms.ink, frameFoot,
        axis: { value: new THREE.Vector2(...[[.7,.3],[-.35,.65],[-.8,-.2]][i]) },
        opacity: { value: [.32,.46,.24][i] }
      },
      vertexShader: `
        varying vec2 sheet;
        void main() {
          sheet = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        }`,
      fragmentShader: `
        uniform vec3 ink, copper;
        uniform vec2 axis;
        uniform float opacity, frameFoot;
        varying vec2 sheet;
        void main() {
          float t = smoothstep(.04,.96,.5 + dot(sheet - .5, axis));
          vec2 edge = min(sheet, 1. - sheet) / max(fwidth(sheet), vec2(.0001));
          float border = 1. - smoothstep(.35,1.45,min(edge.x,edge.y));
          vec3 pigment = mix(ink, copper, smoothstep(.08,.87,t));
          float density = .12 + .76 * t * t + .16 * (1. - t);
          float clearCaption = smoothstep(frameFoot - 12., frameFoot + 24., gl_FragCoord.y);
          gl_FragColor = vec4(pigment, opacity * (density + .75 * border) * clearCaption);
          #include <colorspace_fragment>
        }`
    });
    const frame = new THREE.Mesh(frameGeometry, material);
    frame.renderOrder = -1 - i;
    scene.add(frame);
    return frame;
  });
  let failed = false;
  renderer.debug.onShaderError = (gl, program, vertex, fragment) => {
    failed = true;
    console.error("Hero shader", gl.getProgramInfoLog(program), gl.getShaderInfoLog(vertex), gl.getShaderInfoLog(fragment));
  };
  const pointer = new THREE.Vector2();
  function steer(event) {
    if (event.pointerType === "touch") return;
    const rect = hero.getBoundingClientRect();
    pointer.set((event.clientX - rect.left) * 2 / rect.width - 1, (event.clientY - rect.top) * 2 / rect.height - 1);
  }
  function recenter() { pointer.set(0, 0); }
  function applyTheme() {
    const css = getComputedStyle(hero);
    uniforms.ink.value.set(css.getPropertyValue("--ink").trim());
    uniforms.copper.value.set(css.getPropertyValue("--copper").trim());
  }
  function layout(low) {
    const { left, top, width, height } = hero.getBoundingClientRect();
    const slot = hero.querySelector(".engraving").getBoundingClientRect();
    const photo = hero.querySelector(".portrait-frame").getBoundingClientRect();
    renderer.setPixelRatio(Math.min(devicePixelRatio, low ? .86 : 1.5));
    renderer.setSize(width, height, false);
    frameFoot.value = (height - photo.bottom + top) * renderer.getPixelRatio();
    camera.aspect = width / height;
    camera.position.z = height / (2 * Math.tan(camera.fov * Math.PI / 360));
    camera.updateProjectionMatrix();
    uniforms.viewport.value.set(width,height);
    uniforms.focus.value.set(slot.left - left + slot.width / 2, slot.top - top + slot.height / 2);
    uniforms.unit.value = Math.min(slot.width / 41, slot.height / 29);
    const copy = hero.querySelector(".hero-grid > div").getBoundingClientRect();
    uniforms.copyEdge.value = width <= 860 ? 0 : copy.right - left;
    layoutEdges(Math.min(copy.left - left, width - (photo.right - left)));
    frames.forEach((frame,i) => {
      frame.position.set(photo.left - left + photo.width / 2 - width / 2, height / 2 - photo.top + top - photo.height / 2, -10);
      frame.scale.set(photo.width * (1.12 + .09 * i), photo.height * (1.04 + .06 * i), 1);
    });
  }
  function render(time, path, frozen) {
    if (!frozen) uniforms.cursor.value.lerp(pointer, .055);
    update(time, path);
    frames.forEach((frame,i) => frame.rotation.set(.14 * Math.sin(time * .2 + i),
      .18 * Math.cos(time * .24 + i), time * [.11,-.14,.065][i] + .37 * i));
    renderer.render(scene, camera);
    const gl = renderer.getContext();
    if (failed || gl.isContextLost() || !renderer.info.render.calls || (!canvas.isConnected && gl.getError() !== gl.NO_ERROR)) {
      throw Error("Hero render failed");
    }
    if (!canvas.isConnected) {
      hero.prepend(canvas);
      hero.classList.add("has-hero-three");
    }
  }
  function dispose() {
    hero.removeEventListener("pointermove", steer);
    hero.removeEventListener("pointerleave", recenter);
    mesh.geometry.dispose();
    edges.forEach(edge => edge.geometry.dispose());
    mesh.material.dispose();
    frameGeometry.dispose();
    frames.forEach(frame => frame.material.dispose());
    plate.dispose();
    renderer.dispose();
    canvas.remove();
    hero.classList.remove("has-hero-three");
  }
  try {
    applyTheme();
    layout(false);
    hero.addEventListener("pointermove", steer);
    hero.addEventListener("pointerleave", recenter);
    return { render, layout, applyTheme, dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}
