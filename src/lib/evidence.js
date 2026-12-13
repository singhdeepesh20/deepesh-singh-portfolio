// Evidence model for the hiring-competency matrix, FDE workflow, AI-engineering
// capabilities, decision log and gap analysis. Rules:
//  - A status is earned by code/tests/docs a reviewer can open, never by naming a technology.
//  - "missing" says what a skeptical interviewer would still ask for.
import { NIRAMAYA_REPO, src, tree } from "./content";

const commit = (sha) => `${NIRAMAYA_REPO}/commit/${sha}`;

export const STATUS = {
  demonstrated: { label: "Demonstrated", className: "status-done", note: "Implementation and evidence a reviewer can open." },
  partial: { label: "Partially demonstrated", className: "status-partial", note: "Some implementation exists; proof is incomplete." },
  learning: { label: "Learning", className: "status-planned", note: "Knowledge or small experiments; not enough implementation." },
  none: { label: "Not demonstrated", className: "status-none", note: "No sufficient evidence yet." },
};

// ───────────────────────── Research ─────────────────────────
// Public postings read on 14 Dec 2026. Requirements differ by team and change often.
export const SOURCES = [
  { org: "OpenAI", title: "Forward Deployed Engineer postings (SF, NYC, London, Munich)", href: "https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/" },
  { org: "Anthropic", title: "Forward Deployed Engineer, Applied AI", href: "https://www.anthropic.com/careers/jobs/4985877008" },
  { org: "Google DeepMind", title: "Software Engineer, Applied AI Agents", href: "https://google.com/about/careers/applications/jobs/results/74956705875534534-software-engineer" },
  { org: "NVIDIA", title: "AI / agentic engineering internship postings", href: "https://jobs.anitab.org/companies/nvidia/jobs/77866260-software-engineering-intern-ai-tools-fall-2026" },
  { org: "Microsoft", title: "Applied AI/ML software engineering intern postings", href: "https://jobs.anitab.org/companies/microsoft/jobs/57966236-software-engineer-applied-ai-ml-intern-opportunities-for-university-students-redmond" },
  { org: "Palantir", title: "Forward Deployed Software Engineer, New Grad", href: "https://jobs.lever.co/palantir/d1ac83d0-e923-42a5-8e6d-58dd0cab25ca" },
  { org: "Industry analysis", title: "What 1,000+ job descriptions reveal about the AI Engineer role", href: "https://alexeyondata.substack.com/p/what-1000-job-descriptions-reveal" },
];

export const FRAMEWORK = {
  common: [
    "Ships working software end to end, not notebooks",
    "Strong Python (and often TypeScript) engineering",
    "Builds on LLMs: RAG, tool use, structured outputs",
    "Treats evaluation as part of the build, not an afterthought",
    "Owns reliability: failure handling, security, debugging",
    "Explains trade-offs clearly in writing",
  ],
  fde: [
    "Embeds with a customer and maps their real problem",
    "Scopes and sequences delivery under time pressure",
    "Integrates with the customer's existing systems",
    "Writes production code across frontend and backend",
    "Feeds field learnings back to product and research",
  ],
  ai: [
    "Designs retrieval and measures its quality",
    "Builds evaluation datasets and auto-graders",
    "Controls latency, cost and failure modes in production",
    "Instruments systems: traces, metrics, quality signals",
    "Understands serving and inference constraints",
  ],
  caveats: [
    "Most full-time FDE postings ask for several years of customer-facing engineering. For a student the realistic targets are FDE internships, new-grad FDE programmes (Palantir runs both), and AI-engineering internships.",
    "Each company weighs these differently. DeepMind's applied postings stress evaluation suites; Anthropic's FDE posting mentions delivering MCP servers and agent skills; NVIDIA's intern postings stress RAG, vector databases and agent frameworks.",
  ],
};

