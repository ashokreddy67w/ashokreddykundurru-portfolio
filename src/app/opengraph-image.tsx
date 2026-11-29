import { ImageResponse } from "next/og";

export const alt = "Ashok Reddy Kundurru — Co-Founder, Full-Stack Developer and AI Engineer: Building Products. Solving Problems. Engineering Technology.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#060606",
        color: "#f1efe8",
      }}
    >
      <div style={{ fontSize: 22, letterSpacing: 6, color: "#8d8a81" }}>CO-FOUNDER · FULL-STACK DEVELOPER · AI ENGINEER</div>
      <div style={{ fontSize: 42, color: "#f1efe8" }}>Ashok Reddy Kundurru</div>
      <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 0.98, letterSpacing: -3, display: "flex", flexDirection: "column" }}>
        <span>BUILDING PRODUCTS.</span>
        <span>SOLVING PROBLEMS.</span>
        <span style={{ color: "#c8ff3e" }}>ENGINEERING TECHNOLOGY.</span>
      </div>
    </div>,
    size,
  );
}
