import React from "react";

interface HeritageMonumentProps {
  className?: string;
  showSun?: boolean;
}

export function HeritageMonument({
  className = "",
  showSun = true,
}: HeritageMonumentProps) {
  return (
    <svg
      viewBox="0 0 1200 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none w-full h-auto ${className}`}
      preserveAspectRatio="xMidYMax meet"
    >
      {/* Burnt Orange Traditional Circular Sun */}
      {showSun && (
        <g opacity="0.92">
          <circle cx="835" cy="138" r="78" fill="#C64B2E" />
          {/* Subtle woodcut horizontal grain lines across the sun */}
          <line x1="765" y1="108" x2="905" y2="108" stroke="#F9F5ED" strokeOpacity="0.16" strokeWidth="1.5" />
          <line x1="758" y1="126" x2="912" y2="126" stroke="#F9F5ED" strokeOpacity="0.14" strokeWidth="1.2" />
          <line x1="759" y1="148" x2="911" y2="148" stroke="#F9F5ED" strokeOpacity="0.15" strokeWidth="1.4" />
          <line x1="767" y1="168" x2="903" y2="168" stroke="#F9F5ED" strokeOpacity="0.14" strokeWidth="1.2" />
        </g>
      )}

      {/* Flying bird silhouette */}
      <path
        d="M525 142 C536 130, 548 134, 554 144 C561 133, 574 128, 586 137 C573 137, 562 143, 554 152 C546 143, 535 139, 525 142 Z"
        fill="#493023"
      />

      {/* Left Heritage Botanical Tree */}
      <g stroke="#493023" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M175 376 C178 320, 177 270, 168 220 M174 282 C152 256, 128 240, 102 228 M176 266 C202 242, 224 226, 250 214 M170 238 C154 210, 146 188, 144 166 M174 234 C194 208, 210 190, 224 168"
          strokeWidth="5.5"
        />
        <path
          d="M175 376 C181 335, 182 290, 178 242"
          strokeWidth="8"
        />
        {/* Foliage clusters */}
        {[
          [98, 212, 34],
          [135, 175, 42],
          [176, 148, 46],
          [222, 168, 40],
          [258, 206, 36],
          [156, 205, 36],
          [206, 202, 38],
          [120, 232, 30],
        ].map(([cx, cy, r], idx) => (
          <g key={idx}>
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="#493023"
              fillOpacity="0.88"
            />
            <circle
              cx={cx - r * 0.22}
              cy={cy - r * 0.22}
              r={r * 0.55}
              fill="#6C5040"
              fillOpacity="0.4"
            />
          </g>
        ))}
      </g>

      {/* Right Background Heritage Trees */}
      <g stroke="#493023" strokeLinecap="round">
        <path d="M975 376 L975 268 M975 304 L952 280 M975 292 L998 274" strokeWidth="4.5" />
        <circle cx="950" cy="264" r="24" fill="#493023" fillOpacity="0.85" />
        <circle cx="976" cy="246" r="28" fill="#493023" fillOpacity="0.9" />
        <circle cx="1002" cy="266" r="23" fill="#493023" fillOpacity="0.85" />

        <path d="M1070 376 L1070 296 M1070 322 L1052 304 M1070 314 L1090 298" strokeWidth="4" />
        <circle cx="1050" cy="292" r="20" fill="#493023" fillOpacity="0.8" />
        <circle cx="1072" cy="276" r="24" fill="#493023" fillOpacity="0.86" />
        <circle cx="1094" cy="294" r="19" fill="#493023" fillOpacity="0.8" />
      </g>

      {/* Central Stepped Heritage Stupa / Monument */}
      <g>
        {/* Top finial dome */}
        <path
          d="M668 128 C668 104, 732 104, 732 128 Z"
          fill="#F9F5ED"
          stroke="#493023"
          strokeWidth="2.4"
        />
        <rect x="660" y="128" width="80" height="12" fill="#EFE7D8" stroke="#493023" strokeWidth="2.2" />

        {/* Main Stupa Dome */}
        <path
          d="M578 214 C578 134, 822 134, 822 214 Z"
          fill="#F9F5ED"
          stroke="#493023"
          strokeWidth="2.8"
        />
        {/* Masonry horizontal arcs on dome */}
        <path d="M590 194 Q700 182 810 194" stroke="#493023" strokeWidth="1.2" strokeOpacity="0.65" />
        <path d="M610 174 Q700 164 790 174" stroke="#493023" strokeWidth="1.2" strokeOpacity="0.65" />
        <path d="M636 156 Q700 148 764 156" stroke="#493023" strokeWidth="1.2" strokeOpacity="0.65" />

        {/* Circular heritage windows on dome */}
        {[616, 658, 700, 742, 784].map((cx, i) => (
          <g key={i}>
            <circle cx={cx} cy={i === 2 ? 186 : 196} r={i === 2 ? 10 : 7.5} fill="#493023" />
            <circle cx={cx} cy={i === 2 ? 186 : 196} r={i === 2 ? 5 : 3.5} fill="#F9F5ED" />
          </g>
        ))}

        {/* Upper Terrace */}
        <rect x="460" y="214" width="480" height="32" fill="#F9F5ED" stroke="#493023" strokeWidth="2.6" />
        <line x1="460" y1="226" x2="940" y2="226" stroke="#493023" strokeWidth="1.2" strokeOpacity="0.65" />
        <line x1="460" y1="236" x2="940" y2="236" stroke="#493023" strokeWidth="1.2" strokeOpacity="0.65" />

        {/* Middle Terrace */}
        <rect x="370" y="246" width="660" height="44" fill="#EFE7D8" stroke="#493023" strokeWidth="2.6" />
        <line x1="370" y1="260" x2="1030" y2="260" stroke="#493023" strokeWidth="1.2" strokeOpacity="0.6" />
        <line x1="370" y1="274" x2="1030" y2="274" stroke="#493023" strokeWidth="1.2" strokeOpacity="0.6" />

        {/* Lower Base Terrace */}
        <rect x="275" y="290" width="850" height="86" fill="#F9F5ED" stroke="#493023" strokeWidth="2.8" />
        {[304, 318, 332, 346, 360].map((y) => (
          <line
            key={y}
            x1="275"
            y1={y}
            x2="1125"
            y2={y}
            stroke="#493023"
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />
        ))}

        {/* Stone vertical joints across terraces */}
        {Array.from({ length: 24 }).map((_, i) => {
          const x = 300 + i * 34;
          return (
            <line
              key={x}
              x1={x}
              y1={290}
              x2={x}
              y2={376}
              stroke="#493023"
              strokeWidth="1"
              strokeOpacity="0.35"
            />
          );
        })}

        {/* Left Stepped Staircase */}
        <g>
          <polygon points="345,376 475,214 555,214 495,376" fill="#EFE7D8" stroke="#493023" strokeWidth="2.4" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((step) => {
            const y = 228 + step * 15;
            const x1 = 468 - step * 12.5;
            const x2 = 548 - step * 6;
            return (
              <line
                key={step}
                x1={x1}
                y1={y}
                x2={x2}
                y2={y}
                stroke="#493023"
                strokeWidth="2"
              />
            );
          })}
        </g>

        {/* Central / Right Stepped Staircase */}
        <g>
          <polygon points="620,376 700,246 780,246 740,376" fill="#EFE7D8" stroke="#493023" strokeWidth="2.4" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((step) => {
            const y = 260 + step * 15;
            const x1 = 692 - step * 9;
            const x2 = 774 - step * 4.5;
            return (
              <line
                key={step}
                x1={x1}
                y1={y}
                x2={x2}
                y2={y}
                stroke="#493023"
                strokeWidth="2"
              />
            );
          })}
        </g>

        {/* Archway portals on lower right */}
        <path d="M915 376 V336 C915 322, 945 322, 945 336 V376 Z" fill="#493023" />
        <path d="M1015 376 V344 C1015 334, 1037 334, 1037 344 V376 Z" fill="#493023" />

        {/* Ground line */}
        <line x1="40" y1="376" x2="1160" y2="376" stroke="#493023" strokeWidth="3" />
      </g>
    </svg>
  );
}