// ───────────────────────── Matrices ─────────────────────────
export const FDE_MATRIX = [
  {
    competency: "Customer problem discovery",
    status: "partial",
    evidence: "Framed the problem and its failure modes (scattered reports; chatbots that answer without evidence) and wrote explicit non-goals.",
    proof: [{ label: "Project overview", href: src("docs/01-project-overview.md") }],
    missing: "No interviews with real patients, caregivers or clinic staff. The problem is reasoned, not discovered.",
    improve: "Interview 5 caregivers or clinic staff; publish anonymised notes and how they changed the backlog.",
  },
  {
    competency: "Ambiguous requirements → specification",
    status: "demonstrated",
    evidence: "Turned “help people understand reports” into requirements, non-goals, a document state machine and an open-questions list for operators.",
    proof: [{ label: "Requirements & scope", href: src("docs/02-requirements-and-scope.md") }, { label: "State machine", href: src("docs/15-document-state-machine.md") }],
    missing: "Requirements were not validated with a stakeholder.",
    improve: "Pair the spec with a one-page stakeholder sign-off in the FDE project below.",
  },
  {
    competency: "Customer communication",
    status: "partial",
    evidence: "Strong written communication: 80 docs, ADRs, runbooks, a threat model, and this case study.",
    proof: [{ label: "docs/", href: tree("docs") }],
    missing: "No customer-facing demos, calls or handovers.",
    improve: "Record a 5-minute demo and write a handover doc for a real user.",
  },
  {
    competency: "Rapid prototyping",
    status: "partial",
    evidence: "Several small single-user RAG prototypes (Streamlit, LangChain, FAISS) alongside Niramaya.",
    proof: [{ label: "LegalEagle", href: "https://github.com/singhdeepesh20/LegalEagle" }, { label: "DocuMind", href: "https://github.com/singhdeepesh20/DocuMind" }],
    missing: "Speed isn't evidenced: no time-boxed build log or customer-driven iteration.",
    improve: "Do a 48-hour build for a real request and publish the commit timeline and what was cut.",
  },
  {
    competency: "AI application development",
    status: "demonstrated",
    evidence: "Niramaya: document pipeline, hybrid retrieval, evidence-bounded generation, cited answers, insufficient-evidence path.",
    proof: [{ label: "app/health/", href: tree("app/health") }, { label: "Case study", href: "/work/niramaya-ai" }],
    missing: "Not running anywhere a reviewer can try it.",
    improve: "Deploy a synthetic-data demo (see gap #2).",
  },
  {
    competency: "Enterprise API integrations",
    status: "partial",
    evidence: "S3 (boto3), Qdrant and a Groq-compatible LLM API, each behind an adapter with test fakes and timeouts.",
    proof: [{ label: "S3 adapter", href: src("app/storage/s3.py") }, { label: "Vector store", href: src("app/health/vector_store.py") }],
    missing: "No OAuth-based connector, webhook, SSO or sync with a system someone else owns.",
    improve: "Add a Google Drive ingest connector: OAuth, incremental sync, idempotent re-ingest, revoked-token handling.",
  },
  {
    competency: "Workflow automation",
    status: "partial",
    evidence: "Upload → extract → review → index runs automatically with retries, leases and explicit states.",
    proof: [{ label: "Worker", href: src("app/documents/worker.py") }],
    missing: "No business workflow automated for someone, and no agentic or tool-calling automation.",
    improve: "Automate one real recurring task for a user and measure time saved.",
  },
  {
    competency: "Backend engineering",
    status: "demonstrated",
    evidence: "FastAPI REST API under /api/v1, 10 PostgreSQL tables, 7 migrations, RLS, outbox worker, CSRF-protected cookie sessions.",
    proof: [{ label: "Endpoint inventory", href: src("docs/reference/endpoint-inventory.md") }, { label: "Migrations", href: tree("alembic/versions") }],
    missing: "Not exercised under real load.",
    improve: "Load-test the ask and upload paths; publish p50/p95 by stage.",
  },
  {
    competency: "Deployment & debugging",
    status: "partial",
    evidence: "Dockerfiles, Compose, CI (lint, audit, tests, migrations on PostgreSQL 16, image builds) and a Render staging blueprint. Real bugs found and fixed (see the case study).",
    proof: [{ label: "CI", href: src(".github/workflows/backend.yml") }, { label: "render.yaml", href: src("render.yaml") }],
    missing: "No live deployment, so no production debugging, logs or incident.",
    improve: "Stand up staging on synthetic data; write one post-incident note from a real failure.",
  },
  {
    competency: "Technical ownership",
    status: "demonstrated",
    evidence: "Sole author of Niramaya: 286 commits from Jun to Nov 2026, covering scope, backend, frontend, tests, CI and docs.",
    proof: [{ label: "Commit history", href: `${NIRAMAYA_REPO}/commits/main` }],
    missing: "Ownership of something other people depend on.",
    improve: "Ship the FDE project to a real user and support it for a month.",
  },
  {
    competency: "Adaptability",
    status: "partial",
    evidence: "Worked across Python backend, TypeScript frontend, SQL/migrations, Docker and CI in one project, coming from a robotics degree.",
    proof: [{ label: "frontend/", href: tree("frontend") }, { label: "app/", href: tree("app") }],
    missing: "No evidence of adapting to someone else's stack or domain constraints.",
    improve: "Contribute to an existing open-source codebase; build on a stack you didn't choose.",
  },
  {
    competency: "Business needs → technical outcomes",
    status: "none",
    evidence: "None yet. Niramaya has no stakeholder or outcome metric.",
    proof: [],
    missing: "A success metric agreed up front and measured after delivery.",
    improve: "The FDE project below is designed to close exactly this gap.",
  },
];

