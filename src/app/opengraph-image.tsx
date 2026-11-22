import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Ben Hernandez — Video Editor & Filmmaker";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#08080a",
          backgroundImage:
            "radial-gradient(circle at 85% 95%, rgba(217, 168, 91, 0.28) 0%, rgba(138, 67, 18, 0.12) 38%, rgba(8, 8, 10, 0) 70%)",
          color: "#f2f0eb",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Top Row: BH Playhead Mark + Status */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg
              width="58"
              height="58"
              viewBox="0 0 96 96"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="96" height="96" rx="20" fill="#121216" />
              <rect
                x="2"
                y="2"
                width="92"
                height="92"
                rx="18"
                stroke="rgba(242,240,235,0.18)"
                strokeWidth="2"
              />
              <path
                d="M 20 24 L 20 72"
                stroke="#f2f0eb"
                strokeWidth="5.5"
                strokeLinecap="square"
              />
              <path
                d="M 20 24 L 34 24 C 41.2 24 44.8 28.2 44.8 35.2 C 44.8 42 40.8 46 33.8 46 L 26.5 46"
                stroke="#f2f0eb"
                strokeWidth="5.5"
                strokeLinecap="square"
                strokeLinejoin="round"
              />
              <path
                d="M 26.5 50 L 35.2 50 C 42.8 50 46.5 54.3 46.5 61 C 46.5 67.8 42.4 72 34.8 72 L 20 72"
                stroke="#f2f0eb"
                strokeWidth="5.5"
                strokeLinecap="square"
                strokeLinejoin="round"
              />
              <path
                d="M 55 48 L 76 48"
                stroke="#f2f0eb"
                strokeWidth="5.5"
                strokeLinecap="square"
              />
              <path
                d="M 76 24 L 76 72"
                stroke="#f2f0eb"
                strokeWidth="5.5"
                strokeLinecap="square"
              />
              <path d="M 50 13.5 L 60 13.5 L 55 20.5 Z" fill="#d9a85b" />
              <path
                d="M 55 20 L 55 76"
                stroke="#d9a85b"
                strokeWidth="5"
                strokeLinecap="square"
              />
            </svg>

            <span
              style={{
                fontSize: "18px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#8c8a84",
              }}
            >
              PORTFOLIO
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "18px",
              color: "#c9c6be",
            }}
          >
            <div
              style={{
                width: "9px",
                height: "9px",
                borderRadius: "9999px",
                backgroundColor: "#d9a85b",
              }}
            />
            <span>Available for Freelance &amp; Part-Time</span>
          </div>
        </div>

        {/* Center Title Block */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.04,
              color: "#f2f0eb",
            }}
          >
            Ben Hernandez
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 400,
              color: "#d9a85b",
              letterSpacing: "-0.01em",
            }}
          >
            Video Editor &amp; Filmmaker
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#9b9890",
              maxWidth: "820px",
              lineHeight: 1.45,
            }}
          >
            Long-form YouTube, VSLs, short films, and vertical short-form edits —
            cut in DaVinci Resolve &amp; CapCut Pro.
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "26px",
            fontSize: "19px",
            color: "#c9c6be",
          }}
        >
          <div style={{ display: "flex", gap: "36px" }}>
            <span>120+ Long-Form</span>
            <span>150+ Short-Form</span>
            <span>3 Years Experience</span>
          </div>
          <span style={{ color: "#8c8a84" }}>benhrnndz-vid-editor.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
