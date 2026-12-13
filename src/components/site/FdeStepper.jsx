"use client";

import { useRef, useState } from "react";
import { FDE_WORKFLOW } from "@/lib/evidence";

export default function FdeStepper() {
  const [i, setI] = useState(0);
  const refs = useRef([]);
  const step = FDE_WORKFLOW[i];
  const onKeyDown = (e) => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const n = (i + d + FDE_WORKFLOW.length) % FDE_WORKFLOW.length;
    setI(n);
    refs.current[n]?.focus();
  };
  return (
    <div className="stepper">
      <ol className="step-list" role="tablist" aria-label="FDE workflow stages" onKeyDown={onKeyDown}>
        {FDE_WORKFLOW.map((s, n) => (
          <li key={s.stage}>
            <button
              ref={(el) => { refs.current[n] = el; }}
              type="button" role="tab" className="step-btn" id={`fde-tab-${n}`}
              aria-selected={n === i} aria-controls="fde-panel" tabIndex={n === i ? 0 : -1}
              onClick={() => setI(n)}
            >
              <span className="mono">{String(n + 1).padStart(2, "0")}</span>
              <span>{s.stage}</span>
              {s.honest ? <span className="step-flag" title="Has a stated limitation" /> : <span />}
            </button>
          </li>
        ))}
      </ol>
      <div className="step-panel" role="tabpanel" id="fde-panel" aria-labelledby={`fde-tab-${i}`}>
        <p className="eyebrow"><b>{String(i + 1).padStart(2, "0")} / 10</b>Niramaya AI</p>
        <h3>{step.stage}</h3>
        <dl className="kv">
          <dt>What I did</dt><dd>{step.did}</dd>
          <dt>Why</dt><dd>{step.why}</dd>
          <dt>Decision</dt><dd>{step.decision}</dd>
          <dt>Evidence</dt><dd><a className="text-link" href={step.proof.href} target="_blank" rel="noopener noreferrer">{step.proof.label} ↗</a></dd>
        </dl>
        {step.honest && <p className="cap-gap"><strong>Limitation</strong><span>{step.honest}</span></p>}
      </div>
    </div>
  );
}