export const AI_MATRIX = [
  { competency: "Python & software engineering", status: "demonstrated", evidence: "Typed FastAPI/Pydantic, async SQLAlchemy, ruff-clean, hash-locked dependencies, 93 tests.", proof: [{ label: "tests/", href: tree("tests") }], missing: "No type-checker (mypy/pyright) in CI.", improve: "Add pyright to CI and fix findings." },
  { competency: "LLM application development", status: "partial", evidence: "Generation adapter with timeouts, bounded context, [E#] citations, evidence-only mode.", proof: [{ label: "assistant.py", href: src("app/health/assistant.py") }], missing: "Tested with fakes only; no recorded run against a live model.", improve: "Record a live run on synthetic data with prompts, outputs and token counts." },
  { competency: "RAG architecture", status: "demonstrated", evidence: "Page-local chunking, local embeddings, PostgreSQL full-text + Qdrant, reciprocal-rank fusion, SQL re-validation.", proof: [{ label: "repository.py", href: src("app/health/repository.py") }, { label: "chunking.py", href: src("app/health/chunking.py") }], missing: "No reranker; parameters untuned.", improve: "Tune with the eval harness (gap #1)." },
  { competency: "Agents & tool calling", status: "learning", evidence: "Explored in earlier LangChain prototypes; Niramaya has no agent loop.", proof: [], missing: "No tool-calling system with structured outputs, guardrails and tests.", improve: "Expose Niramaya's authorized search as a tool via an MCP server, with per-user auth and tests." },
  { competency: "Data processing pipelines", status: "demonstrated", evidence: "PyMuPDF text and tables, optional Tesseract OCR, deterministic versioned extraction rules, provenance, review states.", proof: [{ label: "extraction.py", href: src("app/documents/extraction.py") }], missing: "Coverage of real report formats is unmeasured.", improve: "Build a synthetic report corpus; report extraction precision/recall per analyte." },
  { competency: "Retrieval quality", status: "partial", evidence: "Hybrid retrieval designed for exact medical tokens and paraphrase.", proof: [{ label: "Retrieval docs", href: src("docs/18-rag-retrieval-and-generation.md") }], missing: "No recall@k, MRR or lexical-vs-hybrid comparison.", improve: "Labelled question set → recall@5, MRR, lexical vs hybrid." },
  { competency: "Model evaluation", status: "none", evidence: "Functional tests only.", proof: [], missing: "No faithfulness, citation accuracy or hallucination measurement.", improve: "LLM-as-judge plus human spot checks on 50 Q/A pairs; publish the method and results." },
  { competency: "Backend & distributed systems", status: "demonstrated", evidence: "Transactional outbox, SKIP LOCKED leases with renewal, bounded backoff, idempotent UUIDv5 chunk IDs, cross-store deletion jobs.", proof: [{ label: "worker.py", href: src("app/documents/worker.py") }], missing: "Single-node only; no multi-replica behaviour tested.", improve: "Run two workers under fault injection; show no duplicate results." },
  { competency: "Model serving & inference", status: "learning", evidence: "Sentence-Transformers runs in-process for embeddings.", proof: [{ label: "embeddings.py", href: src("app/health/embeddings.py") }], missing: "No serving infrastructure, batching or GPU work.", improve: "Serve embeddings behind a small batched inference endpoint; measure throughput." },
  { competency: "Latency & cost optimisation", status: "partial", evidence: "Cost-aware design: local embeddings, 12,000-char context cap, top-k 5, no LLM call on empty retrieval.", proof: [{ label: "config.py", href: src("app/core/config.py") }], missing: "Nothing is measured.", improve: "Instrument per-stage latency and tokens per answer; publish a before/after." },
  { competency: "Security & reliability", status: "demonstrated", evidence: "Argon2, JWT algorithm pinning, CSRF double-submit, RLS, IDOR matrix, prompt-injection-aware prompt, graceful degradation.", proof: [{ label: "Security tests", href: src("tests/test_security_hardening.py") }, { label: "Threat model", href: src("docs/35-threat-model.md") }], missing: "No external review or penetration test.", improve: "Invite a peer security review; fix and publish findings." },
  { competency: "Testing & observability", status: "partial", evidence: "93 targeted tests and CI; structured processing events and stage runs in the database.", proof: [{ label: "Testing strategy", href: src("docs/24-testing-strategy.md") }], missing: "No metrics, tracing or alerting; /health checks only the database.", improve: "Add OpenTelemetry traces and a dashboard for latency, failures and answer status." },
  { competency: "System architecture", status: "demonstrated", evidence: "Clear component boundaries, 6 ADRs, 11 diagrams, documented failure boundaries.", proof: [{ label: "ADRs", href: tree("docs/decisions") }, { label: "Diagrams", href: tree("docs/diagrams") }], missing: "ADR rationale was written after the fact.", improve: "Write ADRs at decision time, including rejected options." },
  { competency: "Engineering trade-offs", status: "demonstrated", evidence: "Each major choice states its cost: outbox vs broker, deterministic vs LLM extraction, SQL re-validation.", proof: [{ label: "Decision log", href: "/decisions" }], missing: "Trade-offs aren't backed by measurements yet.", improve: "Attach a measurement to the two biggest trade-offs." },
];

