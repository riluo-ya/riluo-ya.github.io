type MascotProps = {
  body?: string;
  belly?: string;
  cheek?: string;
  className?: string;
  blink?: boolean;
};

export function Mascot({
  body = "#7fd3f7",
  belly = "#eaf6ff",
  cheek = "#ff8fbf",
  className,
}: MascotProps) {
  return (
    <svg
      viewBox="0 0 240 260"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      {/* shadow */}
      <ellipse cx="120" cy="248" rx="78" ry="8" fill="#1a1a2e" opacity="0.18" />

      {/* feet */}
      <ellipse cx="86" cy="232" rx="28" ry="14" fill={body} stroke="#1a1a2e" strokeWidth="4" />
      <ellipse cx="154" cy="232" rx="28" ry="14" fill={body} stroke="#1a1a2e" strokeWidth="4" />
      <ellipse cx="86" cy="232" rx="14" ry="6" fill={belly} />
      <ellipse cx="154" cy="232" rx="14" ry="6" fill={belly} />

      {/* body — round bean, not Stitch */}
      <path
        d="M40 130 C 40 60, 200 60, 200 130 C 200 210, 140 232, 120 232 C 100 232, 40 210, 40 130 Z"
        fill={body}
        stroke="#1a1a2e"
        strokeWidth="5"
        strokeLinejoin="round"
      />

      {/* belly */}
      <ellipse cx="120" cy="160" rx="58" ry="62" fill={belly} stroke="#1a1a2e" strokeWidth="4" />

      {/* arms */}
      <ellipse cx="40" cy="158" rx="18" ry="26" fill={body} stroke="#1a1a2e" strokeWidth="4" transform="rotate(-18 40 158)" />
      <ellipse cx="200" cy="158" rx="18" ry="26" fill={body} stroke="#1a1a2e" strokeWidth="4" transform="rotate(18 200 158)" />

      {/* cheeks */}
      <ellipse cx="68" cy="120" rx="14" ry="8" fill={cheek} opacity="0.85" />
      <ellipse cx="172" cy="120" rx="14" ry="8" fill={cheek} opacity="0.85" />

      {/* eyes (oval whites) */}
      <ellipse cx="92" cy="110" rx="18" ry="22" fill="#fff" stroke="#1a1a2e" strokeWidth="4" />
      <ellipse cx="148" cy="110" rx="18" ry="22" fill="#fff" stroke="#1a1a2e" strokeWidth="4" />
      {/* pupils */}
      <circle cx="95" cy="115" r="8" fill="#1a1a2e" />
      <circle cx="151" cy="115" r="8" fill="#1a1a2e" />
      {/* eye highlights */}
      <circle cx="98" cy="111" r="3" fill="#fff" />
      <circle cx="154" cy="111" r="3" fill="#fff" />

      {/* simple smile */}
      <path
        d="M105 140 Q120 152 135 140"
        fill="none"
        stroke="#1a1a2e"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* tiny tuft */}
      <path
        d="M118 64 Q120 50 124 64"
        fill={body}
        stroke="#1a1a2e"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Star({
  fill = "#fff",
  stroke = "#1a1a2e",
  className,
}: {
  fill?: string;
  stroke?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <path
        d="M32 4 L40 24 L62 26 L46 40 L51 62 L32 50 L13 62 L18 40 L2 26 L24 24 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <path
        d="M20 2 L23 17 L38 20 L23 23 L20 38 L17 23 L2 20 L17 17 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Flower({ className, petal = "#ffd24c", center = "#ff6f9c" }: { className?: string; petal?: string; center?: string }) {
  return (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      {[0, 72, 144, 216, 288].map((rot) => (
        <ellipse
          key={rot}
          cx="32"
          cy="14"
          rx="9"
          ry="12"
          fill={petal}
          stroke="#1a1a2e"
          strokeWidth="3"
          transform={`rotate(${rot} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="8" fill={center} stroke="#1a1a2e" strokeWidth="3" />
    </svg>
  );
}
