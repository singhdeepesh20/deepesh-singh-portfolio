import Link from "next/link";
import { FiArrowDown, FiArrowRight, FiArrowUpRight, FiClock, FiFileText, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import Shell from "@/components/site/Shell";
import CopyEmail from "@/components/site/CopyEmail";
import FdeStepper from "@/components/site/FdeStepper";
import Status from "@/components/site/Status";
import HeroCanvas from "@/components/three/HeroCanvas";
import Arch3D from "@/components/three/Arch3D";
import RagStory from "@/components/site/RagStory";
import ProductShowcase from "@/components/site/ProductShowcase";
import { PROFILE, resumeLink } from "@/lib/profile";
import { INTRO, NIRAMAYA_REPO, PROOF_STATS, PROTOTYPES, VERIFICATION, tree, src } from "@/lib/content";
import { AI_CAPABILITIES, DECISION_LOG, FDE_PROJECT, GAPS, KNOWLEDGE } from "@/lib/evidence";
import { ARTICLES } from "@/app/journal/articles";

const IMPLEMENTED = [
  ["Upload, signature validation, private S3", "done"],
  ["Leased background worker + state machine", "done"],
  ["PDF text/table extraction, optional OCR", "done"],
  ["Deterministic medical value extraction", "done"],
  ["Hybrid retrieval (full-text + vectors, RRF)", "done"],
  ["Per-user isolation (JWT, RLS, re-checks)", "done"],
  ["Cited answers / insufficient-evidence path", "done"],
  ["Retrieval & answer-quality evaluation", "planned"],
  ["Public deployment & live demo", "planned"],
];

const fmt = (date) => new Date(`${date}T12:00:00Z`).toLocaleDateString("en", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

export default function Home() {
  const resume = resumeLink();
  const notes = Object.entries(ARTICLES);

  return (
    <Shell>
      {/* ───────── Hero: cinematic stage ───────── */}
      <section className="stage" aria-labelledby="hero-title">
        <HeroCanvas />
        <div className="stage-vignette" aria-hidden="true" />
        <div className="container stage-content">
          <div className="hero-meta">
            {PROFILE.availability && <span className="chip"><span className="pulse-dot" aria-hidden="true" />{PROFILE.availability}</span>}
            <span className="chip"><FiMapPin aria-hidden="true" />{PROFILE.location}</span>
          </div>
          <p className="stage-name">Deepesh Singh</p>
          <h1 id="hero-title" className="stage-title">
            <span className="line"><span>I build AI systems</span></span>
            <span className="line"><span className="serif-em">that solve real problems.</span></span>
          </h1>
          <p className="stage-role">AI Engineer <span aria-hidden="true">·</span> Forward Deployed Engineer</p>
          <p className="stage-lead">I take ambiguous problems, design the system, build the backend and integrations, and show the evidence that it works.</p>
          <div className="hero-ctas">
            <Link className="btn btn-primary btn-lg" href="#work" data-magnetic>Explore my work <FiArrowRight aria-hidden="true" /></Link>
            <Link className="btn btn-lg btn-ghost" href="#contact" data-magnetic>Get in touch</Link>
          </div>
          <div className="hero-links">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" />GitHub</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" />LinkedIn</a>
            <a href={`mailto:${PROFILE.email}`}><FiMail aria-hidden="true" />Email</a>
            <a href={resume.href} {...(resume.download ? { download: true } : {})}><FiFileText aria-hidden="true" />{resume.label}</a>
            <Link href="/recruiters">Recruiter quick view →</Link>
          </div>
        </div>
        <a className="scroll-cue" href="#intro" aria-label="Scroll to introduction"><FiArrowDown aria-hidden="true" /></a>
      </section>

      {/* ───────── Intro + verified proof ───────── */}
      <section className="section intro" id="intro" aria-labelledby="intro-title">
        <div className="container">
          <div className="intro-grid" data-reveal>
            <p className="eyebrow"><b>Who I am</b></p>
            <h2 className="sr-only" id="intro-title">Introduction</h2>
            <p className="intro-text">{INTRO}</p>
          </div>
          <div className="featured-strip" data-reveal>
            <div className="featured-strip-top">
              <div>
                <strong>Verified evidence · Niramaya AI</strong>
                <p>Each number links to its source. Tests were run locally on {VERIFICATION.dateLabel}.</p>
              </div>
              <Link className="text-link" href="/#proof">How these were measured <FiArrowRight aria-hidden="true" /></Link>
            </div>
            <div className="stats">
              {PROOF_STATS.map((stat) => (
                <a className="stat" key={stat.label} href={stat.href} target="_blank" rel="noopener noreferrer">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-detail">{stat.detail}</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Review paths ───────── */}
      <section className="section" id="review" aria-labelledby="review-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow"><b>00</b> Reviewing this portfolio</p>
            <h2 className="section-title" id="review-title">Pick the depth you have time for.</h2>
          </div>
          <div className="paths" data-reveal data-reveal-stagger>
            <Link data-tilt="4" className="path" href="/recruiters">
              <span className="path-time"><FiClock aria-hidden="true" />30 seconds</span>
              <h3>Who, what, and how to reach me</h3>
              <ul><li>Identity and target roles</li><li>Strongest project</li><li>Capabilities with status</li><li>Résumé and contact</li></ul>
              <span className="text-link">Recruiter view <FiArrowRight aria-hidden="true" /></span>
            </Link>
            <Link data-tilt="4" className="path" href="/work/niramaya-ai">
              <span className="path-time"><FiClock aria-hidden="true" />2 minutes</span>
              <h3>What I built and how it works</h3>
              <ul><li>Problem and product</li><li>Interactive architecture</li><li>Key decisions and trade-offs</li><li>Verified results</li></ul>
              <span className="text-link">Niramaya case study <FiArrowRight aria-hidden="true" /></span>
            </Link>
            <Link data-tilt="4" className="path" href="/evidence">
              <span className="path-time"><FiClock aria-hidden="true" />5+ minutes</span>
              <h3>Evidence against the hiring bar</h3>
              <ul><li>FDE and AI-engineering matrices</li><li>Code, tests, real bug fixes</li><li>Decision log with risks</li><li>Gap analysis and plan</li></ul>
              <span className="text-link">Evidence matrix <FiArrowRight aria-hidden="true" /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── Flagship ───────── */}
      <section className="section" id="work" aria-labelledby="work-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow"><b>01</b> Flagship project</p>
            <h2 className="section-title" id="work-title">One system, built end to end.</h2>
            <p className="section-lead">Niramaya is where I practise the whole job: scoping, backend, retrieval, security, testing and documentation. 286 commits, sole author, Jun–Nov 2026.</p>
          </div>

          <article className="project" aria-labelledby="niramaya-title" data-reveal>
            <div className="project-head">
              <div>
                <span className="status status-neutral">Engineering prototype · not yet deployed publicly</span>
                <h3 id="niramaya-title" style={{ marginTop: 14 }}>Niramaya AI</h3>
                <p className="project-tagline">From scattered medical reports to a searchable, evidence-linked health record.</p>
                <div className="project-body">
                  <p><strong>Problem.</strong> Lab results and discharge summaries pile up as PDFs and phone photos across years. Finding one value, and trusting where it came from, is hard. A generic chatbot makes it worse: it answers confidently even when the record says nothing.</p>
                  <p><strong>Approach.</strong> Treat documents as the product. A durable pipeline extracts values with deterministic rules and page provenance. Retrieval is hybrid and scoped to the signed-in user at every layer. The LLM only ever sees authorized evidence: no evidence, no generation.</p>
                </div>
                <div className="project-tags">
                  {["Python", "FastAPI", "PostgreSQL + RLS", "Qdrant", "Sentence-Transformers", "PyMuPDF", "S3", "Next.js", "Docker", "GitHub Actions"].map((tag) => <span className="chip" key={tag}>{tag}</span>)}
                </div>
                <div className="project-actions">
                  <Link className="btn btn-primary" href="/work/niramaya-ai">Read the case study <FiArrowRight aria-hidden="true" /></Link>
                  <a className="btn" href={NIRAMAYA_REPO} target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" />Source</a>
                </div>
              </div>
              <ul className="impl-list" aria-label="Implementation status">
                <li className="impl-list-title"><span>Capability</span><span>Status</span></li>
                {IMPLEMENTED.map(([label, state]) => (
                  <li key={label}><span>{label}</span><span className={`status ${state === "done" ? "status-done" : "status-planned"}`}>{state === "done" ? "in repo" : "planned"}</span></li>
                ))}
              </ul>
            </div>
            <div className="project-diagram"><ProductShowcase /></div>
          </article>

          <div className="prototypes">
            <h3>Earlier prototypes</h3>
            <p>Smaller single-user RAG apps. Useful context, not flagship work.</p>
            <div className="proto-grid">
              {PROTOTYPES.map((proto) => (
                <a className="proto" key={proto.name} href={proto.href} target="_blank" rel="noopener noreferrer">
                  <div className="proto-top"><strong>{proto.name}</strong><span className="status status-neutral">{proto.scope}</span></div>
                  <p>{proto.summary}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Architecture in 3D ───────── */}
      <section className="section" id="architecture" aria-labelledby="arch-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow"><b>02</b> Inside the system</p>
            <h2 className="section-title" id="arch-title">Niramaya&apos;s architecture, in space.</h2>
            <p className="section-lead">Eight real components. Pick any one to see what it owns and the files that implement it, or play a flow to watch a request travel through the system.</p>
          </div>
          <Arch3D />
        </div>
      </section>

      {/* ───────── RAG story ───────── */}
      <section className="section section-flush" id="pipeline" aria-labelledby="rag-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow"><b>03</b> The RAG pipeline</p>
            <h2 className="section-title" id="rag-title">How a report becomes a cited answer.</h2>
            <p className="section-lead">Scroll through the six stages. The parameters are Niramaya&apos;s real defaults.</p>
          </div>
        </div>
        <RagStory />
      </section>

      {/* ───────── FDE ───────── */}
      <section className="section" id="fde" aria-labelledby="fde-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow"><b>04</b> Forward Deployed Engineering</p>
            <h2 className="section-title" id="fde-title">From ambiguous problems to working AI systems.</h2>
            <p className="section-lead">The ten stages of an FDE engagement, each shown with what I actually did on Niramaya. Stages marked <span className="step-flag" style={{ display: "inline-block" }} aria-label="amber dot" /> say plainly where I haven&apos;t yet worked with a real customer.</p>
          </div>
          <FdeStepper />
          <div className="proposal">
            <span className="status status-planned">Next build · closes the customer-delivery gap</span>
            <h3 style={{ marginTop: 12 }}>{FDE_PROJECT.title}</h3>
            <p>{FDE_PROJECT.why}</p>
            <ol>{FDE_PROJECT.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            <div className="proposal-ev">{FDE_PROJECT.evidence.map((e) => <span className="chip" key={e}>{e}</span>)}</div>
          </div>
        </div>
      </section>

      {/* ───────── AI engineering ───────── */}
      <section className="section" id="ai" aria-labelledby="ai-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow"><b>05</b> AI Engineering</p>
            <h2 className="section-title" id="ai-title">Engineering reliable AI applications.</h2>
            <p className="section-lead">For each capability: what it means, where I used it, how I built it, the evidence, and what I learned. Open any card.</p>
          </div>
          <div className="ai-grid" data-reveal data-reveal-stagger>
            {AI_CAPABILITIES.map((c) => (
              <details className="ai-card" key={c.title}>
                <summary>
                  <Status value={c.status} />
                  <h3>{c.title}</h3>
                  <p>{c.concept}</p>
                </summary>
                <dl className="kv">
                  <dt>Where</dt><dd>{c.where}</dd>
                  <dt>How</dt><dd>{c.how}</dd>
                  <dt>Evidence</dt><dd>{c.proof ? <a href={c.proof.href} target="_blank" rel="noopener noreferrer">{c.proof.label} ↗</a> : <span className="muted">None yet</span>}</dd>
                  <dt>Learned</dt><dd>{c.learned}</dd>
                </dl>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Decisions ───────── */}
      <section className="section" id="decisions" aria-labelledby="dec-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow"><b>06</b> Engineering decision log</p>
            <h2 className="section-title" id="dec-title">How I make decisions, and what they cost.</h2>
          </div>
          <div className="principles decision-cards" data-reveal data-reveal-stagger>
            {DECISION_LOG.slice(0, 6).map((d, i) => (
              <Link data-tilt="3" className="principle" key={d.id} href={`/decisions#${d.id}`}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <h3>{d.title}</h3>
                <p>{d.choice}</p>
                <p className="muted" style={{ fontSize: 13.5 }}><strong style={{ color: "var(--fg-2)" }}>Cost:</strong> {d.tradeoffs}</p>
              </Link>
            ))}
          </div>
          <div className="cs-next"><Link className="btn" href="/decisions">Full decision log: options, risks, improvements <FiArrowRight aria-hidden="true" /></Link></div>
        </div>
      </section>

      {/* ───────── Proof ───────── */}
      <section className="section" id="proof" aria-labelledby="proof-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow"><b>07</b> Technical proof</p>
            <h2 className="section-title" id="proof-title">Verify it yourself.</h2>
            <p className="section-lead">Every number states what was measured, how, and its scope. No stars, users or benchmarks I don&apos;t have.</p>
          </div>
          <div className="proof-grid" data-reveal data-reveal-stagger>
            <div className="card">
              <h3>Automated tests: 93 passed</h3>
              <dl className="kv" style={{ marginTop: 12, fontSize: 14 }}>
                <dt>Measured</dt><dd>Pass/fail of Niramaya&apos;s backend pytest suite, plus ruff lint.</dd>
                <dt>Method</dt><dd>Fresh clone, hash-locked <code>requirements-dev.txt</code>, Python 3.12, {VERIFICATION.dateLabel}.</dd>
                <dt>Scope</dt><dd>API, auth/CSRF, isolation, extraction, processing, indexing. SQLite and service fakes, so not live S3, Qdrant or LLM.</dd>
              </dl>
              <pre className="terminal" aria-label="Test output"><span className="dim">$ pip install --require-hashes -r requirements-dev.txt</span>{"\n"}$ python -m pytest -q{"\n"}<span className="ok">93 passed</span> <span className="dim">in 7.70s</span>{"\n"}$ ruff check app tests{"\n"}<span className="ok">All checks passed!</span></pre>
            </div>
            <div className="card">
              <h3>Where to look</h3>
              <ul className="repo-list">
                <li><a href={NIRAMAYA_REPO} target="_blank" rel="noopener noreferrer"><strong>Niramaya-AI source</strong><small>286 commits ↗</small></a></li>
                <li><a href={src(".github/workflows/backend.yml")} target="_blank" rel="noopener noreferrer"><strong>CI: lint, audit, tests, PG16 migrations + RLS</strong><small>workflow ↗</small></a></li>
                <li><a href={tree("docs/decisions")} target="_blank" rel="noopener noreferrer"><strong>Architecture decision records</strong><small>6 ↗</small></a></li>
                <li><a href={tree("docs/diagrams")} target="_blank" rel="noopener noreferrer"><strong>System diagrams</strong><small>11 ↗</small></a></li>
                <li><a href="/work/niramaya-ai#challenges"><strong>Real bugs I found and fixed</strong><small>3 commits →</small></a></li>
                <li><a href={PROFILE.github} target="_blank" rel="noopener noreferrer"><strong>All repositories</strong><small>GitHub ↗</small></a></li>
              </ul>
              <div className="gaps">
                <span className="status status-planned">Not available yet</span>
                <ul><li>Live demo or deployment</li><li>Retrieval and answer-quality benchmarks</li><li>Open-source contributions to other projects</li></ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Knowledge ───────── */}
      <section className="section" id="knowledge" aria-labelledby="kn-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow"><b>08</b> Engineering depth</p>
            <h2 className="section-title" id="kn-title">Fundamentals, shown where I used them.</h2>
            <p className="section-lead">Only areas with code or writing behind them are marked demonstrated.</p>
          </div>
          <div className="knowledge">
            {KNOWLEDGE.map((k) => (
              <div className="knowledge-row" key={k.area}>
                <strong>{k.area}</strong>
                <p>{k.evidence} {k.href && <a href={k.href} target="_blank" rel="noopener noreferrer">evidence ↗</a>}</p>
                <Status value={k.status} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Gaps ───────── */}
      <section className="section" id="gaps" aria-labelledby="gaps-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow"><b>09</b> What I&apos;m building next</p>
            <h2 className="section-title" id="gaps-title">My top gaps, and the plan to close them.</h2>
          </div>
          <div className="gaps-list" data-reveal data-reveal-stagger>
            {GAPS.slice(0, 3).map((g) => (
              <div className="gap-card" key={g.gap}>
                <span className="gap-num">{g.priority}</span>
                <div>
                  <h3>{g.gap} <small>{g.tracks}</small></h3>
                  <div className="gap-cols">
                    <p><span className="label">Build</span>{g.build}</p>
                    <p><span className="label">Publish</span>{g.publish}</p>
                    <p><span className="label">Why it matters</span>{g.impact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="cs-next"><Link className="btn" href="/evidence#gaps">All 7 gaps and the full evidence matrix <FiArrowRight aria-hidden="true" /></Link></div>
        </div>
      </section>

      {/* ───────── Notes ───────── */}
      <section className="section" id="notes" aria-labelledby="notes-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow"><b>10</b> Engineering notes</p>
            <h2 className="section-title" id="notes-title">Writing it down is how I check I understand it.</h2>
          </div>
          <div className="notes-list">
            {notes.map(([slug, article]) => (
              <Link className="note-row" key={slug} href={`/journal/${slug}`}>
                <time dateTime={article.date}>{fmt(article.date)}</time>
                <div><h3>{article.title}</h3><p>{article.description}</p></div>
                <span className="note-meta">{article.readingTime}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Contact ───────── */}
      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="container">
          <p className="eyebrow"><b>11</b> Contact</p>
          <h2 id="contact-title" style={{ marginTop: 16 }}>Have a real problem <span className="serif-em">worth solving?</span></h2>
          <p className="contact-lead">I&apos;m looking for Forward Deployed Engineering and AI Engineering internships: teams where I can take a messy, real problem, build the system, and stay accountable for whether it works.</p>
          <div className="contact-grid" data-reveal data-reveal-stagger>
            <div className="contact-card">
              <span className="mono">Email · fastest</span>
              <a href={`mailto:${PROFILE.email}`}><strong><FiMail aria-hidden="true" />{PROFILE.email}</strong></a>
              <CopyEmail email={PROFILE.email} />
            </div>
            <a className="contact-card" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              <span className="mono">LinkedIn</span><strong><FiLinkedin aria-hidden="true" />contactdeepesh <FiArrowUpRight aria-hidden="true" /></strong>
            </a>
            <a className="contact-card" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              <span className="mono">GitHub</span><strong><FiGithub aria-hidden="true" />singhdeepesh20 <FiArrowUpRight aria-hidden="true" /></strong>
            </a>
            <a className="contact-card" href={resume.href} {...(resume.download ? { download: true } : {})}>
              <span className="mono">Résumé</span><strong><FiFileText aria-hidden="true" />{resume.label}</strong>
            </a>
          </div>
          <p className="contact-note">{PROFILE.education} · {PROFILE.location}.</p>
        </div>
      </section>
    </Shell>
  );
}
