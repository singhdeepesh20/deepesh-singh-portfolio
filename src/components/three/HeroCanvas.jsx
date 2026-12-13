"use client";

import { useEffect, useRef, useState } from "react";
import { TIERS, hasWebGL, prefersReducedMotion, qualityTier, watchVisibility } from "@/lib/gfx";

// Static lattice drawn server-side: the poster before WebGL loads, and the fallback without it.
const POSTER = (() => {
  // Orthographic projection of the same three-shell lattice the WebGL scene renders.
  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  const shells = [[14, 70, 0.9], [26, 122, 0.82], [40, 175, 0.74]];
  const rx = 0.42; const ry = -0.5;
  shells.forEach(([n, rad, squash], layer) => {
    for (let i = 0; i < n; i++) {
      const y0 = 1 - (i / (n - 1)) * 2; const r = Math.sqrt(1 - y0 * y0); const th = golden * i;
      let x = Math.cos(th) * r * rad; let y = y0 * rad * squash; let z = Math.sin(th) * r * rad;
      [x, z] = [x * Math.cos(ry) - z * Math.sin(ry), x * Math.sin(ry) + z * Math.cos(ry)];
      [y, z] = [y * Math.cos(rx) - z * Math.sin(rx), y * Math.sin(rx) + z * Math.cos(rx)];
      pts.push([300 + x, 300 + y, layer, z]);
    }
  });
  const edges = [];
  pts.forEach((p, i) => {
    pts.map((q, j) => [Math.hypot(p[0] - q[0], p[1] - q[1]) + (q[2] === p[2] ? 0 : 25), j])
      .filter(([, j]) => j !== i).sort((x, y) => x[0] - y[0]).slice(0, 3)
      .forEach(([, j]) => { if (i < j) edges.push([i, j]); });
  });
  return { pts, edges };
})();

function Poster() {
  return (
    <svg className="hero-poster" viewBox="0 0 600 600" aria-hidden="true">
      <g stroke="currentColor" strokeOpacity=".28" strokeWidth=".7">
        {POSTER.edges.map(([a, b]) => <line key={`${a}-${b}`} x1={POSTER.pts[a][0]} y1={POSTER.pts[a][1]} x2={POSTER.pts[b][0]} y2={POSTER.pts[b][1]} />)}
      </g>
      <circle cx="300" cy="300" r="34" fill="none" stroke="var(--accent)" strokeOpacity=".35" />
      {POSTER.pts.map(([x, y, l, z], i) => <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={(l === 0 ? 3.6 : 2.6) * (1 + z / 600)} fill={i % 17 === 0 ? "var(--accent)" : "currentColor"} fillOpacity={(i % 17 === 0 ? 0.95 : 0.45 + (z + 180) / 900).toFixed(2)} />)}
    </svg>
  );
}

export default function HeroCanvas() {
  const host = useRef(null);
  const [state, setState] = useState("poster"); // poster | live | fallback

  useEffect(() => {
    const el = host.current;
    if (!el) return undefined;
    if (!hasWebGL()) { setState("fallback"); return undefined; }

    let scene;
    let stopVis;
    let cancelled = false;
    const reduced = prefersReducedMotion();
    const tierName = qualityTier();
    el.dataset.tier = tierName;

    const onMove = (e) => {
      if (!scene) return;
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -((e.clientY / window.innerHeight) * 2 - 1);
      scene.setPointer(x, y, true);
    };
    const onLeave = () => scene?.setPointer(0, 0, false);
    const onScroll = () => {
      if (!scene) return;
      const h = el.getBoundingClientRect().height || window.innerHeight;
      scene.setScroll(Math.min(1, Math.max(0, window.scrollY / h)));
    };

    const start = async () => {
      const { createNeuralScene } = await import("./neural-scene");
      if (cancelled) return;
      const desktop = window.innerWidth >= 960;
      scene = createNeuralScene(el, {
        tier: TIERS[tierName],
        reducedMotion: reduced,
        offsetX: desktop ? 2.75 : 0,
        onFirstFrame: () => setState("live"),
      });
      stopVis = watchVisibility(el, (visible) => scene.setRunning(visible));
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    };

    // Never compete with first paint: wait for idle time.
    const idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 300);

    return () => {
      cancelled = true;
      window.cancelIdleCallback ? window.cancelIdleCallback(idle) : clearTimeout(idle);
      stopVis?.();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      scene?.dispose();
    };
  }, []);

  return (
    <div ref={host} className="hero-canvas" data-state={state} aria-hidden="true">
      {state !== "live" && <Poster />}
    </div>
  );
}
