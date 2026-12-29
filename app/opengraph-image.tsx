import { ImageResponse } from "next/og";

export const alt = "Mandate — Your AI agent can trade. You decide its limits.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#090c0c",
        color: "#edf0eb",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "65px 78px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          fontSize: 32,
          color: "#b4e8b4",
          marginBottom: 56,
        }}
      >
        ↗ Mandate.
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 76,
          lineHeight: 1.08,
          letterSpacing: -4,
        }}
      >
        <span>Your AI agent can trade.</span>
        <span style={{ color: "#b4e8b4", marginTop: 8 }}>
          You decide its limits.
        </span>
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #303a2e",
          marginTop: "auto",
          paddingTop: 24,
          justifyContent: "space-between",
          fontSize: 19,
          color: "#a4b29a",
        }}
      >
        <span>Policy & execution infrastructure for on-chain agents</span>
        <span>Sandbox · Test funds only</span>
      </div>
    </div>,
    size,
  );
}
