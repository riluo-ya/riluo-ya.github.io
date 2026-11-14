import type { ReactNode } from "react";

/* ---------- Clouds (chunky cartoon outline) ---------- */

export function Cloud({
  className,
  fill = "#fff",
  stroke = "#1a1a2e",
}: {
  className?: string;
  fill?: string;
  stroke?: string;
}) {
  return (
    <svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <path
        d="M30 80 C 10 80 10 55 30 55 C 30 30 70 30 78 50 C 90 30 130 35 132 55 C 160 50 180 70 170 85 C 178 95 158 100 145 95 L 40 95 C 22 100 10 92 30 80 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------- Daisy character with simple smile ---------- */

export function Daisy({
  className,
  petal = "#fff",
  center = "#ffd24c",
  body = "#7fd3f7",
}: {
  className?: string;
  petal?: string;
  center?: string;
  body?: string;
}) {
  return (
    <svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      {/* stand disc */}
      <ellipse cx="100" cy="268" rx="60" ry="10" fill="#1a1a2e" opacity="0.2" />
      <ellipse cx="100" cy="260" rx="58" ry="14" fill={center} stroke="#1a1a2e" strokeWidth="4" />
      <ellipse cx="100" cy="256" rx="58" ry="6" fill="#fff" opacity="0.4" />

      {/* legs */}
      <rect x="80" y="200" width="10" height="50" rx="5" fill={body} stroke="#1a1a2e" strokeWidth="3" />
      <rect x="110" y="200" width="10" height="50" rx="5" fill={body} stroke="#1a1a2e" strokeWidth="3" />

      {/* stem leaf */}
      <ellipse cx="60" cy="170" rx="20" ry="10" fill="#7ec96a" stroke="#1a1a2e" strokeWidth="3" transform="rotate(-30 60 170)" />

      {/* petals */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((rot) => (
        <ellipse
          key={rot}
          cx="100"
          cy="60"
          rx="22"
          ry="30"
          fill={petal}
          stroke="#1a1a2e"
          strokeWidth="4"
          transform={`rotate(${rot} 100 100)`}
        />
      ))}

      {/* face center */}
      <circle cx="100" cy="100" r="36" fill={center} stroke="#1a1a2e" strokeWidth="4" />
      <ellipse cx="88" cy="98" rx="4" ry="6" fill="#1a1a2e" />
      <ellipse cx="112" cy="98" rx="4" ry="6" fill="#1a1a2e" />
      <path d="M88 112 Q100 122 112 112" fill="none" stroke="#1a1a2e" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="84" cy="108" rx="5" ry="3" fill="#ff8fbf" opacity="0.7" />
      <ellipse cx="116" cy="108" rx="5" ry="3" fill="#ff8fbf" opacity="0.7" />
    </svg>
  );
}

/* ---------- Cartoon hand (generic mascot glove) ---------- */

export function HandSticker({
  className,
  fill = "#fff",
  stroke = "#1a1a2e",
  pointing = false,
}: {
  className?: string;
  fill?: string;
  stroke?: string;
  pointing?: boolean;
}) {
  if (pointing) {
    return (
      <svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
        {/* wrist cuff */}
        <rect x="60" y="170" width="80" height="40" rx="10" fill="#7fd3f7" stroke={stroke} strokeWidth="4" />
        <line x1="60" y1="180" x2="140" y2="180" stroke={stroke} strokeWidth="3" />
        {/* palm */}
        <path
          d="M55 100 C 55 80 80 70 100 78 L 100 50 C 100 35 120 35 120 50 L 120 90 C 130 90 140 100 140 115 L 140 165 C 140 180 60 180 60 165 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* thumb */}
        <path d="M55 130 C 40 125 35 145 50 150 L 60 145 Z" fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
      </svg>
    );
  }
  // open four-finger glove waving
  return (
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <rect x="70" y="170" width="80" height="40" rx="10" fill="#7fd3f7" stroke={stroke} strokeWidth="4" />
      <line x1="70" y1="180" x2="150" y2="180" stroke={stroke} strokeWidth="3" />
      {/* palm */}
      <path
        d="M55 130 C 55 100 75 90 110 90 C 145 90 165 100 165 130 L 165 165 C 165 180 55 180 55 165 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* fingers */}
      {[
        { x: 65, h: 70 },
        { x: 90, h: 90 },
        { x: 115, h: 95 },
        { x: 140, h: 80 },
      ].map((f, i) => (
        <rect
          key={i}
          x={f.x}
          y={130 - f.h}
          width="20"
          height={f.h + 10}
          rx="10"
          fill={fill}
          stroke={stroke}
          strokeWidth="4"
        />
      ))}
      {/* thumb */}
      <ellipse cx="40" cy="135" rx="16" ry="22" fill={fill} stroke={stroke} strokeWidth="4" transform="rotate(-20 40 135)" />
    </svg>
  );
}

/* ---------- Speech bubble ---------- */

export function SpeechBubble({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative inline-block ${className ?? ""}`}>
      <div className="relative font-display text-base bg-cream text-ink border-[3px] border-ink rounded-[24px] px-4 py-2 sticker">
        {children}
      </div>
      <svg
        viewBox="0 0 40 30"
        className="absolute -bottom-4 left-6 w-8 h-7"
        aria-hidden
      >
        <path
          d="M2 2 L36 2 L20 28 Z"
          fill="#fff6e3"
          stroke="#1a1a2e"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/* ---------- Corner code badge ---------- */

export function BadgeCorner({
  children,
  className,
  tone = "cream",
}: {
  children: ReactNode;
  className?: string;
  tone?: "cream" | "ink" | "yellow" | "pink";
}) {
  const map = {
    cream: "bg-cream text-ink",
    ink: "bg-ink text-cream",
    yellow: "bg-yellow-sun text-ink",
    pink: "bg-pink-hero text-cream",
  } as const;
  return (
    <div
      className={`font-display text-xs tracking-widest px-3 py-1.5 rounded-full border-[3px] border-ink sticker ${map[tone]} ${className ?? ""}`}
    >
      {children}
    </div>
  );
}

/* ---------- Browser window chrome wrapper ---------- */

export function BrowserWindow({
  children,
  title,
  className,
  tint = "bg-cream",
}: {
  children: ReactNode;
  title?: string;
  className?: string;
  tint?: string;
}) {
  return (
    <div
      className={`rounded-[20px] border-[4px] border-ink overflow-hidden sticker ${tint} ${className ?? ""}`}
    >
      <div className="flex items-center gap-2 px-3 py-2 bg-cream border-b-[3px] border-ink">
        <span className="size-3 rounded-full bg-pink-hero border-2 border-ink" />
        <span className="size-3 rounded-full bg-yellow-sun border-2 border-ink" />
        <span className="size-3 rounded-full bg-blue-sky border-2 border-ink" />
        {title && (
          <span className="ml-2 font-display text-xs text-ink/70 truncate">{title}</span>
        )}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

/* ---------- Pink floor band with checker bottom ---------- */

export function FloorBand({ className }: { className?: string }) {
  return (
    <div className={`absolute inset-x-0 bottom-0 h-[28%] ${className ?? ""}`}>
      <div className="absolute inset-x-0 top-0 h-1/2 bg-pink-hero border-t-[4px] border-ink" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-checker text-pink-deep opacity-90 bg-cream border-t-[4px] border-ink" />
    </div>
  );
}

/* ---------- Earth/globe character with face ---------- */

export function GlobeBuddy({
  className,
  body = "#7fd3f7",
  land = "#7ec96a",
}: {
  className?: string;
  body?: string;
  land?: string;
}) {
  return (
    <svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <ellipse cx="100" cy="268" rx="55" ry="9" fill="#1a1a2e" opacity="0.2" />
      <ellipse cx="100" cy="260" rx="55" ry="12" fill="#ffd24c" stroke="#1a1a2e" strokeWidth="4" />
      {/* legs */}
      <rect x="80" y="200" width="14" height="50" rx="7" fill={body} stroke="#1a1a2e" strokeWidth="3" />
      <rect x="106" y="200" width="14" height="50" rx="7" fill={body} stroke="#1a1a2e" strokeWidth="3" />
      {/* body — globe */}
      <circle cx="100" cy="120" r="80" fill={body} stroke="#1a1a2e" strokeWidth="5" />
      {/* continents (random blobs) */}
      <path
        d="M50 100 Q60 80 80 90 Q100 75 95 110 Q70 130 50 115 Z"
        fill={land}
        stroke="#1a1a2e"
        strokeWidth="3"
      />
      <path
        d="M120 75 Q140 70 150 95 Q145 115 125 110 Z"
        fill={land}
        stroke="#1a1a2e"
        strokeWidth="3"
      />
      <path
        d="M110 140 Q140 145 150 165 Q120 170 105 155 Z"
        fill={land}
        stroke="#1a1a2e"
        strokeWidth="3"
      />
      {/* face */}
      <ellipse cx="78" cy="120" rx="6" ry="9" fill="#1a1a2e" />
      <ellipse cx="118" cy="118" rx="6" ry="9" fill="#1a1a2e" />
      <ellipse cx="80" cy="118" rx="2" ry="3" fill="#fff" />
      <ellipse cx="120" cy="116" rx="2" ry="3" fill="#fff" />
      <path d="M85 140 Q100 152 115 140" fill="none" stroke="#1a1a2e" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="68" cy="135" rx="6" ry="4" fill="#ff8fbf" opacity="0.7" />
      <ellipse cx="130" cy="133" rx="6" ry="4" fill="#ff8fbf" opacity="0.7" />
      {/* arm holding flag */}
      <path d="M180 130 L 200 50" stroke="#1a1a2e" strokeWidth="5" strokeLinecap="round" />
      <path d="M200 50 L 260 30 L 240 70 Z" fill="#ff6f9c" stroke="#1a1a2e" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}
