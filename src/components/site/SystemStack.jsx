import Link from "next/link";

const LAYERS = [
  { name: "Data", detail: "PostgreSQL + RLS · S3" },
  { name: "Retrieval", detail: "full-text + vectors · RRF" },
  { name: "Pipeline", detail: "leased worker · extraction" },
  { name: "API", detail: "FastAPI · JWT · CSRF" },
  { name: "Interface", detail: "Next.js · citations" },
];

// Pure-CSS 3D: no WebGL, no runtime JS. Each plate is a real Niramaya layer.
export default function SystemStack() {
  return (
    <div className="stack-scene">
      <div className="stack-wrap">
        <div className="stack" aria-hidden="true">
          {LAYERS.map((layer, i) => (
            <span key={layer.name} className={`stack-layer${i === LAYERS.length - 1 ? " top" : ""}`} style={{ "--i": i }} />
          ))}
        </div>
      </div>
      <ul className="stack-labels" aria-label="Niramaya AI system layers">
        {[...LAYERS].reverse().map((layer, i) => (
          <li key={layer.name} className="stack-label"><b>{String(LAYERS.length - i).padStart(2, "0")}</b>{layer.name} · <span className="muted">{layer.detail}</span></li>
        ))}
      </ul>
      <p className="stack-caption">Niramaya AI, layer by layer · <Link href="/work/niramaya-ai#architecture">explore the architecture</Link></p>
    </div>
  );
}
