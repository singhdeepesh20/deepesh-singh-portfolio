import Link from "next/link";
import { FiArrowRight, FiFileText, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import Shell from "@/components/site/Shell";
import Status from "@/components/site/Status";
import { PROFILE, resumeLink } from "@/lib/profile";
import { INTRO, NIRAMAYA_REPO, VERIFICATION, src, tree } from "@/lib/content";
import { AI_MATRIX, FDE_MATRIX } from "@/lib/evidence";

export const metadata = {
  title: "Recruiter quick view",
  description: "Deepesh Singh in 30 seconds: target roles, flagship project, capabilities with evidence status, résumé and contact.",
  alternates: { canonical: "/recruiters" },
};

const CORE = [
  ["RAG architecture", AI_MATRIX],
  ["Backend & distributed systems", AI_MATRIX],
  ["Security & reliability", AI_MATRIX],
  ["Ambiguous requirements → specification", FDE_MATRIX],
  ["Technical ownership", FDE_MATRIX],
  ["Deployment & debugging", FDE_MATRIX],
  ["Retrieval quality", AI_MATRIX],
  ["Model evaluation", AI_MATRIX],
].map(([name, m]) => m.find((r) => r.competency === name));

export default function RecruitersPage() {
  const resume = resumeLink();
  return (
    <Shell>
      <div className="container" style={{ paddingBottom: 96 }}>
        <header className="cs-hero" style={{ paddingBottom: 28 }}>
          <p className="eyebrow">Recruiter quick view</p>
          <h1 style={{ marginTop: 14 }}>Deepesh Singh</h1>
          <p className="lead">AI Engineer · Forward Deployed Engineer. Early-career, with one deep, verifiable system and an honest list of what&apos;s next.</p>
        </header>

        <section className="idcard" aria-label="Candidate summary">
          <div>
            <h2>I build AI systems that solve real problems.</h2>
            <p style={{ marginTop: 12, color: "var(--fg-2)", lineHeight: 1.7 }}>{INTRO}</p>
            <div className="hero-ctas" style={{ marginTop: 22 }}>
              <a className="btn btn-primary" href={`mailto:${PROFILE.email}`}><FiMail aria-hidden="true" />Email me</a>
              <a className="btn" href={resume.href} {...(resume.download ? { download: true } : {})}><FiFileText aria-hidden="true" />{resume.label}</a>
            </div>
          </div>
          <div>
            <dl>
              <dt>Target roles</dt><dd>FDE · AI Engineer · AI Product / Backend / Systems Engineer (internships, 2027)</dd>
              <dt>Education</dt><dd>{PROFILE.education}</dd>
              <dt>Location</dt><dd>{PROFILE.location}</dd>
              <dt>Flagship</dt><dd><Link href="/work/niramaya-ai">Niramaya AI</Link>: evidence-grounded medical document RAG</dd>
              <dt>Stack</dt><dd>Python, FastAPI, PostgreSQL, Qdrant, Next.js/TypeScript, Docker, GitHub Actions</dd>
              <dt>Verified</dt><dd>{VERIFICATION.result} ({VERIFICATION.dateLabel})</dd>
              <dt>Links</dt><dd style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} /> GitHub</a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} /> LinkedIn</a>
                <a href={NIRAMAYA_REPO} target="_blank" rel="noopener noreferrer">Niramaya repo</a>
              </dd>
            </dl>
          </div>
        </section>

        <section className="timebox" aria-labelledby="t30">
          <h2 id="t30"><span className="mono">30 s</span>Core capabilities, by evidence</h2>
          <p>Statuses are earned by code, tests or docs, not by listing a tool. The full matrix has 26 competencies.</p>
          <div className="knowledge" style={{ marginTop: 14 }}>
            {CORE.map((r) => (
              <div className="knowledge-row" key={r.competency}>
                <strong>{r.competency}</strong>
                <p>{r.evidence}</p>
                <Status value={r.status} />
              </div>
            ))}
          </div>
        </section>

        <section className="timebox" aria-labelledby="t2">
          <h2 id="t2"><span className="mono">2 min</span>What I built and how it works</h2>
          <ul className="checklist">
            <li><span><Link href="/work/niramaya-ai#problem">The problem</Link>: medical records are scattered, and chatbots answer without evidence.</span></li>
            <li><span><Link href="/work/niramaya-ai#architecture">Architecture</Link>: an interactive diagram plus a step-by-step request trace.</span></li>
            <li><span><Link href="/decisions">Decision log</Link>: RAG vs fine-tuning, hybrid retrieval, outbox vs broker, isolation.</span></li>
            <li><span><Link href="/#proof">Verified results</Link>: what was measured, how, and its scope.</span></li>
          </ul>
        </section>

        <section className="timebox" aria-labelledby="t5">
          <h2 id="t5"><span className="mono">5 min</span>For a technical interviewer</h2>
          <ul className="checklist">
            <li><span><a href={src("app/health/repository.py")} target="_blank" rel="noopener noreferrer">Hybrid retrieval and RRF</a> · <a href={src("app/health/router.py")} target="_blank" rel="noopener noreferrer">ask endpoint</a> · <a href={src("app/documents/worker.py")} target="_blank" rel="noopener noreferrer">leased worker</a></span></li>
            <li><span><a href={src("tests/test_health_isolation.py")} target="_blank" rel="noopener noreferrer">Isolation tests</a> · <a href={src("tests/test_security_hardening.py")} target="_blank" rel="noopener noreferrer">IDOR matrix and CSRF tests</a> · <a href={src(".github/workflows/backend.yml")} target="_blank" rel="noopener noreferrer">CI</a></span></li>
            <li><span><Link href="/work/niramaya-ai#challenges">Three real bugs</Link>: symptom, root cause and fix, with commit links.</span></li>
            <li><span><a href={tree("docs/decisions")} target="_blank" rel="noopener noreferrer">ADRs</a> · <a href={src("docs/35-threat-model.md")} target="_blank" rel="noopener noreferrer">threat model</a> · <a href={src("docs/32-known-limitations-and-roadmap.md")} target="_blank" rel="noopener noreferrer">known limitations</a></span></li>
            <li><span><Link href="/evidence">Evidence matrix and gap analysis</Link>: what&apos;s missing, and the plan.</span></li>
          </ul>
        </section>

        <section className="timebox" aria-labelledby="gaps-q">
          <h2 id="gaps-q"><span className="mono">Upfront</span>What I haven&apos;t shown yet</h2>
          <ul className="checklist">
            <li><span>No live deployment or customer-facing delivery yet.</span></li>
            <li><span>No retrieval or answer-quality benchmark yet. It&apos;s my next build.</span></li>
            <li><span>No agent or tool-calling system in production code.</span></li>
          </ul>
          <div className="cs-next"><Link className="btn" href="/evidence#gaps">See the plan <FiArrowRight aria-hidden="true" /></Link></div>
        </section>
      </div>
    </Shell>
  );
}
