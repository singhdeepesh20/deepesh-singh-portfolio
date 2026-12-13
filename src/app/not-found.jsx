import Link from "next/link";
import Shell from "@/components/site/Shell";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Shell>
      <div className="container nf">
        <div>
          <p className="mono">404 · insufficient_evidence</p>
          <h1>Nothing here matches.</h1>
          <p>Like Niramaya, this site would rather say “not found” than make something up.</p>
          <div className="hero-ctas">
            <Link className="btn btn-primary" href="/">Back to home</Link>
            <Link className="btn" href="/work/niramaya-ai">Niramaya case study</Link>
          </div>
        </div>
      </div>
    </Shell>
  );
}
