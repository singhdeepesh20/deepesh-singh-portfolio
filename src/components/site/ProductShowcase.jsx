// Illustrative product UI. Document states and response fields mirror Niramaya's real API
// (status enum; HealthAnswer: answer, citations, evidence, generation_status). Data is synthetic.
const DOCS = [
  ["lipid_panel_2026-08.pdf", "completed", "3 values · 2 pages"],
  ["discharge_summary_2026-05.pdf", "review_required", "1 warning"],
  ["thyroid_profile_2026-03.jpg", "completed", "OCR · 1 page"],
  ["cbc_2026-12.pdf", "processing", "stage: extract"],
];

export default function ProductShowcase() {
  return (
    <figure className="product" data-tilt="4">
      <div className="product-bar"><i /><i /><i /><span>niramaya · assistant</span></div>
      <div className="product-body">
        <aside className="product-docs">
          <p className="mono">Your documents</p>
          <ul>
            {DOCS.map(([name, status, meta]) => (
              <li key={name}>
                <span className="product-doc-name">{name}</span>
                <span className={`product-state st-${status}`}>{status.replace("_", " ")}</span>
                <small>{meta}</small>
              </li>
            ))}
          </ul>
        </aside>
        <section className="product-chat">
          <div className="product-q">Has my HbA1c changed since March?</div>
          <div className="product-a">
            <p>Your HbA1c was <b>6.8 %</b> in August 2026 <span className="cite">[E1]</span>. I couldn&apos;t find an HbA1c result from March in your records, so I can&apos;t say whether it changed.</p>
            <div className="product-evidence">
              <span className="mono">Evidence</span>
              <blockquote><b>E1</b> lipid_panel_2026-08.pdf · page 1 — “HbA1c (NGSP) 6.8 % …”</blockquote>
            </div>
            <div className="product-meta"><span className="product-state st-completed">generated</span><span className="mono">citations: 1 · scoped to your account</span></div>
          </div>
        </section>
      </div>
      <figcaption>Illustrative interface with synthetic data. The document states and answer fields match Niramaya&apos;s API; this is not a screenshot of a deployment.</figcaption>
    </figure>
  );
}