// ───────────────────────── FDE workflow ─────────────────────────
export const FDE_WORKFLOW = [
  { stage: "Understand the problem", did: "Mapped why medical information gets lost: many formats, many years, no provenance, and chatbots that answer anyway.", why: "A wrong medical answer is worse than no answer, so “trust” became the core requirement.", decision: "Make evidence, not generation, the product.", proof: { label: "Project overview", href: src("docs/01-project-overview.md") }, honest: null },
  { stage: "Discover requirements", did: "Wrote requirements, explicit non-goals (no diagnosis, no clinical claims) and open questions for an operator.", why: "Non-goals stop scope creep into territory I can't validate.", decision: "Separate what I can decide from what an operator or clinician must decide.", proof: { label: "Requirements & scope", href: src("docs/02-requirements-and-scope.md") }, honest: "Requirements came from my own analysis, not user interviews." },
  { stage: "Identify constraints", did: "Listed sensitive data, messy scans, a zero budget and unreliable dependencies.", why: "Constraints decide architecture before features do.", decision: "Local embeddings; LLM optional; PostgreSQL doubles as queue and lexical index.", proof: { label: "Security & privacy", href: src("docs/21-security-and-privacy.md") }, honest: null },
  { stage: "Design the solution", did: "Component boundaries, a document state machine, an authorization model, 11 diagrams.", why: "Designing the failure states up front is cheaper than retrofitting them.", decision: "Authorize evidence before it reaches a model (ADR-0006).", proof: { label: "ADRs", href: tree("docs/decisions") }, honest: null },
  { stage: "Build a prototype", did: "Built incrementally: the 7 migrations go users → user-scoped data → S3 documents → processing → deterministic results → RAG indexing → generation status.", why: "Each layer works and is tested before the next depends on it.", decision: "Ship lexical retrieval first; make vectors and the LLM additive.", proof: { label: "Migration history", href: tree("alembic/versions") }, honest: null },
  { stage: "Integrate systems", did: "S3, Qdrant and an LLM API behind adapters; frontend with credentialed fetch and CSRF token sync.", why: "Adapters let tests run with fakes and let a deployment swap providers.", decision: "Every external call has a timeout and a degraded mode.", proof: { label: "S3 adapter", href: src("app/storage/s3.py") }, honest: null },
  { stage: "Test real-world scenarios", did: "Two-user IDOR matrix, prompt injection inside documents, OCR missing, vector store down, LLM timeout.", why: "These are the failures that would actually hurt a user.", decision: "Test boundaries, not just happy paths.", proof: { label: "Isolation tests", href: src("tests/test_health_isolation.py") }, honest: null },
  { stage: "Evaluate results", did: "Functional verification: 93 tests, CI migration and RLS checks.", why: "Correctness and isolation come before quality tuning.", decision: "Publish “not measured” rather than a made-up number.", proof: { label: "Testing strategy", href: src("docs/24-testing-strategy.md") }, honest: "Retrieval and answer quality are not evaluated yet. This is the top gap." },
  { stage: "Improve from feedback", did: "Fixed real defects found in review and CI: lexical chunks lost when vector indexing failed, citations lost on history refresh, worker not shutting down cleanly.", why: "Each fix closed a gap between how the system should degrade and how it did.", decision: "Add a regression test with every fix.", proof: { label: "Fix: preserve lexical chunks", href: commit("4a65d0b") }, honest: "Feedback came from my own testing and CI, not from users." },
  { stage: "Deliver & document", did: "Runbooks, a release checklist, a deployment guide, a Render staging blueprint and a known-limitations doc.", why: "Someone else should be able to run, debug and judge the system without me.", decision: "Document limitations as prominently as features.", proof: { label: "Known limitations", href: src("docs/32-known-limitations-and-roadmap.md") }, honest: "Not yet delivered to, or operated for, a real user." },
];

