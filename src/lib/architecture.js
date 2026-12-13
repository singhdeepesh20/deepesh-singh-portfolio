// Single source for Niramaya's architecture, shared by the 2D diagram and the 3D explorer.
export const W = 140;
export const H = 52;

export const NODES = [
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

export const EDGES = [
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


// Positions in world units for the 3D explorer (x: left→right through the system, y: up, z: depth).
export const POS3D = {
  web: [-4.6, 0, 1.2], api: [-1.6, 0, 0.6], s3: [1.3, 1.9, -0.4], pg: [1.3, 0, 0], qdrant: [1.3, -1.9, 0.5],
  worker: [4.3, 1.9, -1.1], embed: [4.3, 0, -0.6], llm: [4.3, -1.9, 0.1],
};

// Ordered hops for "follow the data". Each hop is [from, to, caption].
export const FLOWS = {
  upload: {
    label: "Upload a report",
    hops: [
      ["web", "api", "POST /documents/upload: signature check"],
      ["api", "s3", "Bytes to private S3"],
      ["api", "pg", "Document + job in one transaction"],
      ["worker", "pg", "Worker claims job (lease)"],
      ["s3", "worker", "Fetch source bytes"],
      ["worker", "pg", "Pages, values, provenance, chunks"],
      ["worker", "embed", "Embed chunks locally"],
      ["embed", "qdrant", "Upsert vectors (optional)"],
    ],
  },
  ask: {
    label: "Ask a question",
    hops: [
      ["web", "api", "POST /health/ask: user from JWT"],
      ["api", "qdrant", "Vector candidates, tenant-filtered"],
      ["api", "pg", "Full-text + SQL re-validation, RRF"],
      ["api", "llm", "Bounded, tagged evidence (if any)"],
      ["llm", "api", "Answer with [E#] markers"],
      ["api", "web", "Answer + citations + status"],
    ],
  },
};
