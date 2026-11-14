"use client";

import { Mascot, Star, Sparkle } from "../Mascot";
import { Cloud, Daisy, GlobeBuddy, BadgeCorner, BrowserWindow } from "../Stickers";
import { Reveal } from "../Reveal";
import { Parallax } from "../Parallax";
import { Marquee } from "../Marquee";
import { config, toneClasses } from "@config";

const { stack, stats, marquees, copy, branding } = config;

const CHIP_TONES = ["bg-cream", "bg-yellow-sun", "bg-pink-hero text-cream", "bg-blue-sky", "bg-lavender"];

const SPECIMEN_ROWS = [
  { label: copy.stack.specimenIntro, weight: stack.specimenWeights[0] },
  ...stack.languages.map((lang, i) => ({
    label: lang,
    weight: stack.specimenWeights[(i + 1) % stack.specimenWeights.length],
  })),
];

export function Stack() {
  return (
    <section className="snap-section bg-blue-sky text-ink overflow-hidden">
      <div className="absolute inset-0 bg-checker text-white opacity-40" />

      <Parallax speed={-25} className="absolute top-4 left-[6%] w-16 sm:w-24 md:w-28 z-[2]">
        <Cloud className="w-full" />
      </Parallax>
      <Parallax speed={20} className="absolute top-2 right-[8%] w-20 sm:w-28 md:w-36 z-[2]">
        <Cloud className="w-full" />
      </Parallax>
      <Parallax speed={-15} className="absolute top-[36%] right-[4%] w-16 md:w-24 z-[2] hidden md:block">
        <Cloud className="w-full" />
      </Parallax>

      <div className="absolute top-3 left-3 md:top-5 md:left-5 z-30 flex gap-1.5 sm:gap-2">
        <BadgeCorner tone="cream">
          <span className="hidden sm:inline">{branding.seriesCode} — </span>第 002 页
        </BadgeCorner>
        <div className="hidden sm:block">
          <BadgeCorner tone="ink">第二章 · 我常用的</BadgeCorner>
        </div>
      </div>
      <div className="absolute top-3 right-3 md:top-5 md:right-5 z-30">
        <BadgeCorner tone="yellow">{stack.languages.length} 个常用</BadgeCorner>
      </div>

      <Parallax speed={-50} className="absolute top-[18%] left-[44%] z-[3] hidden md:block">
        <Star fill="#ffd24c" className="w-12 h-12 sticker animate-wobble" />
      </Parallax>
      <Parallax speed={40} className="absolute top-[24%] right-[20%] z-[3] hidden sm:block">
        <Sparkle className="w-8 h-8 text-yellow-sun" />
      </Parallax>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-6 lg:gap-8 max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-[28%] sm:pb-[24%] lg:pb-[20%]">
        <div className="flex flex-col order-1 lg:order-2">
          <Reveal y={20}>
            <BadgeCorner tone="ink">{copy.stack.chapterBadge}</BadgeCorner>
          </Reveal>
          <Reveal delay={0.1}>
            <h2
              className="font-display text-cream text-stripe-sm leading-[0.9] mt-3 sm:mt-4 pb-6 sm:pb-10"
              style={{ fontSize: "clamp(3.5rem, 14vw, 10rem)" }}
            >
              {copy.stack.titleLine1}
              <br />
              <span className="text-pink-hero">{copy.stack.titleLine2}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.25} className="mt-2 sm:mt-4">
            <p className="max-w-md text-sm md:text-base text-ink/85">{copy.stack.intro}</p>
          </Reveal>

          <div className="mt-4 sm:mt-6 space-y-3">
            {Object.entries(stack.chips).map(([group, items], gi) => (
              <Reveal key={group} delay={0.3 + gi * 0.08} y={20}>
                <div className="flex flex-wrap items-baseline gap-1.5 sm:gap-2">
                  <span className="font-display text-[11px] sm:text-xs tracking-[0.15em] text-ink/60 w-full sm:w-20 sm:shrink-0">
                    {group}
                  </span>
                  <div className="flex flex-wrap gap-1 sm:gap-1.5">
                    {items.map((t, i) => (
                      <span
                        key={t}
                        className={`font-display text-[10px] sm:text-xs px-2 sm:px-2.5 py-1 rounded-full border-[2px] border-ink ${CHIP_TONES[(i + gi) % CHIP_TONES.length]}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:gap-6 order-2 lg:order-1">
          <Reveal y={20}>
            <BrowserWindow title={copy.stack.browserTitle} tint="bg-cream">
              <div className="p-3 sm:p-4 grid grid-cols-[1fr_auto] gap-x-3 sm:gap-x-4 gap-y-1 font-display">
                {SPECIMEN_ROWS.map((r, i) => (
                  <Reveal key={r.label} delay={0.05 + i * 0.04}>
                    <>
                      <div
                        className={`leading-none ${
                          i === 0 ? "text-ink/60 text-lg sm:text-2xl" : "text-ink text-xl sm:text-3xl md:text-4xl"
                        }`}
                        style={{
                          WebkitTextStroke: i > 0 ? "1px var(--ink)" : undefined,
                        }}
                      >
                        {r.label}
                      </div>
                      <div className="self-end text-[9px] sm:text-[10px] tracking-widest text-ink/60 pb-0.5 sm:pb-1">
                        {r.weight}
                      </div>
                    </>
                  </Reveal>
                ))}
                <div className="col-span-2 mt-2 text-[10px] sm:text-[11px] text-ink/70 leading-snug border-t-2 border-dashed border-ink/30 pt-2">
                  {copy.stack.specimenNote}
                </div>
              </div>
            </BrowserWindow>
          </Reveal>

          <div className="grid grid-cols-2 gap-3">
            {stats.map((s, i) => (
              <Reveal key={s.label} x={i === 0 ? -20 : 20} delay={0.2 + i * 0.1}>
                <div className={`rounded-2xl border-[3px] border-ink sticker p-3 ${toneClasses(s.tone)} ${i === 0 ? "rotate-[-2deg]" : "rotate-[2deg]"}`}>
                  <div className="font-display text-2xl sm:text-3xl leading-none">{s.value}</div>
                  <div className="text-[9px] sm:text-[10px] tracking-widest mt-1">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-[4] h-[18%] sm:h-[20%]">
        <div className="absolute inset-x-0 top-0 h-1/2 bg-pink-hero border-t-[4px] border-ink" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-cream border-t-[4px] border-ink">
          <div className="absolute inset-0 bg-checker text-pink-hero opacity-80" />
        </div>
      </div>

      <div className="absolute left-[4%] bottom-[1%] z-[6] w-20 sm:w-28 md:w-32 animate-bob">
        <Daisy petal="#fff" center="#ffd24c" body="#7fd3f7" className="w-full sticker" />
      </div>
      <div className="absolute right-[4%] bottom-[1%] z-[6] w-20 sm:w-28 md:w-36 animate-bob" style={{ animationDelay: "-1.6s" }}>
        <GlobeBuddy body="#7fd3f7" land="#7ec96a" className="w-full sticker" />
      </div>
      <div className="absolute left-[58%] bottom-[1%] z-[6] w-16 sm:w-24 md:w-28 animate-bob hidden md:block" style={{ animationDelay: "-2.4s" }}>
        <Mascot body="#5bb8eb" belly="#dff1ff" cheek="#ff8fbf" className="sticker" />
      </div>

      <div className="absolute bottom-[18%] sm:bottom-[20%] left-0 right-0 z-[5]">
        <Marquee items={marquees.stack} bg="bg-ink" fg="text-yellow-sun" />
      </div>
    </section>
  );
}
