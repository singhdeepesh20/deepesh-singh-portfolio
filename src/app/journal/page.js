import Link from "next/link";
import Shell from "@/components/site/Shell";
import { PLANNED_NOTES } from "@/lib/content";
import { ARTICLES } from "./articles";

export const metadata = {
  title: "Engineering notes",
  description: "Technical notes by Deepesh Singh on RAG systems, reliable AI backends, document pipelines and forward-deployed engineering.",
  alternates: { canonical: "/journal" },
};

export default function JournalIndex() {
  const notes = Object.entries(ARTICLES).sort(([, a], [, b]) => b.date.localeCompare(a.date));
  return (
    <Shell>
      <div className="container">
        <header className="cs-hero" style={{ paddingBottom: 40 }}>
          <p className="eyebrow">Engineering notes</p>
          <h1 style={{ marginTop: 14 }}>Notes from building AI systems.</h1>
          <p className="lead">Short, technical write-ups grounded in code I&apos;ve written. No ghost-written listicles, no invented milestones.</p>
        </header>
        <div className="notes-list">
          {notes.map(([slug, article]) => (
            <Link className="note-row" key={slug} href={`/journal/${slug}`}>
              <time dateTime={article.date}>{new Date(`${article.date}T12:00:00Z`).toLocaleDateString("en", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })}</time>
              <div>
                <h2 style={{ fontSize: 18 }}>{article.title}</h2>
                <p>{article.description}</p>
              </div>
              <span className="note-meta">{article.readingTime}</span>
            </Link>
          ))}
        </div>
        <div className="planned" style={{ paddingBottom: 96 }}>
          <span className="status status-planned">Drafting next</span>
          <ul>{PLANNED_NOTES.map((title) => <li key={title}><span className="mono muted" aria-hidden="true">—</span>{title}</li>)}</ul>
        </div>
      </div>
    </Shell>
  );
}
