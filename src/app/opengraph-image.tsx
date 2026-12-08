import { ImageResponse } from "next/og";

// Edge runtime avoids a Windows-only path bug in the Node build of @vercel/og.
export const runtime = "edge";

export const alt = "Ananya Rajput · AI/ML & Full-Stack Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b0b0c", color: "#eeece5", padding: 72, fontFamily: "Georgia, serif" }}>
        <div style={{ display: "flex", fontSize: 26, color: "#9a9a93", letterSpacing: 4 }}>PORTFOLIO · 2026</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 130, lineHeight: 1, display: "flex" }}>ANANYA</div>
          <div style={{ fontSize: 130, lineHeight: 1, display: "flex", fontStyle: "italic", color: "#c8f560" }}>RAJPUT</div>
          <div style={{ fontSize: 34, marginTop: 36, color: "#9a9a93", display: "flex" }}>LLM evaluation · RAG · Full-Stack · CSE @ KIET</div>
        </div>
      </div>
    ),
    size
  );
}
