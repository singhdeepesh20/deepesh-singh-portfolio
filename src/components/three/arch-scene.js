// Spatial architecture explorer. Labels are HTML (crisp, focusable); this module only renders
// geometry, reports screen positions for labels, raycasts hover, and animates request flows.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const ACCENT = new THREE.Color("#6fd3a0");
const GRAPHITE = new THREE.Color("#1b2024");
const LINE = new THREE.Color("#4a545c");

export function createArchScene(container, { nodes, positions, edges, tier, reducedMotion, onHover, onLayout }) {
  const width = () => container.clientWidth || 1;
  const height = () => container.clientHeight || 1;

  const renderer = new THREE.WebGLRenderer({ antialias: tier.antialias, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, tier.dpr));
  renderer.setSize(width(), height());
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.domElement.setAttribute("aria-hidden", "true");
  container.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, width() / height(), 0.1, 100);
  const camBase = new THREE.Vector3(0.2, 2.8, 13);
  camera.position.copy(camBase);

  let pmrem;
  if (tier.env) {
    pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.45;
  }
  scene.add(new THREE.AmbientLight("#ffffff", 0.35));
  const key = new THREE.DirectionalLight("#ffffff", 1.4); key.position.set(-6, 8, 8); scene.add(key);

  // Floor grid for spatial reference.
  const grid = new THREE.GridHelper(18, 36, "#2a3237", "#151a1d");
  grid.position.y = -3.1;
  grid.material.transparent = true; grid.material.opacity = 0.55;
  scene.add(grid);

  // ── Modules ──
  const geo = new RoundedBoxGeometry(1.9, 0.62, 0.9, 4, 0.12);
  const edgesGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.9, 0.62, 0.9));
  const meshes = new Map();
  nodes.forEach((n) => {
    const mat = new THREE.MeshPhysicalMaterial({ color: GRAPHITE, metalness: 0.75, roughness: 0.32, clearcoat: 0.5, emissive: ACCENT, emissiveIntensity: 0 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.fromArray(positions[n.id]);
    mesh.userData.id = n.id;
    const outline = new THREE.LineSegments(edgesGeo, new THREE.LineBasicMaterial({ color: n.optional ? "#56616a" : "#8a959e", transparent: true, opacity: n.optional ? 0.5 : 0.7 }));
    mesh.add(outline);
    mesh.userData.outline = outline;
    scene.add(mesh);
    meshes.set(n.id, mesh);
  });

  // ── Curved links ──
  const curves = new Map();
  const keyOf = (a, b) => (a < b ? `${a}|${b}` : `${b}|${a}`);
  const lineObjs = new Map();
  edges.forEach(([a, b]) => {
    const k = keyOf(a, b);
    if (curves.has(k)) return;
    const pa = new THREE.Vector3().fromArray(positions[a]);
    const pb = new THREE.Vector3().fromArray(positions[b]);
    const mid = pa.clone().lerp(pb, 0.5); mid.z += 0.9; mid.y += 0.25;
    const curve = new THREE.QuadraticBezierCurve3(pa, mid, pb);
    curves.set(k, { curve, from: a });
    const g = new THREE.BufferGeometry().setFromPoints(curve.getPoints(32));
    const line = new THREE.Line(g, new THREE.LineBasicMaterial({ color: LINE, transparent: true, opacity: 0.55 }));
    scene.add(line);
    lineObjs.set(k, line);
  });

  // ── Flow packet ──
  const dot = (() => {
    const c = document.createElement("canvas"); c.width = c.height = 64;
    const g = c.getContext("2d"); const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,255,255,1)"); grd.addColorStop(0.4, "rgba(255,255,255,.5)"); grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const packet = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: ACCENT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  packet.scale.setScalar(0.42);
  packet.visible = false;
  scene.add(packet);

  let flow = null; // { hops, i, t, onStep }
  let selected = null;
  let hovered = null;

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const pointer = new THREE.Vector2();
  const pointerTarget = new THREE.Vector2();
  const tmp = new THREE.Vector3();

  function paint() {
    meshes.forEach((m, id) => {
      const on = id === selected || id === hovered;
      m.material.emissiveIntensity += ((on ? 0.22 : 0) - m.material.emissiveIntensity) * 0.2;
      m.userData.outline.material.color.copy(on ? ACCENT : m.userData.base);
      const targetY = positions[id][1] + (on ? 0.14 : 0);
      m.position.y += (targetY - m.position.y) * 0.18;
    });
    const activeHop = flow ? flow.hops[flow.i] : null;
    lineObjs.forEach((line, k) => {
      const [a, b] = k.split("|");
      const lit = (selected && (a === selected || b === selected)) || (activeHop && keyOf(activeHop[0], activeHop[1]) === k);
      line.material.color.copy(lit ? ACCENT : LINE);
      line.material.opacity = lit ? 0.95 : 0.45;
    });
  }
  meshes.forEach((m) => { m.userData.base = m.userData.outline.material.color.clone(); });

  function layout() {
    const w = width(); const h = height();
    const out = {};
    meshes.forEach((m, id) => {
      tmp.copy(m.position); tmp.y -= 0.62;
      tmp.project(camera);
      out[id] = { x: (tmp.x * 0.5 + 0.5) * w, y: (-tmp.y * 0.5 + 0.5) * h };
    });
    onLayout?.(out);
  }

  const clock = new THREE.Clock();
  let raf = 0; let running = false; let layoutTick = 0;

  function step() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    pointer.lerp(pointerTarget, 1 - Math.pow(0.003, dt));
    const sway = reducedMotion ? 0 : Math.sin(t * 0.25) * 0.35;
    camera.position.set(camBase.x + pointer.x * 1.4 + sway, camBase.y + pointer.y * 0.8, camBase.z);
    camera.lookAt(0, -0.2, 0);

    if (flow) {
      const [a, b] = flow.hops[flow.i];
      const entry = curves.get(keyOf(a, b));
      if (entry) {
        const raw = Math.min(1, flow.t);
        entry.curve.getPoint(entry.from === a ? raw : 1 - raw, packet.position);
        packet.visible = flow.t <= 1;
      }
      flow.t += dt * (reducedMotion ? 10 : 0.75);
      if (flow.t >= 1.25) {
        flow.i += 1; flow.t = 0;
        if (flow.i >= flow.hops.length) flow.i = 0;
        flow.onStep?.(flow.i);
      }
    } else packet.visible = false;

    paint();
    renderer.render(scene, camera);
    if (++layoutTick % 2 === 0) layout();
  }

  function loop() { step(); raf = requestAnimationFrame(loop); }
  function setRunning(on) {
    if (on && !running) { running = true; clock.getDelta(); loop(); }
    if (!on && running) { running = false; cancelAnimationFrame(raf); }
  }

  function pick(clientX, clientY) {
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects([...meshes.values()], false)[0];
    return hit ? hit.object.userData.id : null;
  }
  const onMove = (e) => {
    const r = container.getBoundingClientRect();
    pointerTarget.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
    const id = pick(e.clientX, e.clientY);
    if (id !== hovered) { hovered = id; renderer.domElement.style.cursor = id ? "pointer" : ""; onHover?.(id, "hover"); }
  };
  const onLeave = () => { pointerTarget.set(0, 0); if (hovered) { hovered = null; onHover?.(null, "hover"); } };
  const onClick = (e) => { const id = pick(e.clientX, e.clientY); if (id) onHover?.(id, "select"); };
  renderer.domElement.addEventListener("pointermove", onMove);
  renderer.domElement.addEventListener("pointerleave", onLeave);
  renderer.domElement.addEventListener("click", onClick);

  const ro = new ResizeObserver(() => {
    camera.aspect = width() / height();
    // Pull the camera back on narrow containers so every module stays in frame.
    camBase.z = 13 * Math.max(1, 1.55 / camera.aspect);
    camera.updateProjectionMatrix();
    renderer.setSize(width(), height());
    if (!running) step();
  });
  ro.observe(container);
  step();

  return {
    setRunning,
    select(id) { selected = id; if (!running) step(); },
    hover(id) { hovered = id; if (!running) step(); },
    playFlow(hops, onStep) { flow = hops ? { hops, i: 0, t: 0, onStep } : null; onStep?.(0); if (!running) step(); },
    dispose() {
      setRunning(false); ro.disconnect();
      renderer.domElement.removeEventListener("pointermove", onMove);
      renderer.domElement.removeEventListener("pointerleave", onLeave);
      renderer.domElement.removeEventListener("click", onClick);
      scene.traverse((o) => { o.geometry?.dispose?.(); (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m?.dispose?.()); });
      dot.dispose(); pmrem?.dispose(); scene.environment?.dispose?.(); renderer.dispose(); renderer.domElement.remove();
    },
  };
}
