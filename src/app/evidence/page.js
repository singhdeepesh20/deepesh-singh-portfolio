import Shell from "@/components/site/Shell";
import Status from "@/components/site/Status";
import { AI_MATRIX, FDE_MATRIX, FRAMEWORK, GAPS, SOURCES, STATUS } from "@/lib/evidence";

export const metadata = {
  title: "Evidence matrix & skill-gap analysis",
  description: "Deepesh Singh's work mapped against public FDE and AI-engineering hiring expectations: what is demonstrated, partially demonstrated, still being learned, and the plan to close each gap.",
  alternates: { canonical: "/evidence" },
};

function Tally({ rows }) {
  const counts = Object.keys(STATUS).map((k) => [k, rows.filter((r) => r.status === k).length]);
  return <div className="tally">{counts.map(([k, n]) => <span key={k} className="chip"><Status value={k} /> {n}</span>)}</div>;
}

function Matrix({ rows, id }) {
  return (
    <div className="matrix">
      {rows.map((r, i) => (
        <details className="matrix-row" key={r.competency} id={`${id}-${i}`}>
          <summary><strong>{r.competency}</strong><Status value={r.status} /></summary>
          <div className="matrix-body">
            <p><span className="label">My evidence</span>{r.evidence}</p>
            <div><span className="label">Proof</span>{r.proof.length ? r.proof.map((p) => <a key={p.href} href={p.href} target={p.href.startsWith("/") ? undefined : "_blank"} rel="noopener noreferrer">{p.label} ↗</a>) : <span className="muted">—</span>}</div>
            <p><span className="label">Missing proof</span>{r.missing}</p>
            <p><span className="label">Improvement</span>{r.improve}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

export default function EvidencePage() {
  return (
    <Shell>
      <div className="container">
        <header className="cs-hero" style={{ paddingBottom: 24 }}>
          <p className="eyebrow">Candidate-to-requirement evidence</p>
          <h1 style={{ marginTop: 14 }}>The hiring bar, and where I stand against it.</h1>
          <p className="lead">I read public FDE and AI-engineering postings, extracted the common signals, then mapped each competency to my actual work. Naming a technology never earns a status — only code, tests or docs you can open.</p>
        </header>

        <section className="cs-section" aria-labelledby="fw-title" style={{ borderTop: 0, paddingTop: 0 }}>
          <p className="eyebrow"><b>01</b>Hiring framework</p>
          <h2 id="fw-title">What these roles ask for.</h2>
          <div className="framework">
            <div className="card"><h3>Common to both tracks</h3><ul>{FRAMEWORK.common.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className="card"><h3>Track A · Forward Deployed</h3><ul>{FRAMEWORK.fde.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className="card"><h3>Track B · AI Engineer</h3><ul>{FRAMEWORK.ai.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
          {FRAMEWORK.caveats.map((c) => <p className="callout" key={c}>{c}</p>)}
          <div className="sources">
            <span>Sources (public postings, read 14 Dec 2026; requirements vary by team and change often):</span>
            {SOURCES.map((s) => <span key={s.href}>{s.org} — <a href={s.href} target="_blank" rel="noopener noreferrer">{s.title}</a></span>)}
          </div>
        </section>

        <section className="cs-section" aria-labelledby="fde-m">
          <p className="eyebrow"><b>02</b>Track A</p>
          <h2 id="fde-m">Forward Deployed Engineer: evidence matrix</h2>
          <Tally rows={FDE_MATRIX} />
          <Matrix rows={FDE_MATRIX} id="fde" />
        </section>

        <section className="cs-section" aria-labelledby="ai-m">
          <p className="eyebrow"><b>03</b>Track B</p>
          <h2 id="ai-m">AI Engineer: evidence matrix</h2>
          <Tally rows={AI_MATRIX} />
          <Matrix rows={AI_MATRIX} id="ai" />
        </section>

        <section className="cs-section" id="gaps" aria-labelledby="gap-title" style={{ paddingBottom: 96 }}>
          <p className="eyebrow"><b>04</b>Skill-gap analysis</p>
          <h2 id="gap-title">Prioritised for FDE and AI-engineering internships.</h2>
          <p className="muted" style={{ marginBottom: 18 }}>Ordered by how often the skill appears in the postings above and how directly it changes a status from partial to demonstrated.</p>
          <div className="gaps-list">
            {GAPS.map((g) => (
              <div className="gap-card" key={g.gap}>
                <span className="gap-num">{g.priority}</span>
                <div>
                  <h3>{g.gap} <small>{g.tracks}</small></h3>
                  <div className="gap-cols">
                    <p><span className="label">Learn</span>{g.learn}</p>
                    <p><span className="label">Build</span>{g.build}</p>
                    <p><span className="label">Publish</span>{g.publish}</p>
                  </div>
                  <p className="gap-impact"><strong>Hiring impact:</strong> {g.impact}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Shell>
  );
}
