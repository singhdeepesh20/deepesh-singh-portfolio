"use client";

import { useState } from "react";
import { src } from "@/lib/content";

const W = 140;
const H = 52;

const NODES = [
  { id: "web", x: 20, y: 164, title: "Next.js app", sub: "React · TypeScript",
    body: "Upload, document review, reports and the evidence-linked assistant. The UI is not a security boundary: every read is authorized again by the API.",
    files: ["frontend/app/assistant/page.tsx", "frontend/lib/api.ts"] },
  { id: "api", x: 200, y: 164, title: "FastAPI service", sub: "auth · routers · RAG",
    body: "Pydantic-validated routes, Argon2 + short-lived JWT, CSRF checks for cookie sessions, file-signature validation and per-IP rate limits. Derives the user from the token — never from the request body.",
    files: ["app/main.py", "app/health/router.py", "app/documents/router.py"] },
  { id: "s3", x: 400, y: 40, title: "Private S3", sub: "original bytes",
    body: "Source files live in a private bucket behind a storage adapter. PostgreSQL stores only the object key; downloads use short-lived presigned links.",
    files: ["app/storage/s3.py", "docs/decisions/0002-s3-source-storage.md"] },
  { id: "pg", x: 400, y: 164, title: "PostgreSQL", sub: "canonical · RLS · outbox",
    body: "The source of truth for users, documents, pages, findings, chunks, jobs and chat history. Row-level security on user tables. Also the job queue (outbox) and the full-text index for lexical retrieval.",
    files: ["app/health/models.py", "alembic/versions/", "docs/decisions/0001-postgresql-canonical-store.md"] },
  { id: "qdrant", x: 400, y: 288, title: "Qdrant", sub: "optional · rebuildable", optional: true,
    body: "Vector candidates only. Every query carries a server-owned tenant filter, and every hit is re-resolved in PostgreSQL before use. If Qdrant is down, retrieval falls back to full-text search.",
    files: ["app/health/vector_store.py", "docs/decisions/0004-qdrant-as-index.md"] },
  { id: "worker", x: 600, y: 40, title: "Document worker", sub: "leased jobs · retries",
    body: "Claims jobs with a row lease, renews it during slow stages, extracts text/tables with PyMuPDF (optional Tesseract OCR), applies deterministic extraction rules, then chunks and indexes. Retries with bounded exponential backoff.",
    files: ["app/documents/worker.py", "app/documents/extraction.py", "docs/decisions/0005-database-outbox-worker.md"] },
  { id: "embed", x: 600, y: 164, title: "Embeddings", sub: "MiniLM-L6-v2 · 384d", optional: true,
    body: "Sentence-Transformers runs locally — no document text leaves the system to be embedded. Page-local chunks of 1,200 chars with 160 overlap and deterministic UUIDv5 IDs make re-indexing idempotent.",
    files: ["app/health/embeddings.py", "app/health/chunking.py"] },
  { id: "llm", x: 600, y: 288, title: "LLM provider", sub: "optional · Groq API", optional: true,
    body: "Called only when authorized evidence exists. Receives at most 12,000 characters of tagged evidence and a prompt that treats documents as untrusted data. Without a provider the API returns evidence-only answers.",
    files: ["app/health/assistant.py", "docs/decisions/0006-authorize-before-generation.md"] },
];

const EDGES = [
  { from: "web", to: "api", d: "M160 190 H200", label: "JWT", lx: 166, ly: 182 },
  { from: "api", to: "s3", d: "M270 164 V66 H400", label: "upload", lx: 278, ly: 60 },
  { from: "api", to: "pg", d: "M340 190 H400", label: "", lx: 0, ly: 0 },
  { from: "api", to: "qdrant", d: "M300 216 V314 H400", label: "vector ids", lx: 308, ly: 306 },
  { from: "api", to: "llm", d: "M240 216 V362 H670 V340", label: "authorized evidence only", lx: 420, ly: 356 },
  { from: "worker", to: "s3", d: "M600 66 H540", label: "", lx: 0, ly: 0 },
  { from: "worker", to: "pg", d: "M620 92 V130 H470 V164", label: "claim · write results", lx: 478, ly: 124 },
  { from: "worker", to: "embed", d: "M670 92 V164", label: "chunks", lx: 676, ly: 132 },
  { from: "embed", to: "qdrant", d: "M600 206 L540 300", label: "upsert", lx: 574, ly: 268 },
];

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