export const FDE_PROJECT = {
  title: "Proposed next build: a deployed document assistant for a real organisation",
  why: "Niramaya proves I can build. It doesn't prove I can deliver for someone else. This project is scoped to produce exactly that evidence.",
  steps: [
    "Find one real user with a document-heavy workflow (a college department's notices and circulars, a small clinic's SOPs, or an NGO's policy library).",
    "Run 3–5 discovery conversations; write a one-page problem statement and success metric they agree to.",
    "Integrate with where their documents already live (Google Drive via OAuth, with incremental sync).",
    "Reuse Niramaya's pipeline and user-scoped retrieval; expose search as a tool through an MCP server.",
    "Build an evaluation set from their real questions; measure retrieval and answer quality before launch.",
    "Deploy, instrument latency and failures, support it for 4 weeks, and publish a handover doc and a results write-up.",
  ],
  evidence: ["Signed-off problem statement", "Eval report with method and numbers", "Live URL plus traces and dashboard", "Post-launch notes: what broke, what changed"],
};

// ───────────────────────── AI engineering capabilities ─────────────────────────
export const AI_CAPABILITIES = [
  { title: "LLM application architecture", status: "partial", concept: "Treat the model as one bounded, replaceable component with timeouts, budgets and a fallback.", where: "Niramaya ask endpoint", how: "Retrieval → bounded evidence (≤12,000 chars) → optional generation → stored with a generation status.", proof: { label: "router.py", href: src("app/health/router.py") }, learned: "Deciding what happens when the model isn't called is as much design work as the prompt." },
  { title: "RAG pipeline", status: "demonstrated", concept: "Ground answers in retrieved passages so they can be cited, updated and deleted.", where: "Niramaya indexing and retrieval", how: "Page-local 1,200/160 chunks with UUIDv5 IDs; MiniLM 384-d embeddings; full-text + vectors fused with RRF (k=60).", proof: { label: "indexing.py", href: src("app/health/indexing.py") }, learned: "Deterministic chunk IDs made retries and re-indexing safe — idempotency matters in RAG too." },
  { title: "Retrieval evaluation", status: "none", concept: "Measure whether the right passage is retrieved (recall@k, MRR) before tuning anything.", where: "Planned for Niramaya", how: "Not implemented yet.", proof: null, learned: "Without a labelled set, every chunking or fusion change is a guess." },
  { title: "LLM evaluation", status: "none", concept: "Score faithfulness and citation accuracy of generated answers against evidence.", where: "Planned", how: "Not implemented yet.", proof: null, learned: "Prompt constraints reduce unsupported answers; they don't prove entailment." },
  { title: "Agents & tool calling", status: "learning", concept: "Let a model choose and call tools in a loop, with typed arguments and guardrails.", where: "Earlier LangChain prototypes", how: "Not in Niramaya.", proof: null, learned: "Planned as an MCP server exposing user-scoped search, so authorization stays server-side." },
  { title: "Structured outputs", status: "partial", concept: "Constrain outputs to a schema so downstream code can trust them.", where: "Niramaya API contracts", how: "Pydantic response models (answer, citations, evidence, generation_status); [E#] citation markers in model text.", proof: { label: "dtos.py", href: src("app/health/dtos.py") }, learned: "Model text itself isn't schema-validated yet; citations are built server-side instead." },
  { title: "Data processing", status: "demonstrated", concept: "Turn messy inputs into reproducible, provenance-tracked records.", where: "Niramaya worker", how: "PyMuPDF text/tables, optional OCR, versioned deterministic rules, warnings → review_required.", proof: { label: "extraction.py", href: src("app/documents/extraction.py") }, learned: "Routing ambiguity to review beats guessing." },
  { title: "Reliability", status: "demonstrated", concept: "Degrade instead of failing when dependencies break.", where: "Niramaya retrieval and worker", how: "Vector failure → lexical only; leases with renewal; bounded backoff; clean shutdown on SIGTERM.", proof: { label: "worker.py", href: src("app/documents/worker.py") }, learned: "My first version discarded lexical chunks when vector indexing failed. A test caught the gap; the fix kept search available." },
  { title: "Security", status: "demonstrated", concept: "Make authorization independent of the model and the vector index.", where: "Niramaya", how: "JWT-derived owner, RLS, SQL re-validation of vector hits, CSRF, prompt-injection-aware prompt.", proof: { label: "ADR-0006", href: src("docs/decisions/0006-authorize-before-generation.md") }, learned: "Similarity is not authorization." },
  { title: "Latency & cost", status: "partial", concept: "Know the p95 and the cost per request before optimising.", where: "Niramaya design", how: "Local embeddings (no per-call cost), capped context, no LLM call on empty retrieval, transaction released before remote calls.", proof: { label: "config.py", href: src("app/core/config.py") }, learned: "Design choices are cheap to claim. I still need measurements to back them." },
];

