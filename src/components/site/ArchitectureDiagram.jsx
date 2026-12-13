"use client";

import { useState } from "react";
import { src } from "@/lib/content";
import { EDGES, H, NODES, W } from "@/lib/architecture";

export default function ArchitectureDiagram({ initial = "api" }) {
  const [selected, setSelected] = useState(initial);
  const node = NODES.find((item) => item.id === selected);

  return (
    <div className="arch">
      <div className="arch-canvas">
        <svg viewBox="0 0 760 380" role="group" aria-label="Niramaya AI system architecture. Select a component for details.">
          <defs>
            <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L8 4 L0 8 z" fill="var(--fg-3)" />
            </marker>
          </defs>
          {EDGES.map((edge) => {
            const hot = edge.from === selected || edge.to === selected;
            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path className={`arch-edge${hot ? " hot" : ""}`} d={edge.d} markerEnd="url(#arrow)" />
                {edge.label && <text className="arch-edge-label" x={edge.lx} y={edge.ly}>{edge.label}</text>}
              </g>
            );
          })}
          {NODES.map((item) => (
            <g
              key={item.id}
              className={`arch-node${item.optional ? " optional" : ""}`}
              role="button"
              tabIndex={0}
              aria-pressed={selected === item.id}
              aria-label={`${item.title}${item.optional ? " (optional)" : ""}`}
              onClick={() => setSelected(item.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelected(item.id); }
              }}
            >
              <rect x={item.x} y={item.y} width={W} height={H} rx="9" />
              <text x={item.x + 12} y={item.y + 22}>{item.title}</text>
              <text className="sub" x={item.x + 12} y={item.y + 38}>{item.sub}</text>
            </g>
          ))}
        </svg>
        <div className="arch-hint">
          <span><i />required</span>
          <span><i className="dash" />optional — system degrades without it</span>
          <span>Click or tab through components</span>
        </div>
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
      </aside>
    </div>
  );
}
