import Shell from "@/components/site/Shell";
import { DECISION_LOG } from "@/lib/evidence";
import { tree } from "@/lib/content";

export const metadata = {
  title: "Engineering decision log",
  description: "Seven engineering decisions from Niramaya AI: the problem, the options, the choice, trade-offs, risks and what Deepesh Singh would improve.",
  alternates: { canonical: "/decisions" },
};

export default function DecisionsPage() {
  return (
    <Shell>
      <div className="container">
        <header className="cs-hero" style={{ paddingBottom: 24 }}>
          <p className="eyebrow">Engineering decision log · Niramaya AI</p>
          <h1 style={{ marginTop: 14 }}>Decisions, with their costs attached.</h1>
          <p className="lead">Each entry gives the problem, the options, what I chose, why, the trade-offs and risks, and what I&apos;d improve. The highlighted option is the one implemented.</p>
          <p className="callout" style={{ maxWidth: 760 }}><strong>Honesty note.</strong> The choices below are all visible in the code. Most rejected options weren&apos;t written down at the time — the repository&apos;s <a className="inline" href={tree("docs/decisions")} target="_blank" rel="noopener noreferrer">ADRs</a> say “rationale reconstructed”. Writing ADRs at decision time is one of my own improvement items.</p>
        </header>
        <div className="dlog" style={{ paddingBottom: 96 }}>
          {DECISION_LOG.map((d, i) => (
            <article className="dlog-item" id={d.id} key={d.id} aria-labelledby={`${d.id}-t`}>
              <h2 id={`${d.id}-t`}><span className="mono muted" style={{ fontSize: 13 }}>{String(i + 1).padStart(2, "0")}</span>{d.title}{d.open && <span className="status status-planned">open decision</span>}</h2>
              <p className="problem">{d.problem}</p>
              <div className="options" aria-label="Options considered">
                {d.options.map((o, n) => <span key={o} className={`option${!d.open && n === d.options.length - 1 ? " chosen" : ""}`}>{o}</span>)}
              </div>
              <div className="dlog-grid">
                <p><span className="label">Chosen approach</span>{d.choice}</p>
                <p><span className="label">Why</span>{d.why}</p>
                <p><span className="label">Trade-offs</span>{d.tradeoffs}</p>
                <p><span className="label">Risks</span>{d.risks}</p>
                <p><span className="label">What I&apos;d improve</span>{d.improve}</p>
                <p><span className="label">Evidence</span>{d.proof ? <a className="inline" href={d.proof.href} target="_blank" rel="noopener noreferrer">{d.proof.label} ↗</a> : <span className="muted">Not implemented yet</span>}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Shell>
  );
}
