export function KakashiMotif({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer moonlight-silver orbital arc */}
      <circle
        cx="32"
        cy="32"
        r="26"
        stroke="#D8D2D3"
        strokeOpacity="0.4"
        strokeWidth="1.2"
        strokeDasharray="6 4"
      />
      {/* Crimson eclipse ring */}
      <circle
        cx="32"
        cy="32"
        r="19"
        stroke="#B5122B"
        strokeOpacity="0.82"
        strokeWidth="1.4"
      />
      {/* Minimal geometric triad */}
      {[0, 120, 240].map((deg) => (
        <path
          key={deg}
          d="M32 16 C38 21, 39 29, 32 32 C29 27, 29 21, 32 16 Z"
          fill="#211116"
          stroke="#D32943"
          strokeWidth="1"
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="4.5" fill="#070709" stroke="#EAE5E6" strokeWidth="1" />
    </svg>
  );
}
