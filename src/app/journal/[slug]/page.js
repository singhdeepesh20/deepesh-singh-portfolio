import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import Shell from "@/components/site/Shell";
import { ARTICLES } from "../articles";

export function generateStaticParams() {
  return Object.keys(ARTICLES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = ARTICLES[slug];
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/journal/${slug}` },
    openGraph: { title: article.title, description: article.description, type: "article", publishedTime: article.date, authors: ["Deepesh Singh"] },
  };
}

export default async function JournalArticle({ params }) {
  const { slug } = await params;
  const article = ARTICLES[slug];
  if (!article) notFound();
  const date = new Date(`${article.date}T12:00:00Z`).toLocaleDateString("en", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

  return (
    <Shell>
      <article className="container">
        <div className="article">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/journal"><FiArrowLeft aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} /> Engineering notes</Link>
          </nav>
          <h1>{article.title}</h1>
          <p className="deck">{article.description}</p>
          <div className="article-meta">
            <time dateTime={article.date}>{date}</time>
            <span>{article.readingTime}</span>
            <span>{article.tags.join(" · ")}</span>
          </div>
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          <div className="article-foot">
            <p className="callout">Implementation details refer to the public Niramaya AI repository. Statements about deployed behaviour are not claimed.</p>
            <div className="cs-next" style={{ marginTop: 0 }}>
              <Link className="btn btn-primary" href="/work/niramaya-ai">Read the Niramaya case study <FiArrowRight aria-hidden="true" /></Link>
              <Link className="btn" href="/journal">All notes</Link>
            </div>
          </div>
        </div>
      </article>
    </Shell>
  );
}
