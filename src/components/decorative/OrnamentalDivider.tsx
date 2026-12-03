import React from "react";

interface OrnamentalDividerProps {
  className?: string;
}

export function OrnamentalDivider({ className = "" }: OrnamentalDividerProps) {
  return (
    <div
      className={`flex items-center justify-center gap-3 w-full max-w-sm mx-auto ${className}`}
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-gold/55" />
      <svg viewBox="0 0 48 20" className="w-11 h-5 shrink-0" fill="none">
        <path
          d="M24 2 L29 10 L24 18 L19 10 Z"
          fill="#762333"
          stroke="#D6A75C"
          strokeWidth="1.2"
        />
        <circle cx="24" cy="10" r="1.8" fill="#D6A75C" />
        <circle cx="8" cy="10" r="1.4" fill="#D6A75C" />
        <circle cx="40" cy="10" r="1.4" fill="#D6A75C" />
      </svg>
      <div className="h-px flex-1 bg-gold/55" />
    </div>
  );
}
