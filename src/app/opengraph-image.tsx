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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#050508",
          backgroundImage:
            "radial-gradient(circle at 25% 25%, rgba(34,197,94,0.15), transparent 50%), radial-gradient(circle at 75% 75%, rgba(56,189,248,0.1), transparent 50%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              backgroundColor: "#22c55e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontWeight: 700,
              color: "#050508",
            }}
          >
            &gt;
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#4ade80",
              fontFamily: "monospace",
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            Full-Stack Developer
          </div>
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#ffffff",
            textAlign: "center",
          }}
        >
          Mridul Krishna Purohit
        </div>
        <div
          style={{
            fontSize: 26,
            color: "#a3a3a3",
            marginTop: 20,
            textAlign: "center",
          }}
        >
          Building thoughtful web products, end to end
        </div>
      </div>
    ),
    { ...size }
  );
}