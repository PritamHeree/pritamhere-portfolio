import type { ReactNode } from "react";

interface SkillLogoProps {
  name: string;
  className?: string;
}

/**
 * Recognizable official brand & domain vector emblems for every listed skill.
 * Zero external CDN dependencies so marks render crisply across offline & headless checks.
 */
export function SkillLogo({ name, className = "h-7 w-7" }: SkillLogoProps) {
  const normalized = name.trim();

  const renderMark = (): ReactNode => {
    switch (normalized) {
      case "Python":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <path
              fill="#3776AB"
              d="M15.88 3.2c-6.48 0-6.08 2.81-6.08 2.81l.01 2.91h6.19v.87H7.36S3.2 9.32 3.2 15.87c0 6.55 3.63 6.32 3.63 6.32h2.17v-3.04s-.12-3.63 3.57-3.63h6.14s3.45.06 3.45-3.33V6.61S22.68 3.2 15.88 3.2zm-3.42 1.98a1.11 1.11 0 1 1 0 2.22 1.11 1.11 0 0 1 0-2.22z"
            />
            <path
              fill="#FFD43B"
              d="M16.12 28.8c6.48 0 6.08-2.81 6.08-2.81l-.01-2.91H16v-.87h8.64s4.16.47 4.16-6.08c0-6.55-3.63-6.32-3.63-6.32H23v3.04s.12 3.63-3.57 3.63h-6.14s-3.45-.06-3.45 3.33v5.58s-.52 3.41 6.28 3.41zm3.42-1.98a1.11 1.11 0 1 1 0-2.22 1.11 1.11 0 0 1 0 2.22z"
            />
          </svg>
        );

      case "TypeScript":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <rect x="3" y="3" width="26" height="26" rx="3" fill="#3178C6" />
            <path
              fill="#FFFFFF"
              d="M18.1 15.4h-3.3v10.2h-2.7V15.4H8.8v-2.3h9.3v2.3zm8.2 7.5c0 2.2-1.6 3.5-4.3 3.5-1.5 0-2.9-.4-3.8-1.1v-2.4c.9.7 2.2 1.2 3.5 1.2 1.2 0 1.9-.5 1.9-1.2 0-.8-.7-1.1-2.2-1.7-2-.8-3.2-1.7-3.2-3.7 0-2.1 1.6-3.5 4.1-3.5 1.4 0 2.6.3 3.4.9v2.3c-.9-.5-2-.9-3.1-.9-1.1 0-1.7.4-1.7 1.1 0 .7.6 1 2.1 1.6 2 .8 3.3 1.7 3.3 3.8z"
            />
          </svg>
        );

      case "JavaScript":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <rect x="3" y="3" width="26" height="26" rx="3" fill="#F7DF1E" />
            <path
              fill="#11171B"
              d="M15.8 22.8c0 2.4-1.4 3.5-3.4 3.5-1.5 0-2.5-.8-3.1-1.9l2-1.2c.4.7.7 1.2 1.5 1.2.8 0 1.2-.3 1.2-1.5v-8.1h2.4v8zm10.1.3c0 2.1-1.7 3.3-4.1 3.3-1.9 0-3.2-.8-4-2l2-1.2c.5.9 1.2 1.4 2.3 1.4 1 0 1.6-.4 1.6-1.1 0-.8-.6-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.8 0-1.9 1.5-3.3 3.8-3.3 1.6 0 2.8.6 3.6 2l-1.9 1.2c-.4-.8-.9-1.1-1.6-1.1-.8 0-1.3.5-1.3 1.1 0 .7.5 1 1.6 1.5l.6.3c2.1.9 3.4 1.8 3.4 3.9z"
            />
          </svg>
        );

      case "C++":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" fill="#00599C" />
            <polygon points="16,16 28,23 16,30 4,23" fill="#004482" />
            <polygon points="28,9 28,23 16,16" fill="#659AD2" />
            <path
              fill="#FFFFFF"
              d="M15.8 21.8c-3.2 0-5.8-2.6-5.8-5.8s2.6-5.8 5.8-5.8c2.1 0 3.9 1.1 4.9 2.8l-2.6 1.5c-.5-.8-1.3-1.3-2.3-1.3-1.6 0-2.9 1.3-2.9 2.9s1.3 2.9 2.9 2.9c1 0 1.9-.5 2.4-1.3l2.6 1.5c-1 1.6-2.8 2.6-5 2.6z"
            />
            <path
              fill="#FFFFFF"
              d="M21.2 15.2v-1.2h-1.2v1.2h-1.2v1.2H20v1.2h1.2v-1.2h1.2v-1.2h-1.2zm4.4 0v-1.2h-1.2v1.2h-1.2v1.2h1.2v1.2h1.2v-1.2h1.2v-1.2h-1.2z"
            />
          </svg>
        );

      case "C#":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" fill="#68217A" />
            <polygon points="16,16 28,23 16,30 4,23" fill="#512BD4" />
            <polygon points="28,9 28,23 16,16" fill="#9B4F96" />
            <path
              fill="#FFFFFF"
              d="M15.3 21.8c-3.2 0-5.8-2.6-5.8-5.8s2.6-5.8 5.8-5.8c2.1 0 4 1.1 5 2.8l-2.6 1.5c-.5-.8-1.4-1.3-2.4-1.3-1.6 0-2.9 1.3-2.9 2.9s1.3 2.9 2.9 2.9c1 0 1.9-.5 2.4-1.3l2.6 1.5c-1 1.6-2.9 2.6-5 2.6z"
            />
            <path
              fill="#FFFFFF"
              d="M22.2 13.3l-.3 1.4h1.3l.3-1.4h1.1l-.3 1.4h1v1h-1.2l-.3 1.3h1.2v1h-1.4l-.3 1.4h-1.1l.3-1.4h-1.3l-.3 1.4h-1.1l.3-1.4h-1v-1h1.2l.3-1.3h-1.2v-1h1.4l.3-1.4h1.1zm-.8 2.4l-.3 1.3h1.3l.3-1.3h-1.3z"
            />
          </svg>
        );

      case "Java":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <path
              fill="#EA2D2E"
              d="M15.4 13.4c-1.8-1.2.4-3.3 1.4-4.7 1.1-1.6.3-3.1-.5-4.3 2.6 1.5 3.1 3.7 1.8 5.6-1 1.5-2.1 2.2-1.7 3.4h-1zm3.4-1.2c-.9-.9.6-2.2 1.3-3.3.7-1.1.3-2.2-.4-3.1 2 1.2 2.2 2.9 1.1 4.4-.7 1-1.5 1.4-1.1 2h-.9z"
            />
            <path
              fill="none"
              stroke="#5382A1"
              strokeWidth="1.9"
              strokeLinecap="round"
              d="M9.5 15.5h11.2v4.6a5.6 5.6 0 0 1-11.2 0v-4.6z"
            />
            <path
              fill="none"
              stroke="#5382A1"
              strokeWidth="1.8"
              strokeLinecap="round"
              d="M20.7 16.5h1.9a2.1 2.1 0 0 1 0 4.2h-1.9M7.2 26.8c4.4 1.3 12.6 1.4 16.8-.2M9.5 23.8c3.6.9 9.2 1 12.4-.2"
            />
          </svg>
        );

      case "PHP":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <ellipse cx="16" cy="16" rx="14" ry="8.5" fill="#777BB4" />
            <ellipse
              cx="16"
              cy="16"
              rx="13.2"
              ry="7.7"
              fill="none"
              stroke="#AEB2D5"
              strokeWidth="0.9"
            />
            <text
              x="16"
              y="18.6"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9.2"
              fontWeight="700"
              fontStyle="italic"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              php
            </text>
          </svg>
        );

      case "SQL":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <ellipse cx="16" cy="7.5" rx="9.5" ry="3.5" fill="#829AA8" />
            <path
              fill="#336791"
              d="M6.5 7.5v17c0 1.9 4.25 3.5 9.5 3.5s9.5-1.6 9.5-3.5v-17c0 1.9-4.25 3.5-9.5 3.5s-9.5-1.6-9.5-3.5z"
            />
            <path
              fill="none"
              stroke="#E9E8E0"
              strokeOpacity="0.65"
              strokeWidth="1.2"
              d="M6.5 13.5c0 1.9 4.25 3.5 9.5 3.5s9.5-1.6 9.5-3.5M6.5 19c0 1.9 4.25 3.5 9.5 3.5s9.5-1.6 9.5-3.5"
            />
            <text
              x="16"
              y="26.5"
              textAnchor="middle"
              fill="#D5B68E"
              fontSize="6"
              fontWeight="700"
              fontFamily="ui-monospace, monospace"
            >
              SQL
            </text>
          </svg>
        );

      case "React & Next.js":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <g fill="none" stroke="#61DAFB" strokeWidth="1.5">
              <ellipse cx="16" cy="16" rx="12" ry="4.8" />
              <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" />
              <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" />
            </g>
            <circle cx="16" cy="16" r="2.2" fill="#61DAFB" />
            <circle cx="24.5" cy="24.5" r="5" fill="#11171B" stroke="#E9E8E0" strokeWidth="1" />
            <path d="M22.6 26.8v-4.6l4 4.8v-4.8" fill="none" stroke="#E9E8E0" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );

      case "Node.js & REST APIs":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <polygon
              points="16,2.5 27.5,9.2 27.5,22.8 16,29.5 4.5,22.8 4.5,9.2"
              fill="#339933"
            />
            <polygon
              points="16,5.5 24.9,10.7 24.9,21.3 16,26.5 7.1,21.3 7.1,10.7"
              fill="#151B20"
            />
            <text
              x="16"
              y="18.5"
              textAnchor="middle"
              fill="#68D368"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="ui-monospace, monospace"
            >
              JS
            </text>
          </svg>
        );

      case "PostgreSQL":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <path
              fill="#336791"
              d="M22.5 6.5c-2.2-1.4-5.2-.9-6.5.2-1.3-1.1-4.3-1.6-6.5-.2C6.8 8.3 6 12.6 7.5 16.5c1.1 2.9 3.6 4.7 5.7 5.1-.1 2.2.7 4.4 2.8 4.9 1.9.4 3.4-.9 3.6-2.8.1-.9-.3-1.9-1-2.2 1.8-.6 3.7-2 4.9-5C26 12.6 25.2 8.3 22.5 6.5z"
            />
            <path
              fill="none"
              stroke="#E9E8E0"
              strokeWidth="1.4"
              strokeLinecap="round"
              d="M12.2 12.4a1.1 1.1 0 1 0 0 .1M19.8 12.4a1.1 1.1 0 1 0 0 .1M16 14.5v7.5c0 2.1 1.3 3.4 2.5 3.4M10.5 19c1.2 1.6 3.1 2.5 5.5 2.5s4.3-.9 5.5-2.5"
            />
          </svg>
        );

      case "MySQL":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <path
              fill="none"
              stroke="#4479A1"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 23.5c2.2-6 6-12.5 12-13.5 3.5-.6 6.2 1.1 7.6 3.6 1 .1 2.5-.4 3.4-1.3-.3 1.9-1.5 3.4-3.1 4.1-.7 2.8-3 4.8-6.4 5.5-1.2.2-1.9 1-2.2 2"
            />
            <path
              fill="none"
              stroke="#E48E00"
              strokeWidth="1.7"
              strokeLinecap="round"
              d="M11 24.5h13.5M14.5 13c1.8-1 4.2-.8 5.8.6"
            />
          </svg>
        );

      case "MongoDB":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <path
              fill="#47A248"
              d="M16.2 3.2S22.5 9.8 22.5 17.6c0 5.3-3.5 8.9-5.8 10.2V29.5h-1v-1.7C13.4 26.5 9.8 22.9 9.8 17.6c0-7.8 6.4-14.4 6.4-14.4z"
            />
            <path
              fill="#9CB39E"
              opacity="0.45"
              d="M16.2 3.2v24.6c2.3-1.3 6.3-4.9 6.3-10.2 0-7.8-6.3-14.4-6.3-14.4z"
            />
          </svg>
        );

      case "PyTorch":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <path
              fill="none"
              stroke="#EE4C2C"
              strokeWidth="2.8"
              strokeLinecap="round"
              d="M22.2 10.6a8.6 8.6 0 1 1-12.2.1L16 4.7"
            />
            <circle cx="19.8" cy="7.9" r="1.8" fill="#EE4C2C" />
          </svg>
        );

      case "TensorFlow":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <polygon points="16.5,4 27.5,10.3 27.5,15 16.5,8.7 16.5,28 12.7,25.8 12.7,11.1 4.5,15.8 4.5,11" fill="#FF6F00" />
            <polygon points="16.5,14.5 22.8,18.1 22.8,22.2 19,20 19,26.5 16.5,28" fill="#FFA800" />
          </svg>
        );

      case "Scikit-Learn":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <circle cx="13.5" cy="18.5" r="8" fill="#3499CD" fillOpacity="0.92" />
            <circle cx="20.5" cy="13.5" r="6.5" fill="#F7931E" fillOpacity="0.92" />
            <path
              d="M14 14l2.2 4.5L20 15.8l-3.4-2.8z"
              fill="#FFFFFF"
              fillOpacity="0.88"
            />
          </svg>
        );

      case "LangChain":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <rect x="4" y="4" width="24" height="24" rx="5" fill="#1C3C3C" stroke="#788F7B" strokeWidth="1.2" />
            <path
              fill="none"
              stroke="#E9E8E0"
              strokeWidth="2"
              strokeLinecap="round"
              d="M11 18.5a3.5 3.5 0 0 1 0-7h2.5M21 13.5a3.5 3.5 0 0 1 0 7h-2.5M12.5 15h7"
            />
            <circle cx="21.5" cy="9.5" r="1.5" fill="#D5B68E" />
          </svg>
        );

      case "Framer Motion":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <polygon points="6,4 26,4 26,12 16,12" fill="#0055FF" />
            <polygon points="6,12 16,12 26,20 6,20" fill="#BB4B96" />
            <polygon points="6,20 16,20 16,28" fill="#FFF312" />
          </svg>
        );

      case "Three.js":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <g fill="none" stroke="#E9E8E0" strokeWidth="1.4" strokeLinejoin="round">
              <polygon points="16,4 28,25 4,25" />
              <polygon points="16,4 22,14.5 10,14.5" />
              <polygon points="10,14.5 16,25 4,25" stroke="#829AA8" />
              <polygon points="22,14.5 28,25 16,25" stroke="#D5B68E" />
              <polygon points="16,25 10,14.5 22,14.5" />
            </g>
          </svg>
        );

      case "Git":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <rect
              x="7.5"
              y="7.5"
              width="17"
              height="17"
              rx="2.5"
              transform="rotate(45 16 16)"
              fill="#F05032"
            />
            <path
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
              d="M13 10.5l6.5 6.5M16 13.5v8"
            />
            <circle cx="16" cy="13.5" r="2" fill="#FFFFFF" />
            <circle cx="16" cy="21" r="2" fill="#FFFFFF" />
            <circle cx="19.5" cy="17" r="2" fill="#FFFFFF" />
          </svg>
        );

      case "GitHub":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <path
              fill="#E9E8E0"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M16 3.5C9.1 3.5 3.5 9.1 3.5 16c0 5.5 3.6 10.2 8.5 11.8.6.1.8-.3.8-.6v-2.2c-3.5.7-4.2-1.7-4.2-1.7-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.7-2.8-.3-5.7-1.4-5.7-6.2 0-1.4.5-2.5 1.3-3.4-.1-.3-.6-1.6.1-3.3 0 0 1.1-.3 3.5 1.3a12 12 0 0 1 6.3 0c2.4-1.6 3.5-1.3 3.5-1.3.7 1.7.2 3 .1 3.3.8.9 1.3 2 1.3 3.4 0 4.8-2.9 5.9-5.7 6.2.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.9.6 4.9-1.6 8.5-6.3 8.5-11.8C28.5 9.1 22.9 3.5 16 3.5z"
            />
          </svg>
        );

      case "VS Code":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <path fill="#0065A9" d="M22.8 4.2l5 2.4v18.8l-5 2.4-13.6-12.4 2.7-2.7 10.9 8.2V7.9L11.9 16l-2.7-2.6z" />
            <path fill="#007ACC" d="M4.2 10.5l2.5-1.4 16.1 11.4v7.3L6.7 17.5l-2.5-1.4z" />
            <path fill="#24ADF3" d="M22.8 4.2v23.6l5-2.4V6.6z" />
          </svg>
        );

      case "Visual Studio":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <path fill="#854CC7" d="M22 3.5L28 6v20l-6 2.5L9.5 16.3 6 19l-2.2-1.1v-3.8L6 13l3.5 2.7z" />
            <path fill="#B07CE8" d="M22 3.5v25l6-2.5V6z" />
            <polygon points="12.5,16 21,9.5 21,22.5" fill="#151B20" />
          </svg>
        );

      case "Jupyter Notebook":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <ellipse
              cx="16"
              cy="16"
              rx="11.5"
              ry="4.2"
              transform="rotate(-18 16 16)"
              fill="none"
              stroke="#F37626"
              strokeWidth="2.1"
            />
            <ellipse
              cx="16"
              cy="16"
              rx="11.5"
              ry="4.2"
              transform="rotate(18 16 16)"
              fill="none"
              stroke="#767677"
              strokeWidth="1.5"
            />
            <circle cx="24" cy="7.5" r="2.2" fill="#9E9E9E" />
            <circle cx="8" cy="24.5" r="2.6" fill="#616161" />
            <circle cx="9.2" cy="7.2" r="1.5" fill="#9E9E9E" />
          </svg>
        );

      case "Kaggle":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <rect x="4" y="4" width="24" height="24" rx="4" fill="#151B20" stroke="#20BEFF" strokeWidth="1.2" />
            <path
              fill="#20BEFF"
              d="M11 8v16h2.6v-5.2l1.6-1.5 4.4 6.7h3.2l-5.7-8.4 5.2-5.1h-3.3l-5.4 5.6V8H11z"
            />
          </svg>
        );

      case "Weights & Biases":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <rect x="4" y="4" width="24" height="24" rx="4" fill="#11171B" stroke="#FFBE00" strokeOpacity="0.6" strokeWidth="1.1" />
            <circle cx="10.5" cy="11.5" r="2.2" fill="#FFBE00" />
            <circle cx="16" cy="11.5" r="2.2" fill="#FFBE00" />
            <circle cx="21.5" cy="11.5" r="2.2" fill="#829AA8" />
            <circle cx="10.5" cy="17.5" r="2.2" fill="#FFBE00" />
            <rect x="14.5" y="15.5" width="9" height="4" rx="2" fill="#E9E8E0" />
            <rect x="8.5" y="21.5" width="15" height="2.8" rx="1.4" fill="#FFBE00" />
          </svg>
        );

      case "Machine Learning":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <path d="M6 25h20M6 25V7" fill="none" stroke="#829AA8" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M8 21.5Q15 19 25 9" fill="none" stroke="#D5B68E" strokeWidth="2" strokeLinecap="round" />
            <circle cx="10" cy="19" r="2" fill="#788F7B" />
            <circle cx="16" cy="16" r="2" fill="#E9E8E0" />
            <circle cx="22.5" cy="11.5" r="2" fill="#D5B68E" />
          </svg>
        );

      case "Deep Learning":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <g stroke="#829AA8" strokeOpacity="0.65" strokeWidth="1.2">
              <line x1="7" y1="10" x2="16" y2="8" />
              <line x1="7" y1="10" x2="16" y2="16" />
              <line x1="7" y1="22" x2="16" y2="16" />
              <line x1="7" y1="22" x2="16" y2="24" />
              <line x1="16" y1="8" x2="25" y2="16" />
              <line x1="16" y1="16" x2="25" y2="16" />
              <line x1="16" y1="24" x2="25" y2="16" />
            </g>
            <circle cx="7" cy="10" r="2.2" fill="#C5CBC9" />
            <circle cx="7" cy="22" r="2.2" fill="#C5CBC9" />
            <circle cx="16" cy="8" r="2.2" fill="#829AA8" />
            <circle cx="16" cy="16" r="2.2" fill="#D5B68E" />
            <circle cx="16" cy="24" r="2.2" fill="#829AA8" />
            <circle cx="25" cy="16" r="2.6" fill="#788F7B" />
          </svg>
        );

      case "NLP":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <rect x="4" y="6" width="24" height="16" rx="3" fill="none" stroke="#829AA8" strokeWidth="1.6" />
            <path d="M11 22v5l5-5" fill="#151B20" stroke="#829AA8" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M9 14h2l2-4 3 8 2-4h5" fill="none" stroke="#D5B68E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );

      case "LLMs":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <polygon points="16,4 27,10.5 27,21.5 16,28 5,21.5 5,10.5" fill="none" stroke="#829AA8" strokeWidth="1.5" />
            <path d="M16 4v24M5 10.5l22 11M27 10.5L5 21.5" stroke="#C5CBC9" strokeOpacity="0.45" strokeWidth="1.1" />
            <circle cx="16" cy="16" r="3" fill="#D5B68E" />
          </svg>
        );

      case "RAG & LangGraph":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <rect x="5" y="6" width="8" height="10" rx="1.5" fill="none" stroke="#C5CBC9" strokeWidth="1.5" />
            <path d="M13 11h7a4 4 0 0 1 0 8h-3" fill="none" stroke="#D5B68E" strokeWidth="1.7" strokeLinecap="round" />
            <polygon points="16,16.5 13,19 16,21.5" fill="#D5B68E" />
            <circle cx="9" cy="23.5" r="3" fill="#788F7B" />
            <path d="M9 20.5v-4.5" stroke="#829AA8" strokeWidth="1.4" />
          </svg>
        );

      case "Explainable AI":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <polygon points="14,5 22,19 6,19" fill="none" stroke="#E9E8E0" strokeWidth="1.6" strokeLinejoin="round" />
            <line x1="3" y1="14" x2="10" y2="14" stroke="#E9E8E0" strokeWidth="1.6" />
            <line x1="18.5" y1="12" x2="28" y2="8" stroke="#829AA8" strokeWidth="1.7" />
            <line x1="19.5" y1="14" x2="28" y2="14" stroke="#D5B68E" strokeWidth="1.7" />
            <line x1="20.5" y1="16" x2="28" y2="20" stroke="#788F7B" strokeWidth="1.7" />
            <rect x="6" y="23.5" width="10" height="2" rx="1" fill="#D5B68E" />
            <rect x="18" y="23.5" width="6" height="2" rx="1" fill="#829AA8" />
          </svg>
        );

      case "Trustworthy AI":
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <path
              fill="none"
              stroke="#788F7B"
              strokeWidth="1.8"
              strokeLinejoin="round"
              d="M16 4l10 4v7.5c0 6.2-4.2 10.6-10 12.5-5.8-1.9-10-6.3-10-12.5V8l10-4z"
            />
            <path
              fill="none"
              stroke="#D5B68E"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11.5 16l3 3 6-6.5"
            />
          </svg>
        );

      default:
        return (
          <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
            <polygon points="16,4 27,10.5 27,21.5 16,28 5,21.5 5,10.5" fill="none" stroke="#D5B68E" strokeWidth="1.6" />
            <circle cx="16" cy="16" r="3" fill="#829AA8" />
          </svg>
        );
    }
  };

  return <>{renderMark()}</>;
}
