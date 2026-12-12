import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js";

const TAU = Math.PI * 2;

function themeColor(name, fallback) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
}

function makeLoop(points, material) {
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  return new THREE.LineLoop(geometry, material);
}

function makeLabel(text) {
  const source = document.createElement("canvas");
  const fontSize = 52;
  source.width = Math.ceil(text.length * fontSize * 0.68 + 48);
  source.height = 120;
  const context = source.getContext("2d");
  context.font = `${fontSize}px "JetBrains Mono", monospace`;
  context.textBaseline = "middle";
  context.fillStyle = "#fff";
  context.fillText(text, 24, 60);

  const texture = new THREE.CanvasTexture(source);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({
    map: texture,
    color: 0xffffff,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    toneMapped: false
  });
  const mesh = new THREE.Sprite(material);
  return { mesh, material, texture };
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
  const themedMaterials = [inkMaterial, softMaterial, signalMaterial];
  const labels = [];

  const graph = new THREE.Group();
  root.add(graph);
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

  const frames = [];
  const unitRect = [
    new THREE.Vector3(-0.5, -0.5, 0),
    new THREE.Vector3(0.5, -0.5, 0),
    new THREE.Vector3(0.5, 0.5, 0),
    new THREE.Vector3(-0.5, 0.5, 0)
  ];
  [
    { material: inkMaterial, x: 1.12, y: 1.08, speed: 0.14 },
    { material: signalMaterial, x: 1.19, y: 1.14, speed: -0.19 },
    { material: softMaterial, x: 1.27, y: 1.2, speed: 0.11 }
  ].forEach((spec, index) => {
    const group = new THREE.Group();
    group.add(makeLoop(unitRect, spec.material));
    root.add(group);
    frames.push({ group, ...spec, phase: index * 1.7 });
  });

  const lowerFrame = new THREE.Group();
  lowerFrame.add(makeLoop(unitRect, signalMaterial));
  root.add(lowerFrame);

  const formB = makeLabel("∂u/∂t = D∇²u + ru(1−u) − β∇·(u∇A(x,y)) − λB(x,y)u");
  const formBCompact = makeLabel("∂u/∂t = D∇²u");
  formBCompact.material.opacity = 0.82;
  const oscillator = makeLabel("x(t) = A cos(ωt + φ)");
  const continuity = makeLabel("∂ρ/∂t + ∇·J = 0");
  labels.push(formB, formBCompact, oscillator, continuity);
  const labelGroups = labels.map((label) => {
    const group = new THREE.Group();
    group.add(label.mesh);
    root.add(group);
    return group;
  });

  hero.insertBefore(renderer.domElement, hero.firstChild);
  hero.classList.add("has-hero-three");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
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
    labels.forEach((label) => label.material.color.set(label === formBCompact ? signal : ink));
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

    const mobile = width <= 620;
    formB.mesh.visible = !mobile;
    formBCompact.mesh.visible = mobile;
    continuity.mesh.visible = false;
    const rightGap = Math.max(0, viewWidth / 2 - root.position.x - portraitWidth / 2 - 0.02);
    const oscillatorWidth = mobile
      ? Math.min(portraitWidth * 0.56, rightGap * 0.96)
      : Math.min(portraitWidth * 0.62, rightGap * 0.96);
    const sizes = [
      [Math.min(portraitWidth * 1.8, viewWidth * 0.75), Math.min(portraitHeight * 0.1, viewHeight * 0.04)],
      [mobile ? Math.min(portraitWidth * 0.72, rightGap * 0.96) : Math.min(portraitWidth * 0.95, viewWidth * 0.86), portraitHeight * 0.1],
      [oscillatorWidth, portraitHeight * 0.1],
      [portraitWidth * 0.76, portraitHeight * 0.09]
    ];
    labels.forEach((label, index) => {
      label.mesh.scale.set(sizes[index][0], sizes[index][1], 1);
    });
    labelGroups[0].position.set(-portraitWidth * 0.08, portraitHeight * 0.58, -0.5);
    labelGroups[1].position.set(
      mobile ? portraitWidth / 2 + sizes[1][0] / 2 + 0.02 : 0,
      portraitHeight * (mobile ? 0.38 : 0.56),
      -0.5
    );
    labelGroups[2].position.set(
      portraitWidth / 2 + sizes[2][0] / 2 + 0.02,
      portraitHeight * 0.08,
      -0.58
    );
    labelGroups[3].position.set(
      Math.min(portraitWidth * 0.58, viewWidth * 0.48 - root.position.x - sizes[3][0] / 2),
      portraitHeight * 0.32,
      -0.52
    );
  }

  function render(time) {
    graph.rotation.set(
      Math.cos(time * 0.16) * 0.08,
      Math.sin(time * 0.19) * 0.2,
      time * 0.012
    );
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
    labelGroups.forEach((group, index) => {
      group.rotation.set(
        Math.sin(time * 0.18 + index) * 0.08,
        Math.cos(time * 0.2 + index) * 0.16,
        Math.sin(time * 0.13 + index) * 0.025
      );
    });
    signalMaterial.opacity = 0.42 + Math.sin(time * 0.44) * 0.1;
    renderer.render(scene, camera);
  }

  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function animate(now) {
    raf = 0;
    if (disposed || !visible || !onScreen || reducedMotion.matches) return;
    render(now / 1000);
    raf = window.requestAnimationFrame(animate);
  }

  function play() {
    if (!raf && !disposed && visible && onScreen && !reducedMotion.matches) {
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
      if (reducedMotion.matches) render(0);
    })
    : null;
  if (resizeObserver) resizeObserver.observe(hero);
  else window.addEventListener("resize", layout, { passive: true });

  const themeObserver = new MutationObserver(applyTheme);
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
    if (reducedMotion.matches) {
      stop();
      render(0);
    } else {
      play();
    }
  };
  document.addEventListener("visibilitychange", onVisibilityChange);
  reducedMotion.addEventListener("change", onMotionChange);

  applyTheme();
  layout();
  render(0);
  play();

  return function dispose() {
    disposed = true;
    stop();
    intersectionObserver?.disconnect();
    resizeObserver?.disconnect();
    themeObserver.disconnect();
    window.removeEventListener("resize", layout);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.removeEventListener("change", onMotionChange);
    labels.forEach((label) => {
      label.material.map.dispose();
      label.material.dispose();
    });
    renderer.dispose();
    renderer.domElement.remove();
    hero.classList.remove("has-hero-three");
  };
}
