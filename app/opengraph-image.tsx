import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// public/brand/png/app-icon-dark-512.png
const markDataUrl = `data:image/png;base64,${readFileSync(
  join(process.cwd(), "public/brand/png/app-icon-dark-512.png")
).toString("base64")}`;

export const alt = "Polyflow — Speech AI evaluation for Haitian Creole";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
          background: "#12151A",
          color: "#F6F5F1",
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img src={markDataUrl} alt="" width={56} height={56} style={{ borderRadius: 14 }} />
          <span style={{ fontSize: 56, fontWeight: 700 }}>Polyflow</span>
          <span
            style={{
              fontSize: 22,
              color: "#B8BEC8",
              border: "1px solid #B8BEC8",
              borderRadius: 8,
              padding: "4px 12px",
            }}
          >
            eval
          </span>
        </div>
        <span style={{ fontSize: 34, color: "#D3D7DD", maxWidth: 900 }}>
          Independent speech AI evaluation, Haitian Creole first.
        </span>
      </div>
    ),
    { ...size }
  );
}
