import React from "react";

interface GoldSparkleProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
}

export function GoldSparkle({
  className = "",
  size = "md",
  animated = false,
}: GoldSparkleProps) {
  const sizeClass =
    size === "sm" ? "w-5 h-5" : size === "lg" ? "w-11 h-11" : "w-8 h-8";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${sizeClass} ${
        animated ? "animate-sparkle" : ""
      } ${className}`}
    >
      {/* Vertical and horizontal fine crosshairs */}
      <line
        x1="32"
        y1="2"
        x2="32"
        y2="62"
        stroke="#D6A75C"
        strokeWidth="1.2"
        strokeOpacity="0.7"
      />
      <line
        x1="2"
        y1="32"
        x2="62"
        y2="32"
        stroke="#D6A75C"
        strokeWidth="1.2"
        strokeOpacity="0.7"
      />
      {/* 4-point star body */}
      <path
        d="M32 10 L35.5 28.5 L54 32 L35.5 35.5 L32 54 L28.5 35.5 L10 32 L28.5 28.5 Z"
        fill="#D6A75C"
        fillOpacity="0.28"
        stroke="#D6A75C"
        strokeWidth="1.2"
      />
      {/* Inner core */}
      <circle cx="32" cy="32" r="2.8" fill="#D6A75C" />
    </svg>
  );
}