// ───────────────────────── Decision log ─────────────────────────
export const DECISION_LOG = [
  {
    id: "rag-vs-finetune",
    title: "RAG instead of fine-tuning",
    problem: "Answers must come from one user's private, changing records, and must be citable and deletable.",
    options: ["Fine-tune a model on report data", "Long-context prompting with whole documents", "Retrieval-augmented generation"],
    choice: "RAG over per-user chunks stored in PostgreSQL, with an optional LLM.",
    why: "Weights can't be scoped per user, revoked on deletion or cited. Long context sends whole documents and doesn't scale across years of reports.",
    tradeoffs: "Answer quality is capped by extraction and retrieval quality.",
    risks: "A retrieval miss looks like “not in your records” even when the fact exists.",
    improve: "Measure recall@k so misses are visible, not silent.",
    proof: { label: "ADR-0006", href: src("docs/decisions/0006-authorize-before-generation.md") },
  },
  {
    id: "hybrid",
    title: "Hybrid retrieval instead of vector-only",
    problem: "Medical questions mix exact tokens (HbA1c, TSH, dates) with paraphrase (“sugar levels”).",
    options: ["Vector-only", "Lexical-only", "Hybrid with rank fusion"],
    choice: "PostgreSQL full-text plus Qdrant vectors, fused with reciprocal-rank fusion (k=60); a “latest” query intent sorts by document date.",
    why: "Lexical search catches exact analytes; vectors catch paraphrase; RRF avoids comparing scores from different systems.",
    tradeoffs: "Two retrieval paths to maintain; no learned reranker.",
    risks: "Fusion weights are untuned, so hybrid might not beat lexical-only on this data.",
    improve: "Run lexical vs hybrid on a labelled set and publish the result either way.",
    proof: { label: "repository.py", href: src("app/health/repository.py") },
  },
  {
    id: "extraction",
    title: "Deterministic extraction separate from the LLM",
    problem: "Extracted lab values are persisted and shown as facts.",
    options: ["LLM extraction to JSON", "Rules first, LLM fallback", "Deterministic rules with provenance"],
    choice: "Local PyMuPDF/OCR plus explicit, versioned rules; Q&A is a separate, optional service.",
    why: "Same input gives the same output, every value records its rule and page, no document leaves the system, and extraction works with no LLM.",
    tradeoffs: "Finite coverage: unknown layouts go to review.",
    risks: "Rules can silently mis-parse a new lab's format.",
    improve: "Synthetic report corpus with per-analyte precision/recall; consider LLM fallback only into review, never auto-accepted.",
    proof: { label: "ADR-0003", href: src("docs/decisions/0003-deterministic-extraction.md") },
  },
  {
    id: "postgres",
    title: "PostgreSQL as the canonical store",
    problem: "Users, documents, findings, jobs and chat history need relations, transactions and owner checks.",
    options: ["Vector DB as primary store", "Document DB + vector DB", "PostgreSQL canonical + S3 bytes + rebuildable vector index"],
    choice: "PostgreSQL is authoritative (with RLS); S3 holds bytes; Qdrant is a rebuildable index.",
    why: "One place decides ownership and state; the index can be dropped and rebuilt.",
    tradeoffs: "Cross-store consistency (S3, Qdrant) needs deletion jobs and cleanup.",
    risks: "SQLite tests don't prove PostgreSQL-specific RLS behaviour (CI covers schema, not the runtime role).",
    improve: "RLS integration tests using a least-privilege runtime role.",
    proof: { label: "ADR-0001", href: src("docs/decisions/0001-postgresql-canonical-store.md") },
  },
  {
    id: "async",
    title: "Background processing instead of synchronous",
    problem: "OCR and indexing can take far longer than an HTTP request should stay open.",
    options: ["Process in the request", "Message broker (Redis/SQS) + workers", "PostgreSQL outbox + leased workers"],
    choice: "Commit document and job atomically; workers claim with FOR UPDATE SKIP LOCKED, 300-second leases, renewal, and 5 attempts with 5 s → 1 h backoff.",
    why: "No lost jobs if the API dies; one fewer service to run.",
    tradeoffs: "Throughput is bounded by polling and locking.",
    risks: "Retried side effects must stay idempotent.",
    improve: "Measure queue latency under load; move to a broker only if the numbers demand it.",
    proof: { label: "ADR-0005", href: src("docs/decisions/0005-database-outbox-worker.md") },
  },
  {
    id: "isolation",
    title: "Authorization below the UI and the vector index",
    problem: "A relevant passage can still be an unauthorized passage.",
    options: ["Filter in the frontend", "Trust vector-store payload filters", "Server-owned identity + RLS + SQL re-validation"],
    choice: "Owner from the verified JWT only; app filters plus RLS; Qdrant hits re-resolved in SQL before entering the prompt or citations.",
    why: "Defense in depth; prompts are not a security boundary.",
    tradeoffs: "An extra query per question; metadata sync across stores.",
    risks: "A future query that forgets the owner filter, mitigated by RLS and the IDOR test matrix.",
    improve: "Property-based tests generating random multi-user datasets.",
    proof: { label: "IDOR matrix test", href: src("tests/test_security_hardening.py") },
  },
  {
    id: "evaluation",
    title: "Evaluation instead of judging answers by eye",
    problem: "Answers that look good aren't evidence of quality.",
    options: ["Manual spot checks", "Labelled retrieval set + metrics", "LLM-as-judge plus human calibration"],
    choice: "Open decision. So far only functional tests exist; the plan is a labelled set plus LLM-as-judge, calibrated with human review.",
    why: "Hiring teams and users both need numbers with a method behind them.",
    tradeoffs: "Building a good labelled set takes real time.",
    risks: "Synthetic questions may not reflect real ones.",
    improve: "This is gap #1 in the analysis below.",
    proof: null,
    open: true,
  },
];

