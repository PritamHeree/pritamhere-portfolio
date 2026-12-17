export function KakashiMotif({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="27"
        stroke="#899DA9"
        strokeOpacity="0.5"
        strokeWidth="1.25"
        strokeDasharray="4 3"
      />
      <path
        d="M14 27 H36"
        stroke="#C5C9C4"
        strokeOpacity="0.45"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M28 22 H48"
        stroke="#899DA9"
        strokeOpacity="0.6"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M19 37 C25 43, 39 43, 45 37"
        stroke="#D6B68C"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M32 15 C36.5 16.5, 39 20.5, 36.5 24.5 C33.5 26 29.5 24, 28.5 20.5 C27.8 18, 29.5 16, 32 15 Z"
        fill="#758B77"
        fillOpacity="0.9"
      />
      <path
        d="M46.5 15 L44.5 20 L47.5 20 L45.5 25"
        stroke="#D6B68C"
        strokeOpacity="0.8"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
