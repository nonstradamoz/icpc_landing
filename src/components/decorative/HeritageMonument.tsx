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
      viewBox="0 0 1200 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none w-full h-auto ${className}`}
      preserveAspectRatio="xMidYMax meet"
    >
      {/* Burnt-Orange Terracotta Sun tucked behind upper-right dome */}
      {showSun && (
        <g>
          <circle cx="835" cy="146" r="76" fill="#C64B2E" />
          {/* Subtle woodcut grain streaks */}
          <path
            d="M766 116 H904 M760 134 H910 M762 156 H908 M772 178 H898"
            stroke="#F9F5ED"
            strokeOpacity="0.16"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Flying Bird Silhouette */}
      <path
        d="M522 146 C533 135, 545 139, 551 148 C558 137, 571 132, 583 141 C570 141, 559 147, 551 156 C543 147, 532 143, 522 146 Z"
        fill="#493023"
      />

      {/* Left Organic Botanical Tree (Reference Engraving Style) */}
      <g>
        {/* Trunk & tapered branches */}
        <path
          d="M174 394 C178 345, 179 300, 171 245 C168 225, 162 206, 152 186"
          stroke="#493023"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M174 394 C180 352, 184 308, 180 264"
          stroke="#493023"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M174 295 C148 268, 122 252, 92 242 M176 280 C206 254, 232 238, 260 228 M171 250 C145 224, 126 204, 114 182 M175 246 C198 220, 218 202, 234 180 M164 216 C158 190, 156 170, 158 152"
          stroke="#493023"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Organic scalloped foliage clusters */}
        {[
          "M68 232 C56 216, 72 192, 94 196 C104 176, 134 178, 140 198 C156 204, 154 232, 134 238 C118 248, 80 246, 68 232 Z",
          "M108 182 C96 162, 118 136, 144 144 C156 122, 192 124, 202 146 C224 152, 222 184, 198 192 C176 202, 124 200, 108 182 Z",
          "M188 186 C178 166, 202 146, 226 154 C242 140, 272 152, 270 176 C284 192, 266 218, 240 214 C218 220, 194 204, 188 186 Z",
          "M218 226 C210 208, 232 192, 254 200 C272 192, 294 208, 286 228 C294 244, 270 258, 246 250 C226 252, 214 238, 218 226 Z",
          "M126 224 C118 206, 140 188, 166 196 C182 186, 208 198, 204 220 C212 238, 188 250, 162 244 C140 246, 126 236, 126 224 Z",
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            fill="#493023"
            fillOpacity={i % 2 === 0 ? "0.92" : "0.84"}
            stroke="#F9F5ED"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
        ))}
      </g>

      {/* Right Background Botanical Trees */}
      <g>
        <path
          d="M976 394 L976 280 M976 318 L952 292 M976 306 L1000 286"
          stroke="#493023"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M936 286 C926 270, 944 248, 964 252 C974 232, 1004 236, 1008 258 C1024 266, 1018 292, 996 294 C974 300, 946 296, 936 286 Z"
          fill="#493023"
          fillOpacity="0.88"
        />

        <path
          d="M1076 394 L1076 310 M1076 336 L1056 316 M1076 326 L1096 310"
          stroke="#493023"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M1042 314 C1034 300, 1050 282, 1068 286 C1078 270, 1104 274, 1108 292 C1120 300, 1114 322, 1094 324 C1074 328, 1050 324, 1042 314 Z"
          fill="#493023"
          fillOpacity="0.82"
        />
      </g>

      {/* ============================================================
          CENTRAL STEPPED INDIAN HERITAGE STUPA / MONUMENT
          ============================================================ */}
      <g>
        {/* Crowning Finial / Umbrella Spire */}
        <line x1="700" y1="68" x2="700" y2="86" stroke="#493023" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="700" cy="76" rx="14" ry="3.5" fill="#493023" />
        <path
          d="M674 114 C674 88, 726 88, 726 114 Z"
          fill="#EFE7D8"
          stroke="#493023"
          strokeWidth="2.2"
        />
        {/* Harmika (Square railing pedestal) */}
        <rect x="658" y="114" width="84" height="14" fill="#F9F5ED" stroke="#493023" strokeWidth="2.2" />
        {[670, 682, 694, 706, 718, 730].map((x) => (
          <line key={x} x1={x} y1="114" x2={x} y2="128" stroke="#493023" strokeWidth="1.2" />
        ))}

        {/* Main Hemispherical Stupa Dome */}
        <path
          d="M570 212 C570 124, 830 124, 830 212 Z"
          fill="#F9F5ED"
          stroke="#493023"
          strokeWidth="2.6"
        />
        {/* Dome masonry courses */}
        <path d="M578 194 Q700 180 822 194" stroke="#493023" strokeWidth="1.1" strokeOpacity="0.6" />
        <path d="M594 174 Q700 160 806 174" stroke="#493023" strokeWidth="1.1" strokeOpacity="0.6" />
        <path d="M620 154 Q700 142 780 154" stroke="#493023" strokeWidth="1.1" strokeOpacity="0.6" />
        <path d="M652 138 Q700 130 748 138" stroke="#493023" strokeWidth="1" strokeOpacity="0.5" />

        {/* Ornate Circular Stone Medallions / Niches on Dome */}
        {[
          { cx: 612, cy: 192, r: 9 },
          { cx: 656, cy: 186, r: 10 },
          { cx: 700, cy: 182, r: 12 },
          { cx: 744, cy: 186, r: 10 },
          { cx: 788, cy: 192, r: 9 },
        ].map((med, i) => (
          <g key={i}>
            <circle cx={med.cx} cy={med.cy} r={med.r} fill="#493023" />
            <circle cx={med.cx} cy={med.cy} r={med.r * 0.56} fill="#F9F5ED" />
            <circle cx={med.cx} cy={med.cy} r={med.r * 0.22} fill="#493023" />
          </g>
        ))}

        {/* Upper Drum / Cornice */}
        <rect x="536" y="212" width="328" height="16" fill="#EFE7D8" stroke="#493023" strokeWidth="2.4" />
        {/* Cornice dentils */}
        {Array.from({ length: 18 }).map((_, i) => (
          <line
            key={i}
            x1={546 + i * 18}
            y1="212"
            x2={546 + i * 18}
            y2="228"
            stroke="#493023"
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />
        ))}

        {/* Tier 1 (Upper Terrace) */}
        <rect x="444" y="228" width="512" height="36" fill="#F9F5ED" stroke="#493023" strokeWidth="2.5" />
        <line x1="444" y1="240" x2="956" y2="240" stroke="#493023" strokeWidth="1.1" strokeOpacity="0.55" />
        <line x1="444" y1="252" x2="956" y2="252" stroke="#493023" strokeWidth="1.1" strokeOpacity="0.55" />

        {/* Tier 2 (Middle Terrace) */}
        <rect x="348" y="264" width="704" height="48" fill="#EFE7D8" stroke="#493023" strokeWidth="2.5" />
        <line x1="348" y1="280" x2="1052" y2="280" stroke="#493023" strokeWidth="1.1" strokeOpacity="0.55" />
        <line x1="348" y1="296" x2="1052" y2="296" stroke="#493023" strokeWidth="1.1" strokeOpacity="0.55" />

        {/* Tier 3 (Grand Base Platform) */}
        <rect x="248" y="312" width="904" height="82" fill="#F9F5ED" stroke="#493023" strokeWidth="2.6" />
        {[326, 340, 354, 368, 382].map((y) => (
          <line
            key={y}
            x1="248"
            y1={y}
            x2="1152"
            y2={y}
            stroke="#493023"
            strokeWidth="1.1"
            strokeOpacity="0.5"
          />
        ))}

        {/* Alternating Vertical Stone Masonry Joints */}
        {Array.from({ length: 22 }).map((_, i) => {
          const x = 276 + i * 40;
          return (
            <g key={x} stroke="#493023" strokeWidth="1" strokeOpacity="0.38">
              <line x1={x} y1="312" x2={x} y2="340" />
              <line x1={x + 20} y1="340" x2={x + 20} y2="368" />
              <line x1={x} y1="368" x2={x} y2="394" />
            </g>
          );
        })}

        {/* Left Monumental Stepped Staircase (with dark shadowed risers) */}
        <g>
          <polygon
            points="318,394 444,228 528,228 456,394"
            fill="#EFE7D8"
            stroke="#493023"
            strokeWidth="2.4"
          />
          {Array.from({ length: 11 }).map((_, step) => {
            const y = 242 + step * 14;
            const xLeft = 434 - step * 10.6;
            const xRight = 522 - step * 6;
            return (
              <g key={step}>
                <rect
                  x={xLeft}
                  y={y - 5}
                  width={xRight - xLeft}
                  height="5"
                  fill="#493023"
                  fillOpacity="0.82"
                />
                <line x1={xLeft} y1={y} x2={xRight} y2={y} stroke="#493023" strokeWidth="1.6" />
              </g>
            );
          })}
        </g>

        {/* Central / Right Monumental Stepped Staircase */}
        <g>
          <polygon
            points="612,394 676,264 764,264 726,394"
            fill="#EFE7D8"
            stroke="#493023"
            strokeWidth="2.4"
          />
          {Array.from({ length: 9 }).map((_, step) => {
            const y = 278 + step * 13;
            const xLeft = 669 - step * 6.4;
            const xRight = 760 - step * 3.8;
            return (
              <g key={step}>
                <rect
                  x={xLeft}
                  y={y - 4.5}
                  width={xRight - xLeft}
                  height="4.5"
                  fill="#493023"
                  fillOpacity="0.82"
                />
                <line x1={xLeft} y1={y} x2={xRight} y2={y} stroke="#493023" strokeWidth="1.6" />
              </g>
            );
          })}
        </g>

        {/* Recessed Archway Portals & Shrine Niches */}
        <path d="M902 394 V348 C902 332, 936 332, 936 348 V394 Z" fill="#493023" />
        <path d="M908 394 V352 C908 340, 930 340, 930 352 V394 Z" fill="#6C5040" fillOpacity="0.45" />
        <path d="M1012 394 V356 C1012 344, 1038 344, 1038 356 V394 Z" fill="#493023" />

        {/* Subtle Stone Plinth Ground Line */}
        <line x1="36" y1="394" x2="1164" y2="394" stroke="#493023" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}
