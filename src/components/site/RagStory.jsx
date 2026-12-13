"use client";

import { prefersReducedMotion } from "@/lib/gfx";
import { useEffect, useRef, useState } from "react";

// Parameters below are Niramaya's real defaults; report contents are synthetic and labelled as such.
const STAGES = [
  { key: "ingest", title: "Ingest", body: "A PDF or photo is checked by magic bytes, not its extension, stored in private S3, and committed with a processing job in one transaction." },
  { key: "extract", title: "Extract", body: "A leased worker pulls page text and tables with PyMuPDF (Tesseract OCR for low-text pages), then applies versioned rules. Every value keeps its page." },
  { key: "chunk", title: "Chunk", body: "Each page is split on its own (1,200 characters, 160 overlap), so citations always point at one page. Chunk IDs are UUIDv5 hashes, so retries are idempotent." },
  { key: "embed", title: "Embed", body: "MiniLM-L6-v2 runs locally and produces 384-dimensional vectors. No document text leaves the system to be embedded." },
  { key: "retrieve", title: "Retrieve", body: "PostgreSQL full-text and Qdrant vectors each return candidates for this user only. Reciprocal-rank fusion (k = 60) merges them, and SQL re-checks ownership." },
  { key: "generate", title: "Generate", body: "Top-5 evidence, at most 12,000 characters, tagged [E1…En], goes to the LLM. With no evidence it answers “not in your records” and never calls the model." },
];