// ───────────────────────── Engineering knowledge ─────────────────────────
export const KNOWLEDGE = [
  { area: "Database systems", status: "demonstrated", evidence: "Schema design across 10 tables, Alembic migrations, row-level security, full-text search (ts_rank_cd), SELECT … FOR UPDATE SKIP LOCKED.", href: tree("alembic/versions") },
  { area: "Concurrency & OS concepts", status: "partial", evidence: "Row leases with renewal, asyncio cancellation, clean SIGTERM shutdown releasing the DB pool.", href: commit("d802d51") },
  { area: "Distributed-systems patterns", status: "partial", evidence: "Transactional outbox, idempotent IDs, retry with bounded backoff, cross-store deletion; single-node only.", href: src("docs/decisions/0005-database-outbox-worker.md") },
  { area: "Networking & web security", status: "partial", evidence: "HTTP auth flows, cookies, CSRF double-submit, origin checks, security headers, presigned URLs.", href: src("docs/security.md") },
  { area: "AI system architecture", status: "demonstrated", evidence: "End-to-end RAG system design with documented failure boundaries.", href: src("docs/03-system-architecture.md") },
  { area: "LLM evaluation", status: "learning", evidence: "Method designed (recall@k, MRR, faithfulness); not implemented.", href: null },
  { area: "Data structures & algorithms", status: "learning", evidence: "Coursework and interview practice; no public evidence here yet.", href: null },
];

