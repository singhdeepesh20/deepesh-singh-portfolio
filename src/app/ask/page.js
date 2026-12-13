import Shell from "@/components/site/Shell";
import ChatAssistant from "./ChatAssistant";

export const metadata = {
  title: "Ask my portfolio",
  description: "A small retrieval-grounded assistant that answers questions about Deepesh Singh's projects using curated portfolio notes, with sources.",
  alternates: { canonical: "/ask" },
};

export default function AskPage() {
  return (
    <Shell>
      <div className="container">
        <div className="ask-shell">
          <p className="eyebrow">Retrieval-grounded assistant</p>
          <h1 style={{ marginTop: 14 }}>Ask my portfolio.</h1>
          <p className="deck">Questions are matched against curated notes about my work and answered with their sources. With server credentials it can also use embeddings, Qdrant and an LLM; without them it falls back to local keyword retrieval — the same &ldquo;degrade, don&apos;t fail&rdquo; pattern as Niramaya.</p>
          <ChatAssistant />
          <p className="ask-note">Rate-limited, size-limited, and restricted to portfolio content. It won&apos;t answer from general knowledge.</p>
        </div>
      </div>
    </Shell>
  );
}
