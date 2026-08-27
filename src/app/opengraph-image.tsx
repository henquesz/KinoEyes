import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a09",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#8f8879",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          <span>São Paulo, Brasil</span>
          <span>Editorial &amp; Documental</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            color: "#ede7d9",
            fontSize: 128,
            lineHeight: 0.95,
          }}
        >
          <span>Rafaela</span>
          <span style={{ color: "#c22a1e" }}>Neves</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
