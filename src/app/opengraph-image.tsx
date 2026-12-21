import { ImageResponse } from "next/og";

export const alt = "Brave Planning: A real party for a real life.";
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
          background: "#b9532f",
          padding: 72,
          color: "#fbf4e8",
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 800, display: "flex" }}>Brave Planning</div>
        <div style={{ fontSize: 108, fontWeight: 900, lineHeight: 1.05, display: "flex" }}>
          A real party for a real life.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              background: "#f2a900",
              color: "#3b2418",
              fontSize: 32,
              fontWeight: 800,
              padding: "12px 28px",
              borderRadius: 999,
            }}
          >
            Coming soon · San Antonio
          </div>
        </div>
      </div>
    ),
    size,
  );
}
