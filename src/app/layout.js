import "./globals.css";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import TrackVisit from "@/components/TrackVisit";
import { PROFILE } from "@/lib/profile";
import { SITE_URL } from "@/lib/site";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", weight: ["400", "500"] });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", display: "swap", style: ["italic"], weight: ["400"] });

const BASE = SITE_URL;
const DESCRIPTION =
  "Deepesh Singh — AI Engineer and aspiring Forward Deployed Engineer. Builds evidence-grounded AI systems end to end: document pipelines, hybrid RAG, secure FastAPI backends and evaluation.";

export const viewport = {
  themeColor: "#07090a",
};

export const metadata = {
  metadataBase: new URL(BASE),
  title: { default: "Deepesh Singh — AI Engineer & Forward Deployed Engineer", template: "%s — Deepesh Singh" },
  description: DESCRIPTION,
  keywords: ["AI Engineer", "Forward Deployed Engineer", "RAG", "FastAPI", "PostgreSQL", "Qdrant", "AI systems", "Deepesh Singh"],
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  creator: PROFILE.name,
  ...(BASE ? { alternates: { canonical: BASE } } : {}),
  openGraph: { type: "website", locale: "en_US", ...(BASE ? { url: BASE } : {}), siteName: "Deepesh Singh", title: "Deepesh Singh — I build AI systems that solve real problems", description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: "Deepesh Singh — AI Engineer & FDE", description: DESCRIPTION },
  robots: { index: true, follow: true },
  ...(process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || process.env.NEXT_PUBLIC_BING_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION, other: process.env.NEXT_PUBLIC_BING_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } : {} } }
    : {}),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  ...(BASE ? { url: BASE } : {}),
  jobTitle: "AI Engineer",
  description: DESCRIPTION,
  sameAs: [PROFILE.github, PROFILE.linkedin],
  alumniOf: { "@type": "EducationalOrganization", name: "B.Tech, Robotics & Automation Engineering" },
  knowsAbout: ["Retrieval-Augmented Generation", "FastAPI", "PostgreSQL", "Vector search", "AI systems", "Robotics"],
};

// Runs before paint so the stored theme never flashes.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light')document.documentElement.dataset.theme=t}catch(e){}document.documentElement.classList.add('js')`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-readable site info" />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <TrackVisit />
        {children}
        {process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true" && <Analytics />}
      </body>
    </html>
  );
}
