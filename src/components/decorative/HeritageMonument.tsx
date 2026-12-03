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
      viewBox="0 0 1200 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none w-full h-auto ${className}`}
      preserveAspectRatio="xMidYMax meet"
    >
      {/* Traditional Burnt-Orange Surya (Sun) with Subtle Woodcut Texture */}
      {showSun && (
        <g>
          <circle cx="855" cy="148" r="78" fill="#C64B2E" />
          <circle
            cx="855"
            cy="148"
            r="86"
            stroke="#D6A75C"
            strokeWidth="1"
            strokeOpacity="0.45"
            strokeDasharray="4 6"
          />
          <path
            d="M784 118 H926 M778 138 H932 M780 158 H930 M790 178 H920"
            stroke="#F9F5ED"
            strokeOpacity="0.16"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Distant Birds */}
      <path
        d="M465 132 C474 123, 483 126, 488 133 C494 125, 504 122, 513 129 C503 129, 494 134, 488 140 C482 134, 473 130, 465 132 Z"
        fill="#493023"
      />
      <path
        d="M420 154 C426 148, 432 150, 436 155 C440 149, 447 147, 453 152 C446 152, 440 155, 436 160 C432 155, 426 153, 420 154 Z"
        fill="#493023"
        fillOpacity="0.75"
      />

      {/* Left Sacred Banyan / Peepal Tree */}
      <g>
        <path
          d="M158 412 C164 360, 165 310, 156 250 C150 220, 142 196, 130 174"
          stroke="#493023"
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        {/* Aerial prop roots */}
        <path
          d="M124 236 C122 290, 120 350, 118 412 M198 242 C200 296, 202 354, 204 412"
          stroke="#493023"
          strokeWidth="2.4"
          strokeOpacity="0.75"
          strokeLinecap="round"
        />
        <path
          d="M158 290 C130 264, 102 246, 72 234 M160 278 C192 252, 220 236, 250 226 M154 242 C128 214, 108 194, 96 172 M158 238 C184 212, 204 194, 220 172"
          stroke="#493023"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        {[
          "M48 228 C36 210, 54 184, 78 190 C90 168, 122 170, 128 192 C146 200, 144 228, 122 236 C104 246, 62 244, 48 228 Z",
          "M92 174 C80 152, 104 126, 132 134 C146 112, 184 114, 194 138 C218 146, 214 178, 188 186 C166 198, 110 194, 92 174 Z",
          "M178 180 C168 158, 194 138, 220 146 C236 132, 268 144, 266 170 C282 186, 262 214, 234 210 C210 216, 184 198, 178 180 Z",
          "M112 220 C104 202, 128 184, 156 192 C174 182, 202 194, 198 216 C206 234, 180 248, 152 240 C128 242, 112 232, 112 220 Z",
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            fill="#493023"
            fillOpacity={i % 2 === 0 ? "0.92" : "0.84"}
            stroke="#F9F5ED"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
        ))}
      </g>

      {/* Right Kerala Coconut Palms */}
      <g>
        <path
          d="M1010 412 Q1024 315 1046 218"
          stroke="#493023"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        {[
          "M1046 218 Q1004 198 972 218",
          "M1046 218 Q1010 176 984 182",
          "M1046 218 Q1042 168 1034 156",
          "M1046 218 Q1084 182 1110 196",
          "M1046 218 Q1090 210 1114 232",
          "M1046 218 Q1068 232 1082 256",
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            stroke="#493023"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        ))}

        <path
          d="M1108 412 Q1098 338 1116 268"
          stroke="#493023"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {[
          "M1116 268 Q1084 252 1062 268",
          "M1116 268 Q1094 234 1076 238",
          "M1116 268 Q1124 226 1122 216",
          "M1116 268 Q1148 242 1166 254",
          "M1116 268 Q1148 266 1166 284",
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            stroke="#493023"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* =====================================================================
          INDIAN HERITAGE TEMPLE GOPURAM, MANDAPA & STEPPED GHAT
          ===================================================================== */}
      <g>
        {/* Sacred Kalasha (Spire Finials) on Central Shikhara */}
        {[610, 640, 670].map((kx) => (
          <g key={kx}>
            <line x1={kx} y1="54" x2={kx} y2="70" stroke="#493023" strokeWidth="1.8" />
            <circle cx={kx} cy="62" r="3.5" fill="#D6A75C" stroke="#493023" strokeWidth="1.4" />
            <path d={`M${kx - 5} 74 Q${kx} 66 ${kx + 5} 74 Z`} fill="#493023" />
          </g>
        ))}

        {/* Barrel-Vaulted Shala Roof (Gopuram Crown) */}
        <path
          d="M578 98 C578 70, 702 70, 702 98 Z"
          fill="#EFE7D8"
          stroke="#493023"
          strokeWidth="2.4"
        />
        <path
          d="M570 98 L578 86 H702 L710 98 Z"
          fill="#493023"
        />

        {/* Gopuram Tier 1 (Carved Kudu Niches) */}
        <rect x="556" y="98" width="168" height="34" fill="#F9F5ED" stroke="#493023" strokeWidth="2.2" />
        {[578, 614, 640, 666, 702].map((nx, i) => (
          <g key={nx}>
            <path
              d={`M${nx - 10} 132 V114 C${nx - 10} 104, ${nx + 10} 104, ${nx + 10} 114 V132 Z`}
              fill={i === 2 ? "#762333" : "#493023"}
            />
            <path
              d={`M${nx - 5} 132 V117 C${nx - 5} 111, ${nx + 5} 111, ${nx + 5} 117 V132 Z`}
              fill="#F9F5ED"
            />
          </g>
        ))}

        {/* Gopuram Tier 2 */}
        <rect x="526" y="132" width="228" height="38" fill="#EFE7D8" stroke="#493023" strokeWidth="2.3" />
        {[550, 588, 640, 692, 730].map((nx, i) => (
          <g key={nx}>
            <path
              d={`M${nx - 12} 170 V148 C${nx - 12} 138, ${nx + 12} 138, ${nx + 12} 148 V170 Z`}
              fill={i === 2 ? "#762333" : "#493023"}
            />
            <path
              d={`M${nx - 6} 170 V151 C${nx - 6} 145, ${nx + 6} 145, ${nx + 6} 151 V170 Z`}
              fill="#EFE7D8"
            />
          </g>
        ))}

        {/* Gopuram Tier 3 */}
        <rect x="494" y="170" width="292" height="44" fill="#F9F5ED" stroke="#493023" strokeWidth="2.4" />
        {[520, 566, 612, 668, 714, 760].map((nx) => (
          <g key={nx}>
            <rect x={nx - 10} y="182" width="20" height="32" fill="#493023" fillOpacity="0.88" />
            <rect x={nx - 5} y="187" width="10" height="27" fill="#F9F5ED" />
          </g>
        ))}

        {/* Flanking Traditional Kerala / Dravidian Mandapa Pavilions */}
        {/* Left Pavilion */}
        <polygon points="334,256 414,206 494,256" fill="#762333" fillOpacity="0.92" stroke="#493023" strokeWidth="2.2" />
        <line x1="414" y1="194" x2="414" y2="206" stroke="#493023" strokeWidth="2" />
        <circle cx="414" cy="194" r="3" fill="#D6A75C" stroke="#493023" strokeWidth="1.2" />
        <rect x="348" y="256" width="132" height="58" fill="#EFE7D8" stroke="#493023" strokeWidth="2.2" />
        {[368, 398, 430, 460].map((px) => (
          <rect key={px} x={px - 4} y="256" width="8" height="58" fill="#493023" />
        ))}

        {/* Right Pavilion */}
        <polygon points="786,256 866,206 946,256" fill="#762333" fillOpacity="0.92" stroke="#493023" strokeWidth="2.2" />
        <line x1="866" y1="194" x2="866" y2="206" stroke="#493023" strokeWidth="2" />
        <circle cx="866" cy="194" r="3" fill="#D6A75C" stroke="#493023" strokeWidth="1.2" />
        <rect x="800" y="256" width="132" height="58" fill="#EFE7D8" stroke="#493023" strokeWidth="2.2" />
        {[820, 850, 882, 912].map((px) => (
          <rect key={px} x={px - 4} y="256" width="8" height="58" fill="#493023" />
        ))}

        {/* Central Pillared Mandapa Hall & Torana Gateway */}
        <rect x="480" y="214" width="320" height="100" fill="#F9F5ED" stroke="#493023" strokeWidth="2.5" />
        {/* Carved stone cornice */}
        <rect x="472" y="214" width="336" height="12" fill="#493023" />
        {/* Ornamental Torana Arch Entrance */}
        <path
          d="M592 314 V266 C592 234, 688 234, 688 266 V314 Z"
          fill="#493023"
        />
        <path
          d="M604 314 V270 C604 246, 676 246, 676 270 V314 Z"
          fill="#762333"
        />
        {/* Inner sanctuary lamp glow */}
        <path
          d="M624 314 V282 C624 268, 656 268, 656 282 V314 Z"
          fill="#F9F5ED"
          fillOpacity="0.18"
        />
        {/* Carved pillars flanking the central gateway */}
        {[504, 536, 568, 712, 744, 776].map((px) => (
          <g key={px}>
            <rect x={px - 5} y="226" width="10" height="88" fill="#EFE7D8" stroke="#493023" strokeWidth="1.8" />
            <rect x={px - 8} y="226" width="16" height="7" fill="#493023" />
            <rect x={px - 8} y="307" width="16" height="7" fill="#493023" />
          </g>
        ))}

        {/* Grand Stepped Adhisthana (Stone Plinth & Ghat Terraces) */}
        <rect x="260" y="314" width="760" height="24" fill="#EFE7D8" stroke="#493023" strokeWidth="2.4" />
        <rect x="210" y="338" width="860" height="32" fill="#F9F5ED" stroke="#493023" strokeWidth="2.4" />
        <rect x="160" y="370" width="960" height="42" fill="#EFE7D8" stroke="#493023" strokeWidth="2.5" />

        {/* Stone masonry courses across plinth */}
        {[326, 354, 384, 398].map((y) => (
          <line key={y} x1="170" y1={y} x2="1110" y2={y} stroke="#493023" strokeWidth="1" strokeOpacity="0.45" />
        ))}

        {/* Central Monumental Temple Steps */}
        <g>
          <polygon
            points="546,412 586,314 694,314 734,412"
            fill="#F9F5ED"
            stroke="#493023"
            strokeWidth="2.4"
          />
          {Array.from({ length: 7 }).map((_, i) => {
            const y = 326 + i * 12.5;
            const x1 = 582 - i * 5.2;
            const x2 = 698 + i * 5.2;
            return (
              <g key={i}>
                <rect x={x1} y={y - 4} width={x2 - x1} height="4" fill="#493023" fillOpacity="0.82" />
                <line x1={x1} y1={y} x2={x2} y2={y} stroke="#493023" strokeWidth="1.4" />
              </g>
            );
          })}
        </g>

        {/* Ground Plinth Line */}
        <line x1="28" y1="412" x2="1172" y2="412" stroke="#493023" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}
