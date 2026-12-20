import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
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
          background: "#070709",
        }}
      >
        <svg
          width="148"
          height="148"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="32"
            cy="32"
            r="24"
            stroke="#D8D2D3"
            strokeOpacity="0.4"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
          <circle cx="32" cy="32" r="18" stroke="#B5122B" strokeWidth="2" />
          <path
            d="M32 16 C38 21, 39 29, 32 32 C29 27, 29 21, 32 16 Z"
            fill="#211116"
            stroke="#D32943"
            strokeWidth="1.2"
          />
          <path
            d="M32 16 C38 21, 39 29, 32 32 C29 27, 29 21, 32 16 Z"
            fill="#211116"
            stroke="#D32943"
            strokeWidth="1.2"
            transform="rotate(120 32 32)"
          />
          <path
            d="M32 16 C38 21, 39 29, 32 32 C29 27, 29 21, 32 16 Z"
            fill="#211116"
            stroke="#D32943"
            strokeWidth="1.2"
            transform="rotate(240 32 32)"
          />
          <circle
            cx="32"
            cy="32"
            r="4.5"
            fill="#070709"
            stroke="#EAE5E6"
            strokeWidth="1.2"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
