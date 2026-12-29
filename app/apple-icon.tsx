import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#15151D",
          borderRadius: 42,
        }}
      >
        <svg width="144" height="144" viewBox="0 0 36 36" fill="none">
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
    ),
    { ...size },
  );
}
