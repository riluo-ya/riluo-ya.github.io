"use client";

import { Mascot, Sparkle, Flower, Star } from "../Mascot";
import {
  Cloud,
  Daisy,
  HandSticker,
  BadgeCorner,
  SpeechBubble,
} from "../Stickers";
import { Reveal } from "../Reveal";
import { Parallax } from "../Parallax";
import { config, toneClasses, toneSubColor } from "@config";

const { identity, recent, copy, branding } = config;

const ROT = ["rotate-[-3deg]", "rotate-[4deg]", "rotate-[-2deg]", "rotate-[3deg]"];

export function Principles() {
  return (
    <section className="snap-section bg-lavender text-ink overflow-hidden">
      <div className="absolute inset-0 bg-checker text-white opacity-35" />

      <Parallax speed={-25} className="absolute top-4 left-[6%] w-16 sm:w-24 md:w-28 z-[2]">
        <Cloud className="w-full" />
      </Parallax>
      <Parallax speed={20} className="absolute top-8 right-[6%] w-20 sm:w-28 md:w-32 z-[2]">
        <Cloud className="w-full" />
      </Parallax>
      <Parallax speed={-15} className="absolute top-[34%] left-[44%] w-16 md:w-24 z-[2] hidden md:block">
        <Cloud className="w-full" />
      </Parallax>

      <div className="absolute top-3 left-3 md:top-5 md:left-5 z-30 flex gap-1.5 sm:gap-2">
        <BadgeCorner tone="cream">
          <span className="hidden sm:inline">{branding.seriesCode} — </span>第 003 页
        </BadgeCorner>
        <div className="hidden sm:block">
          <BadgeCorner tone="ink">第三章 · 关于我</BadgeCorner>
        </div>
      </div>
      <div className="absolute top-3 right-3 md:top-5 md:right-5 z-30">
        <BadgeCorner tone="pink">★ 随时来聊</BadgeCorner>
      </div>

      <Parallax speed={-60} rotate={20} className="absolute top-[16%] left-[8%] z-[3] hidden sm:block">
        <Sparkle className="w-8 md:w-10 h-8 md:h-10 text-yellow-sun" />
      </Parallax>
      <Parallax speed={50} className="absolute top-[20%] right-[10%] z-[3] hidden sm:block">
        <Star fill="#fff" className="w-10 md:w-12 h-10 md:h-12 sticker animate-wobble" />
      </Parallax>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 pt-16 sm:pt-20 pb-[24%] sm:pb-[22%] lg:pb-[18%]">
        <div className="flex flex-col items-center text-center mb-4 md:mb-5">
          <Reveal y={-10}>
            <BadgeCorner tone="ink">{copy.about.chapterBadge}</BadgeCorner>
          </Reveal>
          <Reveal y={30} delay={0.1}>
            <h2
              className="font-display leading-[0.95] mt-3 pb-3 sm:pb-5"
              style={{ fontSize: "clamp(2.75rem, 11vw, 7rem)" }}
            >
              <span className="text-cream text-stripe-sm">{copy.about.titleLine1}</span>
              <span className="text-pink-deep text-sticker mx-2">{copy.about.titleLine2}</span>
            </h2>
          </Reveal>
        </div>

        {/* 签名句放成这一屏的主角 */}
        <Reveal delay={0.18} y={20} className="max-w-3xl mx-auto mb-6 sm:mb-8">
          <div className="rotate-[-1.5deg] bg-cream border-[4px] border-ink rounded-[28px] sticker px-5 sm:px-8 py-4 sm:py-6">
            <div
              className="font-display text-ink leading-[1.35] text-center"
              style={{ fontSize: "clamp(1.35rem, 4.2vw, 2.6rem)" }}
            >
              {copy.about.speech1}
              <br />
              <span className="text-pink-deep text-sticker-sm">{copy.about.speech2}</span>
            </div>
          </div>
        </Reveal>

        <div className="flex items-end justify-center gap-2 md:gap-4 mb-6 md:mb-8">
          <div className="w-20 sm:w-24 md:w-28 animate-bob">
            <HandSticker className="w-full sticker" pointing />
          </div>
          <div className="w-20 sm:w-24 md:w-28 animate-bob" style={{ animationDelay: "-1.5s" }}>
            <Mascot body="#cdb6ff" belly="#f1eaff" cheek="#ff8fbf" className="sticker" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto items-start">
          {/* 只留一句，轻一点 */}
          <div className="flex flex-col gap-3">
            <div className="font-display text-[11px] tracking-[0.2em] text-ink/70 pl-2">
              {copy.about.aboutHeader}
            </div>
            <Reveal x={-30} delay={0.05}>
              <div className="bg-cream border-[3px] border-ink rounded-[24px] sticker p-4 sm:p-5 rotate-[-1deg]">
                {identity.about.map((line, i) => (
                  <p
                    key={i}
                    className="text-sm sm:text-base leading-relaxed text-ink/90 mb-2 last:mb-0"
                  >
                    {line}
                  </p>
                ))}
                <div className="mt-3 pt-3 border-t-2 border-dashed border-ink/25 font-display text-xs text-ink/60">
                  {copy.about.meta}
                </div>
              </div>
            </Reveal>
            <Reveal x={-30} delay={0.2}>
              <SpeechBubble className="rotate-[-3deg] mt-1 scale-90 origin-left">
                {copy.about.note}
              </SpeechBubble>
            </Reveal>
          </div>

          {/* 最近在… 贴纸 */}
          <div className="flex flex-col gap-3 mt-4 md:mt-0">
            <div className="font-display text-[11px] tracking-[0.2em] text-ink/70 pl-2">
              {copy.about.recentHeader}
            </div>
            {recent.map((r, i) => (
              <Reveal key={r.label} x={30} delay={0.1 + i * 0.08}>
                <div
                  className={`font-display border-[3px] border-ink rounded-2xl px-4 sm:px-5 py-3 sm:py-4 sticker ${toneClasses(r.tone)} ${ROT[i % ROT.length]}`}
                >
                  <div className="text-lg sm:text-xl leading-none">{r.label}</div>
                  <div className={`text-[10px] sm:text-xs mt-1.5 ${toneSubColor(r.tone)}`}>
                    {r.sub}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-[4] h-[16%] sm:h-[18%]">
        <div className="absolute inset-x-0 top-0 h-1/2 bg-pink-hero border-t-[4px] border-ink" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-cream border-t-[4px] border-ink">
          <div className="absolute inset-0 bg-checker text-pink-hero opacity-80" />
        </div>
      </div>

      <div className="absolute left-[4%] bottom-[1%] z-[6] w-20 sm:w-28 md:w-32 animate-bob">
        <Daisy petal="#ff8fbf" center="#ffd24c" body="#cdb6ff" className="w-full sticker" />
      </div>
      <div className="absolute right-[4%] bottom-[1%] z-[6] w-20 sm:w-28 md:w-32 animate-bob" style={{ animationDelay: "-2s" }}>
        <Daisy petal="#fff" center="#ff6f9c" body="#7fd3f7" className="w-full sticker" />
      </div>

      <Flower
        className="absolute top-[6%] left-[48%] w-8 md:w-10 z-[5] animate-spin-slow hidden sm:block"
        petal="#ffd24c"
        center="#ff6f9c"
      />

      <div className="absolute bottom-[17%] sm:bottom-[19%] left-1/2 -translate-x-1/2 z-10 font-display text-cream text-[9px] sm:text-[10px] tracking-[0.4em] pointer-events-none whitespace-nowrap">
        {copy.about.footerLabel}
      </div>
    </section>
  );
}
