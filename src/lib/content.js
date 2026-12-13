// Single source of truth for portfolio claims. Every "evidence" entry must
// point at something a reviewer can open. Keep "gap" honest when evidence is missing.

export const NIRAMAYA_REPO = "https://github.com/singhdeepesh20/Niramaya-AI";
export const src = (path) => `${NIRAMAYA_REPO}/blob/main/${path}`;
export const tree = (path) => `${NIRAMAYA_REPO}/tree/main/${path}`;

// Verified by running the suite locally; update the date when you re-run it.
export const VERIFICATION = {
  date: "2026-12-14",
  dateLabel: "14 Dec 2026",
  command: "python -m pytest -q && ruff check app tests",
  environment: "Python 3.12, locked requirements-dev.txt, SQLite + service fakes",
  result: "93 passed · ruff: all checks passed",
};

export const PROOF_STATS = [
  { value: "93", label: "backend tests passing", detail: `pytest, run locally ${VERIFICATION.dateLabel}`, href: tree("tests") },
  { value: "7", label: "Alembic migrations", detail: "incl. row-level security on user tables", href: tree("alembic/versions") },
  { value: "6", label: "architecture decision records", detail: "PostgreSQL, S3, extraction, Qdrant, outbox, authz", href: tree("docs/decisions") },
  { value: "80", label: "design & ops documents", detail: "threat model, runbooks, data-flow catalog", href: tree("docs") },
];

export const INTRO =
  "I'm a third-year Robotics & Automation Engineering student who builds AI systems end to end. My main project, Niramaya AI, takes medical reports from upload to cited answers: a FastAPI and PostgreSQL backend, a leased worker for PDF and OCR extraction, hybrid retrieval over full-text search and Qdrant, and an LLM that is only called when authorized evidence exists. I focus on the parts that decide whether an AI system can be trusted: data isolation, failure handling and evaluation.";

// Smaller, earlier public repositories — shown as context, not as flagship work.
export const PROTOTYPES = [
  {
    name: "LegalEagle",
    summary: "Contract Q&A over an uploaded PDF with page-cited excerpts. Streamlit, LangChain, FAISS, local MiniLM embeddings, Groq.",
    href: "https://github.com/singhdeepesh20/LegalEagle",
    scope: "Single-user prototype",
  },
  {
    name: "DocuMind",
    summary: "Multi-document chat over PDFs and text files. Streamlit, LangChain, FAISS, pluggable LLM providers.",
    href: "https://github.com/singhdeepesh20/DocuMind",
    scope: "Single-user prototype",
  },
];

export const PLANNED_NOTES = [
  "Evaluating a RAG system before tuning it: building a labelled question set for Niramaya",
  "What a Forward Deployed Engineer actually does with an ambiguous problem",
  "Outbox + leases: background jobs without a message broker",
  "Prompt injection when the documents are the attack surface",
];
