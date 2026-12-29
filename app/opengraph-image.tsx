import { ImageResponse } from "next/og";

export const alt = "Mercant — AI makes the sale. You set the limits.";
export const size = { width: 1200, height: 630 };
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
          background: "#15151D",
          color: "#FAF5EA",
          padding: "64px 72px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Top subtle accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 8,
            background: "linear-gradient(90deg, #FFD84D 0%, #79A0FC 65%, #5EDB96 100%)",
            display: "flex",
          }}
        />

        {/* Brand row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                background: "#232532",
                border: "1px solid rgba(250,245,234,0.16)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="42" height="42" viewBox="0 0 36 36" fill="none">
                <path
                  d="M9.5 24.5V13.2L18 19.8L26.5 13.2V24.5"
                  stroke="#FAF5EA"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="18" cy="11.2" r="2.9" fill="#FFD84D" />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.02em" }}>
                Mercant
              </span>
              <span style={{ fontSize: 14, color: "rgba(250,245,234,0.62)", letterSpacing: "0.14em" }}>
                AGENTIC COMMERCE
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 18px",
              borderRadius: 999,
              background: "#FFD84D",
              color: "#15151D",
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.04em",
            }}
          >
            TEST MODE
          </div>
        </div>

        {/* Main headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 980 }}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Mercant — AI makes the sale.</span>
            <span style={{ color: "#FFD84D" }}>You set the limits.</span>
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.4,
              color: "rgba(250,245,234,0.78)",
              maxWidth: 880,
            }}
          >
            Merchants sell smarter and AI buyers check out inside a 7-rule Policy Gate with signed receipts and a hash-chained audit trail.
          </div>
        </div>

        {/* Bottom feature pills */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 14 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 18px",
                borderRadius: 999,
                border: "1px solid rgba(121,160,252,0.5)",
                background: "rgba(121,160,252,0.14)",
                color: "#DCE7FF",
                fontSize: 17,
                fontWeight: 600,
              }}
            >
              7-Rule Policy Gate
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 18px",
                borderRadius: 999,
                border: "1px solid rgba(94,219,150,0.45)",
                background: "rgba(94,219,150,0.14)",
                color: "#D3F9E4",
                fontSize: 17,
                fontWeight: 600,
              }}
            >
              Signed Receipts
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 18px",
                borderRadius: 999,
                border: "1px solid rgba(250,245,234,0.22)",
                background: "rgba(250,245,234,0.08)",
                color: "#FAF5EA",
                fontSize: 17,
                fontWeight: 600,
              }}
            >
              Hash-Chained Audit
            </div>
          </div>

          <span style={{ fontSize: 18, color: "rgba(250,245,234,0.58)", letterSpacing: "0.02em" }}>
            mercant.tech
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
