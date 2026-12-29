import React from "react";

interface HirayaEmblemProps {
  className?: string;
  sunColor?: string;
}

export function HirayaEmblem({
  className = "w-7 h-7",
  sunColor = "#D6A354",
}: HirayaEmblemProps) {
  return (
    <svg
      viewBox="0 0 48 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="24" cy="12" r="5.2" fill={sunColor} />
      <path
        d="M3 22 C13 15.5, 22 19, 32 13.5 C38 10.5, 42 12, 45 14"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M3 28 C14 21.5, 24 25, 34 19.5 C39 16.8, 42.5 18, 45 19.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.78"
      />
      <path
        d="M5 33.5 C16 27.5, 26 30.5, 36 25.5 C40 23.5, 43 24.5, 45 25.5"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.52"
      />
    </svg>
  );
}
