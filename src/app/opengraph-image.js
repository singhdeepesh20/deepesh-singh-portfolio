import { ImageResponse } from "next/og";

export const alt = "Deepesh Singh — I build AI systems that solve real problems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0b0b0d", color: "#ededef", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: "#ededef", color: "#0b0b0d", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 20 }}>DS</div>
          <span>Deepesh Singh</span>
          <span style={{ color: "#77787f" }}>/ AI Engineer · Forward Deployed Engineer</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>I build AI systems that</div>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05, color: "#a9aab1" }}>solve real problems.</div>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 24, color: "#a9aab1" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 10, color: "#4cc49a" }}><span style={{ width: 12, height: 12, borderRadius: 6, background: "#4cc49a" }} />Niramaya AI</span>
          <span>Hybrid RAG</span><span>FastAPI</span><span>PostgreSQL</span><span>93 tests passing</span>
        </div>
      </div>
    ),
    size,
  );
}
