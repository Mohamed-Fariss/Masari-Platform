import { ImageResponse } from "next/og";

// Social preview cards (Open Graph). The image renderer cannot shape Arabic letters,
// so the cards use Latin text only; the Arabic title is in the page's og:title.
export const OG_SIZE = { width: 1200, height: 630 };

export function ogCard({ kicker, title, subtitle }: { kicker: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #1e3a8a 0%, #172554 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#f6ad55",
              color: "#172554",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            M
          </div>
          <div style={{ fontSize: 40, fontWeight: 800 }}>Masari</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 30, color: "#f6ad55", fontWeight: 700 }}>{kicker}</div>
          <div style={{ fontSize: title.length > 28 ? 64 : 88, fontWeight: 800, lineHeight: 1.05 }}>{title}</div>
          <div style={{ fontSize: 32, color: "#bfdbfe" }}>{subtitle}</div>
        </div>
        <div style={{ fontSize: 26, color: "#93c5fd" }}>Post-bac guidance for Moroccan students · free</div>
      </div>
    ),
    OG_SIZE,
  );
}
