import React from "react";

interface OrnamentalDividerProps {
  className?: string;
}

export function OrnamentalDivider({ className = "" }: OrnamentalDividerProps) {
  return (
    <div
      className={`flex items-center justify-center gap-3 w-full max-w-md mx-auto ${className}`}
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/70 to-gold" />
      <svg viewBox="0 0 64 24" className="w-14 h-5 shrink-0" fill="none">
        <path
          d="M32 2 L38 12 L32 22 L26 12 Z"
          fill="#762333"
          stroke="#D6A75C"
          strokeWidth="1.4"
        />
        <circle cx="32" cy="12" r="2.2" fill="#D6A75C" />
        <path
          d="M16 12 C20 7, 23 7, 25 12 C23 17, 20 17, 16 12 Z"
          stroke="#D6A75C"
          strokeWidth="1.2"
          fill="rgba(214, 167, 92, 0.18)"
        />
        <path
          d="M48 12 C44 7, 41 7, 39 12 C41 17, 44 17, 48 12 Z"
          stroke="#D6A75C"
          strokeWidth="1.2"
          fill="rgba(214, 167, 92, 0.18)"
        />
        <circle cx="8" cy="12" r="1.8" fill="#D6A75C" />
        <circle cx="56" cy="12" r="1.8" fill="#D6A75C" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/70 to-gold" />
    </div>
  );
}
