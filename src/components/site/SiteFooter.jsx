import Link from "next/link";
import { PROFILE } from "@/lib/profile";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Deepesh Singh · Built with Next.js · Every claim links to its source.</span>
        <nav aria-label="Footer">
          <Link href="/work/niramaya-ai">Niramaya case study</Link>
          <Link href="/journal">Notes</Link>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={`mailto:${PROFILE.email}`}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
