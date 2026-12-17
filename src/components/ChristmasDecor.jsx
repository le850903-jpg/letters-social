const SNOWFLAKES = [
  { id: 1, left: "4%", size: 14, duration: "11s", delay: "0s", char: "❄" },
  { id: 2, left: "11%", size: 18, duration: "14s", delay: "-4s", char: "❅" },
  { id: 3, left: "19%", size: 12, duration: "10s", delay: "-2s", char: "❆" },
  { id: 4, left: "27%", size: 16, duration: "13s", delay: "-7s", char: "❄" },
  { id: 5, left: "35%", size: 20, duration: "15s", delay: "-1s", char: "❅" },
  { id: 6, left: "44%", size: 13, duration: "12s", delay: "-5s", char: "❄" },
  { id: 7, left: "53%", size: 17, duration: "14s", delay: "-9s", char: "❆" },
  { id: 8, left: "62%", size: 14, duration: "11s", delay: "-3s", char: "❄" },
  { id: 9, left: "71%", size: 19, duration: "16s", delay: "-6s", char: "❅" },
  { id: 10, left: "79%", size: 12, duration: "10.5s", delay: "-8s", char: "❄" },
  { id: 11, left: "87%", size: 16, duration: "13.5s", delay: "-2.5s", char: "❆" },
  { id: 12, left: "94%", size: 15, duration: "12.5s", delay: "-10s", char: "❄" },
];

const LIGHT_COLORS = ["red", "gold", "green", "cyan"];

function ChristmasDecor() {
  return (
    <div className="noel-layer" aria-hidden="true">
      {/* Festive Winter Background */}
      <div className="noel-backdrop" />

      {/* Top Twinkling Fairy Lights */}
      <div className="noel-lights">
        {Array.from({ length: 18 }).map((_, idx) => (
          <span
            key={idx}
            className={`noel-bulb bulb-${LIGHT_COLORS[idx % LIGHT_COLORS.length]}`}
            style={{ animationDelay: `${(idx % 4) * 0.35}s` }}
          />
        ))}
      </div>

      {/* Falling Snowflakes */}
      <div className="noel-snow">
        {SNOWFLAKES.map((flake) => (
          <span
            key={flake.id}
            className="noel-flake"
            style={{
              left: flake.left,
              fontSize: `${flake.size}px`,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
            }}
          >
            {flake.char}
          </span>
        ))}
      </div>

      {/* Corner Christmas Trees */}
      <div className="noel-corner noel-corner-left">🎄🎁</div>
      <div className="noel-corner noel-corner-right">⛄🎄</div>

      {/* Perimeter Rope Track */}
      <div className="noel-rope-track" />

      {/* Santa Claus Climbing the Rope Around the Screen */}
      <div className="santa-climber">
        <div className="santa-body-bob">
          <svg viewBox="0 0 80 96" className="santa-svg">
            {/* Gift sack on back */}
            <ellipse cx="22" cy="54" rx="14" ry="18" fill="#8b5a2b" stroke="#5c3a1b" strokeWidth="2" />
            <path d="M16 40 Q22 34 28 40" fill="none" stroke="#facc15" strokeWidth="2.5" />

            {/* Legs climbing */}
            <g className="santa-leg-left">
              <rect x="30" y="64" width="9" height="18" rx="4" fill="#d92128" />
              <rect x="28" y="78" width="13" height="8" rx="3" fill="#1f2937" />
            </g>
            <g className="santa-leg-right">
              <rect x="43" y="62" width="9" height="18" rx="4" fill="#b91c1c" />
              <rect x="42" y="76" width="13" height="8" rx="3" fill="#1f2937" />
            </g>

            {/* Torso */}
            <rect x="26" y="38" width="28" height="30" rx="12" fill="#e11d48" />
            {/* White trim */}
            <rect x="25" y="61" width="30" height="6" rx="3" fill="#ffffff" />
            {/* Black belt & gold buckle */}
            <rect x="26" y="51" width="28" height="5" fill="#111827" />
            <rect x="36" y="50" width="8" height="7" rx="1.5" fill="none" stroke="#facc15" strokeWidth="2" />

            {/* Left & right arms reaching up to hold rope */}
            <g className="santa-arm-left">
              <path d="M29 44 Q22 28 36 14" fill="none" stroke="#e11d48" strokeWidth="8" strokeLinecap="round" />
              <circle cx="37" cy="13" r="5" fill="#ffffff" />
            </g>
            <g className="santa-arm-right">
              <path d="M51 44 Q58 28 44 16" fill="none" stroke="#be123c" strokeWidth="8" strokeLinecap="round" />
              <circle cx="43" cy="15" r="5" fill="#ffffff" />
            </g>

            {/* Head */}
            <circle cx="40" cy="27" r="11" fill="#fde6d0" />
            {/* Rosy cheeks & eyes */}
            <circle cx="36" cy="26" r="1.5" fill="#1f2937" />
            <circle cx="44" cy="26" r="1.5" fill="#1f2937" />
            <circle cx="40" cy="29" r="2.2" fill="#f87171" />
            {/* Fluffy white beard */}
            <path d="M29 28 Q40 46 51 28 Q46 38 40 38 Q34 38 29 28 Z" fill="#ffffff" />

            {/* Santa Hat */}
            <path d="M28 22 Q40 5 55 18 L51 24 L29 24 Z" fill="#e11d48" />
            <rect x="27" y="20" width="26" height="5" rx="2.5" fill="#ffffff" />
            <circle cx="56" cy="18" r="4" fill="#ffffff" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default ChristmasDecor;
