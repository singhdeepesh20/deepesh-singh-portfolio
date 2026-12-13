"use client";

import { useEffect, useState } from "react";

const FLOWS = {
  ask: {
    label: "Ask a question",
    steps: [
      ["POST /api/v1/health/ask", "Rate-limited per IP. The user ID comes from the verified token, never from the body."],
      ["Release DB transaction", "So slow remote calls can't pin a connection."],
      ["Vector candidates (optional)", "Embed the question locally; query Qdrant with a server-owned tenant filter. On failure → []."],
      ["Authorized retrieval in PostgreSQL", "Set the RLS context; full-text candidates + vector IDs re-resolved under owner, generation, ready and not-deleted filters."],
      ["Reciprocal-rank fusion", "Merge ranked lists (k=60); keep top-k = 5."],
      ["Empty? Stop here", "Return insufficient_evidence. The model is never called."],
      ["Build bounded evidence", "Tag [E1…En], cap at 12,000 chars, dedupe citations by document + page."],
      ["Generate (optional)", "Prompt treats evidence as untrusted data. No provider → evidence_only."],
      ["Persist & respond", "Store the answer with its generation_status and citations."],
    ],
  },
  upload: {
    label: "Upload a report",
    steps: [
      ["POST /api/v1/documents/upload", "Extension allow-list plus magic-byte signature check (%PDF-, JPEG, PNG); 15 MB limit."],
      ["Store bytes in private S3", "Object key only goes to PostgreSQL."],
      ["Commit document + job", "One transaction: no document without its processing job."],
      ["Worker claims job", "FOR UPDATE SKIP LOCKED; 300-second lease, renewed during slow stages."],
      ["Extract", "PyMuPDF text and tables; Tesseract OCR for low-text pages if enabled."],
      ["Deterministic rules", "Values, units and sections with page provenance and warnings."],
      ["Review or complete", "Ambiguity → review_required; otherwise completed."],
      ["Chunk + index", "Page-local chunks to PostgreSQL; embeddings to Qdrant if configured. Vector failure keeps lexical search."],
      ["Retry on failure", "Up to 5 attempts, backoff 5 s → 1 h; terminal states recorded as events."],
    ],
  },
};

export default function RequestTracer() {
  const [flow, setFlow] = useState("ask");
  const [n, setN] = useState(0);
  const [playing, setPlaying] = useState(false);
  const steps = FLOWS[flow].steps;

  useEffect(() => {
    if (!playing) return undefined;
    if (n >= steps.length - 1) { setPlaying(false); return undefined; }
    const t = setTimeout(() => setN((v) => v + 1), 900);
    return () => clearTimeout(t);
  }, [playing, n, steps.length]);

  const select = (key) => { setFlow(key); setN(0); setPlaying(false); };

  return (
    <div className="tracer">
      <div className="tracer-tabs" role="tablist" aria-label="Request flow">
        {Object.entries(FLOWS).map(([key, f]) => (
          <button key={key} type="button" role="tab" aria-selected={flow === key} onClick={() => select(key)}>{f.label}</button>
        ))}
      </div>
      <ol className="trace" aria-live="polite">
        {steps.map(([title, body], i) => (
          <li key={title} className={`trace-step${i <= n ? " on" : ""}`} aria-current={i === n ? "step" : undefined}>
            <span className="dot">{i + 1}</span>
            <div><strong>{title}</strong><span>{body}</span></div>
          </li>
        ))}
      </ol>
      <div className="tracer-controls">
        <button type="button" className="btn btn-sm" onClick={() => setN((v) => Math.max(0, v - 1))} disabled={n === 0}>Back</button>
        <button type="button" className="btn btn-sm" onClick={() => setN((v) => Math.min(steps.length - 1, v + 1))} disabled={n === steps.length - 1}>Next step</button>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => { setN(0); setPlaying(true); }}>{playing ? "Playing…" : "Play the request"}</button>
      </div>
    </div>
  );
}
