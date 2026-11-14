type MarqueeProps = {
  items: string[];
  className?: string;
  bg?: string;
  fg?: string;
};

export function Marquee({
  items,
  className = "",
  bg = "bg-ink",
  fg = "text-yellow-sun",
}: MarqueeProps) {
  const loop = [...items, ...items];
  return (
    <div className={`${bg} ${fg} py-2 overflow-hidden border-y-4 border-ink ${className}`}>
      <div className="flex w-max animate-marquee">
        {loop.map((t, i) => (
          <span key={i} className="font-display text-2xl px-6 whitespace-nowrap flex items-center gap-6">
            {t}
            <span className="inline-block size-3 rounded-full bg-current" />
          </span>
        ))}
      </div>
    </div>
  );
}
