import { ImageResponse } from "next/og";

export const alt = "Nikhil Raj — AI & Data Science Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "radial-gradient(circle at 85% 15%, #2a3a0c 0%, #07080b 55%)",
          color: "#eceae4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#a0a2ab" }}>
          <div style={{ width: 14, height: 14, borderRadius: 4, background: "#c8ff4d" }} />
          IIIT Manipur · B.Tech CSE (AI & DS)
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, fontWeight: 700, letterSpacing: -7, lineHeight: 0.9 }}>Nikhil Raj</div>
          <div style={{ marginTop: 28, fontSize: 44, color: "#c8ff4d" }}>I build AI products that people actually use.</div>
        </div>
        <div style={{ display: "flex", gap: 18, fontSize: 24, color: "#a0a2ab" }}>
          {["QuantumLearn AI", "Sahayak", "FinanSafe", "Quant-X", "COA Lab"].map((item) => (
            <div key={item} style={{ display: "flex", padding: "10px 20px", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 999 }}>
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
