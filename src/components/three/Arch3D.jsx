"use client";

import { useEffect, useRef, useState } from "react";
import ArchitectureDiagram from "@/components/site/ArchitectureDiagram";
import { EDGES, FLOWS, NODES, POS3D } from "@/lib/architecture";
import { src } from "@/lib/content";
import { TIERS, hasWebGL, prefersReducedMotion, qualityTier, watchVisibility } from "@/lib/gfx";

export default function Arch3D({ initial = "api" }) {
  const stage = useRef(null);
  const labels = useRef({});
  const sceneRef = useRef(null);
  const [mode, setMode] = useState("pending"); // pending | 3d | 2d
  const [selected, setSelected] = useState(initial);
  const [flowKey, setFlowKey] = useState(null);
  const [hop, setHop] = useState(0);

  useEffect(() => {
    if (!hasWebGL() || qualityTier() === "low") { setMode("2d"); return undefined; }
    setMode("3d");
    return undefined;
  }, []);

  useEffect(() => {
    if (mode !== "3d") return undefined;
    const el = stage.current;
    let scene; let stopVis; let cancelled = false;
    const io = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting || scene) return;
      io.disconnect();
      const { createArchScene } = await import("./arch-scene");
      if (cancelled) return;
      scene = createArchScene(el, {
        nodes: NODES,
        positions: POS3D,
        edges: EDGES.map((e) => [e.from, e.to]),
        tier: TIERS[qualityTier()],
        reducedMotion: prefersReducedMotion(),
        onHover: (id, kind) => { if (kind === "select" && id) setSelected(id); },
        onLayout: (pos) => {
          Object.entries(pos).forEach(([id, p]) => {
            const b = labels.current[id];
            if (b) b.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, 0)`;
          });
        },
      });
      sceneRef.current = scene;
      scene.select(initial);
      stopVis = watchVisibility(el, (v) => scene.setRunning(v));
    }, { rootMargin: "300px" });
    io.observe(el);
    return () => { cancelled = true; io.disconnect(); stopVis?.(); scene?.dispose(); sceneRef.current = null; };
  }, [mode, initial]);

  useEffect(() => { sceneRef.current?.select(selected); }, [selected]);

  const play = (key) => {
    const next = flowKey === key ? null : key;
    setFlowKey(next);
    setHop(0);
    sceneRef.current?.playFlow(next ? FLOWS[next].hops : null, (i) => {
      setHop(i);
      if (next) setSelected(FLOWS[next].hops[i][1]);
    });
  };

  if (mode === "2d") return <ArchitectureDiagram initial={initial} />;

  const node = NODES.find((n) => n.id === selected);
  return (
    <div className="arch3d">
      <div className="arch3d-stage" ref={stage}>
        <div className="arch3d-labels">
          {NODES.map((n) => (
            <button
              key={n.id}
              ref={(el) => { labels.current[n.id] = el; }}
              type="button"
              className="arch3d-label"
              aria-pressed={selected === n.id}
              onClick={() => setSelected(n.id)}
              onFocus={() => setSelected(n.id)}
              onMouseEnter={() => sceneRef.current?.hover(n.id)}
              onMouseLeave={() => sceneRef.current?.hover(null)}
            >
              <strong>{n.title}</strong><span>{n.sub}</span>
            </button>
          ))}
        </div>
        <div className="arch3d-flows" role="group" aria-label="Follow the data">
          {Object.entries(FLOWS).map(([key, f]) => (
            <button key={key} type="button" className={`btn btn-sm${flowKey === key ? " btn-primary" : ""}`} aria-pressed={flowKey === key} onClick={() => play(key)}>
              {flowKey === key ? "Stop" : `▶ ${f.label}`}
            </button>
          ))}
        </div>
        {flowKey && (
          <p className="arch3d-caption" aria-live="polite">
            <span className="mono">{String(hop + 1).padStart(2, "0")}/{String(FLOWS[flowKey].hops.length).padStart(2, "0")}</span>
            {FLOWS[flowKey].hops[hop][2]}
          </p>
        )}
      </div>
      <aside className="arch-panel" aria-live="polite">
        <span className={`status ${node.optional ? "status-neutral" : "status-done"}`}>{node.optional ? "optional dependency" : "core component"}</span>
        <h4>{node.title}</h4>
        <p>{node.body}</p>
        <div className="arch-files">
          {node.files.map((file) => (
            <a key={file} href={src(file).replace("/blob/main/alembic/versions/", "/tree/main/alembic/versions")} target="_blank" rel="noopener noreferrer">{file} ↗</a>
          ))}
        </div>
        <p className="arch3d-hint">Hover or tab through the modules, or play a flow to watch a request move through the system.</p>
      </aside>
    </div>
  );
}
