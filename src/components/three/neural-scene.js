// Imperative Three.js scene for the hero: a layered neural lattice with data pulses.
// Kept framework-free so the render loop can be paused precisely and nothing re-renders React.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const ACCENT = new THREE.Color("#6fd3a0");
const SILVER = new THREE.Color("#c9ced3");

function fibonacciSphere(n, radius, squash, jitter, rand) {
  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / Math.max(1, n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const j = 1 + (rand() - 0.5) * jitter;
    pts.push(new THREE.Vector3(Math.cos(theta) * r * radius * j, y * radius * squash * j, Math.sin(theta) * r * radius * j));
  }
  return pts;
}

// Deterministic PRNG so the sculpture is identical on every visit.
function mulberry32(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createNeuralScene(container, { tier, reducedMotion, offsetX = 0, onFirstFrame }) {
  const rand = mulberry32(20261214);
  const width = () => container.clientWidth || 1;
  const height = () => container.clientHeight || 1;

  const renderer = new THREE.WebGLRenderer({ antialias: tier.antialias, alpha: true, powerPreference: "high-performance" });
  let dpr = Math.min(window.devicePixelRatio || 1, tier.dpr);
  renderer.setPixelRatio(dpr);
  renderer.setSize(width(), height());
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.setAttribute("aria-hidden", "true");
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2("#07090a", 0.075);
  const camera = new THREE.PerspectiveCamera(38, width() / height(), 0.1, 60);
  camera.position.set(0, 0.2, 8);

  let pmrem;
  if (tier.env) {
    pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.55;
  }
  scene.add(new THREE.AmbientLight("#9aa4ad", 0.25));
  const key = new THREE.DirectionalLight("#ffffff", 1.6); key.position.set(-4, 5, 6); scene.add(key);
  const rim = new THREE.PointLight(ACCENT, 18, 14, 2); rim.position.set(3, -1.5, -3); scene.add(rim);

  const root = new THREE.Group();
  root.position.x = offsetX;
  root.rotation.set(0.32, -0.4, 0.08);
  scene.add(root);

  // ── Nodes on three nested shells (input → hidden → output, loosely) ──
  const shells = [
    { n: Math.round(tier.nodes * 0.18), r: 0.95, squash: 0.9 },
    { n: Math.round(tier.nodes * 0.34), r: 1.65, squash: 0.82 },
    { n: Math.round(tier.nodes * 0.48), r: 2.35, squash: 0.74 },
  ];
  const nodes = [];
  shells.forEach((s, layer) => fibonacciSphere(s.n, s.r, s.squash, 0.14, rand).forEach((p) => nodes.push({ p, layer })));

  const nodeGeo = new THREE.IcosahedronGeometry(1, tier.antialias ? 2 : 1);
  const nodeMat = new THREE.MeshPhysicalMaterial({ color: SILVER, metalness: 0.92, roughness: 0.22, clearcoat: 0.6, clearcoatRoughness: 0.2 });
  const inst = new THREE.InstancedMesh(nodeGeo, nodeMat, nodes.length);
  const baseScale = nodes.map((n, i) => (i % 17 === 0 ? 0.075 : 0.032 + rand() * 0.018) * (n.layer === 0 ? 1.15 : 1));
  const curScale = baseScale.slice();
  const hubColor = ACCENT.clone().multiplyScalar(0.9);
  const m4 = new THREE.Matrix4();
  nodes.forEach((n, i) => {
    m4.makeScale(baseScale[i], baseScale[i], baseScale[i]).setPosition(n.p);
    inst.setMatrixAt(i, m4);
    inst.setColorAt(i, i % 17 === 0 ? hubColor : SILVER);
  });
  root.add(inst);

  // ── Edges: k nearest neighbours within a layer + one link to the next layer ──
  const edges = [];
  const linked = new Set();
  const addEdge = (a, b) => {
    const k = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (a === b || linked.has(k)) return;
    linked.add(k); edges.push([a, b]);
  };
  nodes.forEach((a, i) => {
    const same = [];
    const next = [];
    nodes.forEach((b, j) => {
      if (i === j) return;
      const d = a.p.distanceToSquared(b.p);
      if (b.layer === a.layer) same.push([d, j]);
      else if (b.layer === a.layer + 1) next.push([d, j]);
    });
    same.sort((x, y) => x[0] - y[0]).slice(0, 2).forEach(([, j]) => addEdge(i, j));
    next.sort((x, y) => x[0] - y[0]).slice(0, a.layer === 0 ? 3 : 1).forEach(([, j]) => addEdge(i, j));
  });
  const linePos = new Float32Array(edges.length * 6);
  const lineCol = new Float32Array(edges.length * 6);
  edges.forEach(([a, b], e) => {
    nodes[a].p.toArray(linePos, e * 6); nodes[b].p.toArray(linePos, e * 6 + 3);
    const cross = nodes[a].layer !== nodes[b].layer;
    const c = cross ? ACCENT.clone().lerp(SILVER, 0.55) : SILVER;
    c.toArray(lineCol, e * 6); c.toArray(lineCol, e * 6 + 3);
  });
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute("position", new THREE.BufferAttribute(linePos, 3));
  lineGeo.setAttribute("color", new THREE.BufferAttribute(lineCol, 3));
  const lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.34, depthWrite: false }));
  root.add(lines);

  // ── Inner core: faint faceted shell ──
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.55, 1),
    new THREE.MeshPhysicalMaterial({ color: "#a7b0b8", metalness: 0.2, roughness: 0.1, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false }),
  );
  const coreWire = new THREE.LineSegments(new THREE.EdgesGeometry(core.geometry), new THREE.LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.35 }));
  core.add(coreWire);
  root.add(core);

  // ── Data pulses travelling inward → outward along cross-layer edges ──
  const routes = edges.filter(([a, b]) => nodes[a].layer !== nodes[b].layer).map(([a, b]) => (nodes[a].layer < nodes[b].layer ? [a, b] : [b, a]));
  const pulseCount = Math.min(tier.pulses, routes.length);
  const pulses = Array.from({ length: pulseCount }, () => ({ route: routes[Math.floor(rand() * routes.length)], t: rand(), speed: 0.25 + rand() * 0.35 }));
  const pulsePos = new Float32Array(pulseCount * 3);
  const pulseGeo = new THREE.BufferGeometry();
  pulseGeo.setAttribute("position", new THREE.BufferAttribute(pulsePos, 3));
  const dot = (() => {
    const c = document.createElement("canvas"); c.width = c.height = 64;
    const g = c.getContext("2d"); const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,255,255,1)"); grd.addColorStop(0.35, "rgba(255,255,255,.55)"); grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const pulseMat = new THREE.PointsMaterial({ color: ACCENT, size: 0.17, map: dot, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85 });
  root.add(new THREE.Points(pulseGeo, pulseMat));

  // ── Ambient particle field (slow drift, very low opacity) ──
  const pCount = tier.particles;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const r = 3.2 + rand() * 6;
    const th = rand() * Math.PI * 2; const ph = Math.acos(2 * rand() - 1);
    pPos.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.6, r * Math.sin(ph) * Math.sin(th)], i * 3);
  }
  const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const field = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: "#aeb6bd", size: 0.022, map: dot, transparent: true, opacity: 0.5, depthWrite: false }));
  scene.add(field);

  // ── Interaction state (all eased) ──
  const pointer = new THREE.Vector2(0, 0);
  const pointerTarget = new THREE.Vector2(0, 0);
  let pointerActive = false;
  let scroll = 0;
  let scrollTarget = 0;
  const proj = new THREE.Vector3();
  const worldPos = new THREE.Vector3();

  const clock = new THREE.Clock();
  let raf = 0;
  let running = false;
  let first = true;
  let frames = 0; let slowAcc = 0;

  function step() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    pointer.lerp(pointerTarget, 1 - Math.pow(0.002, dt));
    scroll += (scrollTarget - scroll) * (1 - Math.pow(0.004, dt));

    camera.position.x = pointer.x * 0.55;
    camera.position.y = 0.2 + pointer.y * 0.35 - scroll * 0.9;
    camera.position.z = 8 + scroll * 2.2;
    camera.lookAt(offsetX * 0.3, -scroll * 0.4, 0);

    if (!reducedMotion) {
      root.rotation.y += dt * 0.07;
      root.rotation.x = 0.32 + Math.sin(t * 0.21) * 0.04 + scroll * 0.35;
      field.rotation.y -= dt * 0.012;
      core.rotation.y -= dt * 0.18; core.rotation.x += dt * 0.07;

      for (let i = 0; i < pulseCount; i++) {
        const p = pulses[i];
        p.t += dt * p.speed;
        if (p.t >= 1) { p.t = 0; p.route = routes[Math.floor(Math.random() * routes.length)]; }
        const a = nodes[p.route[0]].p; const b = nodes[p.route[1]].p;
        pulsePos[i * 3] = a.x + (b.x - a.x) * p.t;
        pulsePos[i * 3 + 1] = a.y + (b.y - a.y) * p.t;
        pulsePos[i * 3 + 2] = a.z + (b.z - a.z) * p.t;
      }
      pulseGeo.attributes.position.needsUpdate = true;
    }

    // Pointer proximity: nodes near the cursor (in screen space) swell slightly.
    root.updateMatrixWorld();
    let changed = false;
    for (let i = 0; i < nodes.length; i++) {
      let target = baseScale[i];
      if (pointerActive) {
        worldPos.copy(nodes[i].p).applyMatrix4(root.matrixWorld);
        proj.copy(worldPos).project(camera);
        const d = Math.hypot(proj.x - pointerTarget.x, proj.y - pointerTarget.y);
        if (d < 0.22) target = baseScale[i] * (1 + (1 - d / 0.22) * 1.4);
      }
      const next = curScale[i] + (target - curScale[i]) * Math.min(1, dt * 8);
      if (Math.abs(next - curScale[i]) > 1e-5) {
        curScale[i] = next;
        m4.makeScale(next, next, next).setPosition(nodes[i].p);
        inst.setMatrixAt(i, m4);
        changed = true;
      }
    }
    if (changed) inst.instanceMatrix.needsUpdate = true;

    renderer.render(scene, camera);
    if (first) { first = false; onFirstFrame?.(); }

    // Adaptive resolution: if frames are slow, step the pixel ratio down.
    frames++; slowAcc += dt > 0.024 ? 1 : 0;
    if (frames === 90) {
      if (slowAcc > 45 && dpr > 1) { dpr = Math.max(1, dpr - 0.5); renderer.setPixelRatio(dpr); renderer.setSize(width(), height()); }
      frames = 0; slowAcc = 0;
    }
  }

  function loop() { step(); raf = requestAnimationFrame(loop); }

  function setRunning(on) {
    if (reducedMotion) { if (on && first) step(); return; }
    if (on && !running) { running = true; clock.getDelta(); loop(); }
    if (!on && running) { running = false; cancelAnimationFrame(raf); }
  }

  function resize() {
    camera.aspect = width() / height();
    camera.updateProjectionMatrix();
    renderer.setSize(width(), height());
    if (!running) step();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(container);

  step();

  return {
    setRunning,
    setPointer(x, y, active = true) { pointerTarget.set(x, y); pointerActive = active; if (reducedMotion) step(); },
    setScroll(v) { scrollTarget = v; if (reducedMotion) { scroll = v; step(); } },
    dispose() {
      setRunning(false);
      ro.disconnect();
      scene.traverse((o) => { o.geometry?.dispose?.(); (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m?.dispose?.()); });
      dot.dispose(); pmrem?.dispose(); scene.environment?.dispose?.();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