// ───────────────────────── Gap analysis ─────────────────────────
export const GAPS = [
  { priority: 1, gap: "Retrieval & answer-quality evaluation", tracks: "AI Eng · FDE", learn: "recall@k, MRR, faithfulness, LLM-as-judge calibration", build: "A labelled synthetic question set for Niramaya with an eval CLI that runs in CI", publish: "Eval report: method, dataset, lexical vs hybrid, failure examples", impact: "The most-cited AI-engineering skill in postings; turns “I designed hybrid retrieval” into “hybrid improved recall@5 from X to Y.”" },
  { priority: 2, gap: "Live deployment + observability", tracks: "FDE · AI Eng", learn: "OpenTelemetry, structured logging, deploy pipelines", build: "Synthetic-data staging deployment with traces and per-stage latency", publish: "Live URL, dashboard screenshot, one post-incident note", impact: "Moves “deployment & debugging” from partial to demonstrated; lets a recruiter click and try it." },
  { priority: 3, gap: "Real stakeholder delivery", tracks: "FDE", learn: "Discovery interviews, scoping, success metrics", build: "The proposed FDE project for a real organisation", publish: "Problem statement, results write-up, handover doc", impact: "The only way to evidence customer discovery and business outcomes, the core FDE signals." },
  { priority: 4, gap: "Tool calling / agents", tracks: "AI Eng · FDE", learn: "MCP, tool schemas, agent guardrails", build: "An MCP server exposing Niramaya's user-scoped search, with auth and tests", publish: "Repo plus a note on keeping authorization server-side", impact: "Matches explicit asks in Anthropic's FDE posting and NVIDIA's agentic internships." },
  { priority: 5, gap: "Latency & cost measurement", tracks: "AI Eng", learn: "Profiling, p95 budgets, token accounting", build: "Per-stage timing and token logging on the ask path", publish: "Before/after table for one optimisation", impact: "Shows production thinking with numbers, not just design intent." },
  { priority: 6, gap: "Enterprise integration", tracks: "FDE", learn: "OAuth 2.0, webhooks, incremental sync", build: "Google Drive ingest connector", publish: "Integration note covering failure modes", impact: "Shows you can plug into systems a customer already uses." },
  { priority: 7, gap: "Open-source contribution", tracks: "Both", learn: "Working in someone else's codebase", build: "A merged PR to a RAG, eval or FastAPI-ecosystem project", publish: "Link to the merged PR", impact: "Independent proof of code quality and collaboration." },
];

export const DEBUGGING = [
  {
    title: "Vector indexing failure silently removed keyword search",
    symptom: "When the embedding model or Qdrant failed, indexing recorded a failure and discarded the chunks, so the document vanished from all search, including lexical.",
    cause: "The failure path skipped persisting chunks to PostgreSQL.",
    fix: "Persist chunks with indexing_status=\"failed\" so owner-scoped keyword retrieval keeps working while vector indexing is retried. Added regression tests.",
    href: commit("4a65d0b"),
    date: "15 Oct 2026",
  },
  {
    title: "Worker ignored container stop signals",
    symptom: "Stopping the worker container could interrupt a job mid-stage and leave the database pool open.",
    cause: "An unconditional while True / sleep loop with no stop path.",
    fix: "Map SIGTERM/SIGINT to an asyncio stop event, wait on it instead of sleeping, and dispose the engine on exit. Test added.",
    href: commit("d802d51"),
    date: "19 Oct 2026",
  },
  {
    title: "Citations disappeared after the chat refreshed",
    symptom: "Evidence excerpts shown with a fresh answer vanished a moment later.",
    cause: "The history endpoint stores citations but not excerpts; refreshing history replaced the live entry.",
    fix: "Match the persisted reply to the live one and keep the live evidence in page memory.",
    href: commit("828e25e"),
    date: "17 Oct 2026",
  },
];