function Doc() {
  return (
    <div className="rs-doc">
      <div className="rs-doc-head"><span>lipid_panel_2026-08.pdf</span><span className="mono">p.1</span></div>
      {[90, 70, 82, 60, 76, 52].map((w, i) => <i key={i} className="rs-line" style={{ width: `${w}%` }} />)}
      <div className="rs-table">{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
    </div>
  );
}

function Scene({ k }) {
  if (k === "ingest") return (
    <div className="rs-scene-inner">
      <Doc />
      <div className="rs-checks">
        <span className="rs-pill ok">%PDF- signature ✓</span>
        <span className="rs-pill">→ private S3</span>
        <span className="rs-pill">document + job · 1 transaction</span>
      </div>
    </div>
  );
  if (k === "extract") return (
    <div className="rs-scene-inner">
      <Doc />
      <div className="rs-values">
        {[["HbA1c", "6.8", "%"], ["LDL-C", "131", "mg/dL"], ["TSH", "2.1", "mIU/L"]].map(([n, v, u]) => (
          <div className="rs-value" key={n}><span>{n}</span><b>{v}</b><small>{u}</small><em>p.1 · rule v3</em></div>
        ))}
      </div>
    </div>
  );
  if (k === "chunk") return (
    <div className="rs-scene-inner rs-chunks">
      {["c-7f3a", "c-91be", "c-04d2"].map((id, i) => (
        <div className="rs-chunk" key={id} style={{ "--i": i }}>
          <span className="mono">{id} · p.{i + 1}</span>
          {[80, 64, 72].map((w, j) => <i key={j} className="rs-line" style={{ width: `${w}%` }} />)}
        </div>
      ))}
      <p className="rs-note">1,200 chars · 160 overlap · never across pages</p>
    </div>
  );
  if (k === "embed") return (
    <div className="rs-scene-inner rs-embed">
      {[0, 1, 2].map((r) => (
        <div className="rs-vec" key={r}>
          <span className="mono">c-{["7f3a", "91be", "04d2"][r]}</span>
          <div className="rs-bars">{Array.from({ length: 32 }, (_, i) => <i key={i} style={{ height: `${18 + Math.abs(Math.sin((i + 1) * (r + 2) * 1.7)) * 82}%` }} />)}</div>
        </div>
      ))}
      <p className="rs-note">MiniLM-L6-v2 · 384 dims (32 shown) · local</p>
    </div>
  );
  if (k === "retrieve") return (
    <div className="rs-scene-inner rs-retrieve">
      <div className="rs-query">“What was my latest HbA1c?”</div>
      <div className="rs-lists">
        <div><span className="mono">full-text</span><ol><li className="hit">c-7f3a</li><li>c-22e1</li><li>c-91be</li></ol></div>
        <div><span className="mono">vectors</span><ol><li className="hit">c-7f3a</li><li className="hit2">c-91be</li><li>c-5c80</li></ol></div>
        <div><span className="mono">RRF k=60</span><ol><li className="hit">c-7f3a</li><li className="hit2">c-91be</li><li>c-22e1</li></ol></div>
      </div>
      <p className="rs-note">owner + generation + ready + not-deleted, re-checked in SQL</p>
    </div>
  );
  return (
    <div className="rs-scene-inner rs-answer">
      <div className="rs-query">“What was my latest HbA1c?”</div>
      <div className="rs-reply">
        <p>Your most recent HbA1c was <b>6.8 %</b> in the August 2026 lipid panel <span className="cite">[E1]</span>.</p>
        <div className="rs-cites"><span>E1 · lipid_panel_2026-08.pdf · p.1</span></div>
        <span className="rs-pill ok">generation_status: generated</span>
      </div>
      <div className="rs-reply muted-reply">
        <p>No matching records → <b>insufficient_evidence</b>. Model not called.</p>
      </div>
    </div>
  );
}

export default function RagStory() {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState("static"); // static | pinned

  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    const ok = window.innerWidth >= 960 && !prefersReducedMotion();
    if (!ok) return undefined;
    let ctx;
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      setMode("pinned");
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const live = root.current;
      if (cancelled || !live) return;
      ctx = gsap.context(() => {
        const scenes = gsap.utils.toArray(".rs-scene", live);
        gsap.set(scenes, { autoAlpha: 0, y: 30, scale: 0.97 });
        gsap.set(scenes[0], { autoAlpha: 1, y: 0, scale: 1 });
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut", duration: 1 },
          scrollTrigger: {
            trigger: live.querySelector(".rs-pin"),
            start: "top top",
            end: () => `+=${window.innerHeight * (STAGES.length - 0.5)}`,
            pin: true,
            scrub: 0.6,
            snap: { snapTo: "labels", duration: { min: 0.2, max: 0.6 }, delay: 0.05, ease: "power1.inOut" },
            onUpdate: () => {
              const t = tl.time();
              let idx = 0;
              stageTimes.forEach((st, i) => { if (t >= st - 0.6) idx = i; });
              setActive(idx);
            },
          },
        });
        const stageTimes = [0];
        tl.addLabel("s0", 0);
        scenes.forEach((scene, i) => {
          if (i === 0) return;
          tl.to(scenes[i - 1], { autoAlpha: 0, y: -30, scale: 0.97 }, i - 1 + 0.2)
            .fromTo(scene, { autoAlpha: 0, y: 30, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1 }, i - 1 + 0.45)
            .from(scene.querySelectorAll(".rs-chunk, .rs-vec, .rs-value, .rs-lists > div, .rs-reply, .rs-pill"), { autoAlpha: 0, y: 14, stagger: 0.08, duration: 0.5 }, i - 1 + 0.7)
            .addLabel(`s${i}`, i - 1 + 1.45);
          stageTimes.push(i - 1 + 1.45);
        });
        tl.to({}, { duration: 0.4 });
      }, live);
      ScrollTrigger.refresh();
    })();
    return () => { cancelled = true; ctx?.revert(); };
  }, []);

  if (mode === "static") {
    return (
      <div ref={root} className="rs rs-static">
        <ol className="rs-static-list" aria-label="RAG pipeline stages">
          {STAGES.map((s, i) => (
            <li key={s.key} className="rs-static-item" data-reveal>
              <div className="rs-static-text">
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <strong>{s.title}</strong>
                <p>{s.body}</p>
              </div>
              <div className="rs-stage rs-stage-static"><Scene k={s.key} /></div>
            </li>
          ))}
        </ol>
        <p className="rs-synthetic-static">Illustrations use synthetic report data.</p>
      </div>
    );
  }

  return (
    <div ref={root} className={`rs rs-${mode}`}>
      <div className="rs-pin">
        <div className="rs-grid">
          <ol className="rs-steps" aria-label="RAG pipeline stages">
            {STAGES.map((s, i) => (
              <li key={s.key} className={mode === "pinned" && i === active ? "on" : ""}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <div><strong>{s.title}</strong><p>{s.body}</p></div>
              </li>
            ))}
          </ol>
          <div className="rs-stage" aria-label="Pipeline illustration with synthetic report data">
            {STAGES.map((s, i) => (
              <div className="rs-scene" key={s.key} data-stage={i}>
                <span className="rs-scene-label mono">{String(i + 1).padStart(2, "0")} · {s.title}</span>
                <Scene k={s.key} />
              </div>
            ))}
            <span className="rs-synthetic">Illustration · synthetic report data</span>
          </div>
        </div>
      </div>
    </div>
  );
}
