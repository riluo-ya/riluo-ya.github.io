"use client";

import { Mascot, Star, Sparkle, Flower } from "../Mascot";
import {
  Cloud,
  Daisy,
  GlobeBuddy,
  HandSticker,
  BadgeCorner,
  BrowserWindow,
} from "../Stickers";
import { Reveal } from "../Reveal";
import { Parallax } from "../Parallax";
import { Marquee } from "../Marquee";
import { config, toneClasses, type MascotKind } from "@config";

const { links, marquees, copy, social, branding } = config;

function LinkChar({
  type,
  body,
  cheek,
}: {
  type: MascotKind;
  body: string;
  cheek: string;
}) {
  if (type === "daisy")
    return <Daisy className="w-full sticker" petal="#fff" center="#ffd24c" body={body} />;
  if (type === "globe") return <GlobeBuddy className="w-full sticker" body={body} land="#7ec96a" />;
  if (type === "hand") return <HandSticker className="w-full sticker" />;
  return <Mascot className="sticker" body={body} belly="#fff" cheek={cheek} />;
}

export function Work() {
  return (
    <section className="snap-section bg-yellow-sun text-ink overflow-hidden">
      <div className="absolute inset-0 bg-halftone text-yellow-deep opacity-45" />

      <Parallax speed={-30} className="absolute top-6 left-[6%] w-16 sm:w-24 md:w-28 z-[2]">
        <Cloud fill="#fff" stroke="#1a1a2e" className="w-full" />
      </Parallax>
      <Parallax speed={20} className="absolute top-2 right-[10%] w-20 sm:w-28 md:w-32 z-[2]">
        <Cloud fill="#fff" stroke="#1a1a2e" className="w-full" />
      </Parallax>

      <Parallax speed={-50} className="absolute top-[18%] right-[8%] z-[3] hidden sm:block">
        <Star fill="#ff6f9c" className="w-12 md:w-14 h-12 md:h-14 sticker animate-wobble" />
      </Parallax>
      <Parallax speed={40} className="absolute bottom-[24%] left-[4%] z-[3] hidden sm:block">
        <Sparkle className="w-8 md:w-10 h-8 md:h-10 text-cream" />
      </Parallax>

      <div className="absolute top-3 left-3 md:top-5 md:left-5 z-30 flex gap-1.5 sm:gap-2">
        <BadgeCorner tone="ink">
          <span className="hidden sm:inline">{branding.seriesCode} — </span>第 004 页
        </BadgeCorner>
        <div className="hidden sm:block">
          <BadgeCorner tone="cream">{copy.work.chapterBadge}</BadgeCorner>
        </div>
      </div>
      <div className="absolute top-3 right-3 md:top-5 md:right-5 z-30">
        <BadgeCorner tone="pink">✦ {links.length} 个入口</BadgeCorner>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 pt-16 sm:pt-20 pb-[14%] sm:pb-[10%]">
        <Reveal y={20}>
          <BrowserWindow title={copy.work.browserTitle} tint="bg-cream">
            <div className="relative px-4 sm:px-6 md:px-8 py-4 sm:py-6">
              <div className="absolute inset-0 bg-halftone text-blue-deep opacity-15" />
              <div className="relative grid grid-cols-1 sm:grid-cols-[1fr_auto] items-end gap-3 sm:gap-4">
                <h2
                  className="font-display text-cream text-stripe-sm leading-[0.9] pb-4 sm:pb-6"
                  style={{ fontSize: "clamp(2.75rem, 11vw, 8rem)" }}
                >
                  {copy.work.titleLine1}
                  <br />
                  <span className="text-pink-deep">{copy.work.titleLine2}</span>
                </h2>
                <div className="flex sm:flex-col gap-2 items-start sm:items-end flex-wrap">
                  {copy.work.badges.map((label, i) => {
                    const tones = ["ink", "pink", "yellow"] as const;
                    return (
                      <BadgeCorner key={label} tone={tones[i % tones.length]}>
                        {label}
                      </BadgeCorner>
                    );
                  })}
                </div>
              </div>
            </div>
          </BrowserWindow>
        </Reveal>

        {/* 链接大按钮墙 */}
        <div className="mt-5 sm:mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {links.map((l, i) => {
            const isMail = l.url.startsWith("mailto:");
            return (
              <Reveal key={l.label} delay={0.05 + i * 0.08} y={30}>
                <a
                  href={l.url}
                  {...(isMail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  className={`group flex items-center gap-3 sm:gap-4 rounded-[24px] border-[4px] border-ink sticker px-4 sm:px-5 py-3 sm:py-4 ${toneClasses(l.tone)} ${i % 2 === 0 ? "rotate-[-1deg]" : "rotate-[1deg]"} hover:translate-y-[-3px] transition-transform`}
                >
                  <div className="w-14 sm:w-16 shrink-0 animate-bob" style={{ animationDelay: `-${i * 0.7}s` }}>
                    <LinkChar type={l.char} body={l.bodyColor} cheek={l.cheekColor} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-2xl sm:text-3xl leading-tight">
                      {l.label}
                    </div>
                  </div>
                  <span className="font-display text-xl sm:text-2xl shrink-0 opacity-70 group-hover:translate-x-1 transition-transform">
                    ↗
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.6} className="mt-5 sm:mt-6 text-center">
          <a
            href={`mailto:${social.email}`}
            className="inline-block font-display text-sm sm:text-lg px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-ink text-cream border-[3px] border-ink sticker"
          >
            {copy.work.cta}
          </a>
        </Reveal>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-[5]">
        <Marquee items={marquees.work} bg="bg-pink-hero" fg="text-cream" />
      </div>
      <Flower className="absolute bottom-1 left-2 w-8 sm:w-12 z-[6] animate-spin-slow" petal="#fff" center="#ff6f9c" />
      <Flower className="absolute bottom-1 right-2 w-8 sm:w-12 z-[6] animate-spin-slow" petal="#cdb6ff" center="#fff" />
    </section>
  );
}
