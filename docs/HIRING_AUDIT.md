# Hiring audit — 14 Dec 2026

A simulated review of this portfolio by five reviewers, plus the technical and content audit. It is an honest self-assessment, not external feedback.

## Where each deliverable lives

| Deliverable | Location |
| --- | --- |
| Professional introduction | `INTRO` in `src/lib/content.js` (homepage hero, `/recruiters`) |
| Recruiter-focused homepage | `src/app/page.js` |
| FDE competency + evidence | `/#fde` (10-stage workflow), `/evidence` Track A |
| AI-engineering competency + evidence | `/#ai`, `/evidence` Track B |
| Niramaya case study | `/work/niramaya-ai` (16 sections) |
| Interactive architecture | `ArchitectureDiagram` + `RequestTracer` |
| Decision log | `/decisions` |
| Technical proof | `/#proof`, case-study results and debugging |
| Skill-gap analysis | `/evidence#gaps` |
| Résumé + contact | `/#contact`, `/recruiters` |
| Recruiter quick review | `/recruiters` (30 s / 2 min / 5 min) |

All claims come from `src/lib/content.js` and `src/lib/evidence.js`.

## Evidence tally

- **FDE track (12):** 4 demonstrated, 7 partial, 0 learning, 1 not demonstrated.
- **AI-engineering track (14):** 7 demonstrated, 4 partial, 2 learning, 1 not demonstrated.

## Reviewer simulation

**FDE hiring manager.** Would shortlist for an *internship*, not a full-time FDE role (public postings ask for years of customer-facing work). Credible: requirements and non-goals, operator-facing docs, real fixes. Weakness: no customer, no deployment, no business outcome. Likely questions: "Walk me through how you'd scope this for a clinic in two weeks." "What would you cut?"

**AI-engineering hiring manager.** Would shortlist. Credible: hybrid retrieval with SQL re-validation, prompt-injection handling, idempotent indexing. Weakness: no retrieval or answer evaluation. Likely questions: "Why RRF with k=60?" "How would you know hybrid beats lexical here?" "Why MiniLM-L6?"

**Senior software engineer.** Strong signal from the outbox and leases, RLS and the IDOR test matrix. Risk: 80 docs and after-the-fact ADRs from a solo student may prompt "how much of this did you write?" Be ready to explain any file line by line, and say which parts were AI-assisted if asked.

**Technical recruiter.** Identity, target roles, flagship, résumé and contact are visible in the first mobile screen. Blocker: the résumé is still a placeholder, so the button reads "Request résumé".

**AI startup founder.** Likes the ownership and the honesty. Hesitation: nothing to click. A live synthetic-data demo would change this the most.

**Compared with stronger applicants:** they usually have a deployed product with some users, a prior internship, or a measured result. The gap list targets the first and third.

## Fixes made from this review

- Moved the introduction below the hero actions so mobile visitors see the flagship and contact links first.
- Added `/recruiters` so a recruiter doesn't have to scroll the homepage.
- Marked the "evaluation instead of judging answers by eye" decision as **open** instead of implying it was made.
- Removed a closed DeepMind posting from the sources (404).

## Technical checks

- `npm run lint` clean; `npm run build` passes.
- Every public page returns 200 and has one h1, no heading skips, no unnamed controls, no duplicate IDs, and no horizontal overflow at 375 px.
- No console errors. Keyboard works on the FDE stepper, the architecture diagram and the request tracer.
- All links resolve except LinkedIn (blocks bots) and canonical links to new pages that go live on the next deploy.
- The 3D stack is pure CSS (no WebGL) and stops animating under `prefers-reduced-motion`.

## Owner to-do

1. Replace `public/resume.pdf`, then set `PROFILE.resume = "/resume.pdf"`.
2. Read every sentence in `src/lib/evidence.js` and change anything you wouldn't say in an interview.
3. Start gap #1 (evaluation harness). It upgrades three statuses at once.

## Cinematic 3D layer (added 14 Dec 2026)

**What was added**

- Hero: a Three.js neural lattice (3 nested shells, instanced metallic nodes, links, travelling pulses, particle field). The pointer eases the camera and enlarges nearby nodes; scroll pulls the camera back.
- Architecture: a 3D explorer of Niramaya's 8 real components, with HTML labels you can tab to and "Upload" / "Ask" flows that follow real request paths.
- RAG pipeline: a six-stage, scroll-pinned story with snapping (GSAP ScrollTrigger), built from Niramaya's real parameters. Report data is synthetic and labelled.
- Product: an illustrative interface matching the real API fields, labelled as synthetic.
- Micro-interactions: section reveals, magnetic CTAs, subtle tilt (fine pointers only).

**Performance design**

- Three.js (~143 KB gz) and GSAP (~19 KB gz) load lazily. Homepage first-load JS is 359 KB against a 338 KB framework baseline.
- The scene starts during idle time after first paint and pauses when offscreen or the tab is hidden.
- Quality tiers (high / balanced / low) set node and particle counts, pixel ratio, antialiasing and environment lighting.
- Pixel ratio steps down automatically if frames run slow.
- Phones use the low tier, the 2D architecture diagram and static RAG panels.
- No WebGL: a static SVG lattice and the 2D diagram.
- Reduced motion: one static frame, no reveals, no pinning.

**Test hooks:** `?quality=high|balanced|low`, `?nowebgl`, `?motion=reduce`.

**Not verified:** frame rate on real mid-range phones and live animation timing. The test browser pane was hidden, which throttles `requestAnimationFrame`. Check on real devices before sharing widely.
