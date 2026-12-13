import { ARTICLES } from "./journal/articles";
import { SITE_URL } from "@/lib/site";

export default function sitemap() {
  const base = SITE_URL;
  const routes = [
    ["/", "weekly", 1],
    ["/work/niramaya-ai", "monthly", 0.9],
    ["/recruiters", "monthly", 0.9],
    ["/evidence", "monthly", 0.8],
    ["/decisions", "monthly", 0.8],
    ["/journal", "monthly", 0.7],
    ...Object.keys(ARTICLES).map((slug) => [`/journal/${slug}`, "yearly", 0.6]),
    ["/ask", "monthly", 0.5],
  ];
  return routes.map(([path, changeFrequency, priority]) => ({ url: new URL(path, base).toString(), changeFrequency, priority }));
}
