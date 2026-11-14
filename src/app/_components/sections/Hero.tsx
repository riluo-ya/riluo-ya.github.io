"use client";

import { Mascot, Star, Sparkle } from "../Mascot";
import {
  Cloud,
  Daisy,
  GlobeBuddy,
  HandSticker,
  SpeechBubble,
  BadgeCorner,
} from "../Stickers";
import { Reveal } from "../Reveal";
import { Parallax } from "../Parallax";
import { motion } from "motion/react";
import { config, toneClasses } from "@config";

const { identity, branding, social, weightPills, copy } = config;

const quickLinks = [
  { label: "GitHub", url: social.githubUrl, external: true },
  { label: "邮箱", url: `mailto:${social.email}`, external: false },
  { label: "哔哩哔哩", url: social.bilibiliUrl, external: true },
  { label: "抖音", url: social.douyinUrl, external: true },
];

export function Hero() {
  return (
    <section
      id="top"
      className="snap-section bg-blue-sky text-ink overflow-hidden flex flex-col"
    >
      {/* checker sky base */}
      <div className="absolute inset-0 bg-checker text-white opacity-40" />

      {/* clouds */}
      <Parallax speed={-30} className="absolute top-6 left-[10%] z-[2] w-16 sm:w-24 md:w-32">
        <Cloud className="w-full" />
      </Parallax>
      <Parallax speed={20} className="absolute top-10 right-[10%] z-[2] w-20 sm:w-28 md:w-40">
        <Cloud className="w-full" />
      </Parallax>
      <Parallax speed={-15} className="absolute top-2 left-[55%] z-[2] w-16 md:w-24 hidden sm:block">
        <Cloud className="w-full" />
      </Parallax>
      <Parallax speed={25} className="absolute top-[36%] left-2 z-[2] w-16 md:w-28 hidden md:block">
        <Cloud className="w-full" />
      </Parallax>
      <Parallax speed={-20} className="absolute top-[42%] right-2 z-[2] w-16 md:w-28 hidden md:block">
        <Cloud className="w-full" />
      </Parallax>

      {/* corner badges */}
      <div className="absolute top-3 left-3 md:top-5 md:left-5 z-30 flex items-center gap-2">
        <div className="font-display text-xs px-2 py-1 rounded-md bg-cream border-2 border-ink sticker">
          ◐ {branding.monogram}
        </div>
        <div className="hidden sm:block">
          <BadgeCorner tone="cream">{branding.seriesCode} — 第一页</BadgeCorner>
        </div>
      </div>

      <div className="absolute top-3 right-3 md:top-5 md:right-5 z-30 flex items-center gap-1 md:gap-1.5">
        {weightPills.map((p, i) => (
          <div
            key={p.label}
            className={`px-2 py-1 border-[2px] border-ink rounded-md font-display text-[9px] md:text-[10px] leading-tight text-center ${toneClasses(p.tone)} sticker ${
              i > 1 ? "hidden md:block" : ""
            } ${i > 2 ? "hidden lg:block" : ""}`}
          >
            {p.label}
            <br />
            {p.sub}
          </div>
        ))}
      </div>

      {/* sparkles */}
      <Parallax speed={-40} rotate={20} className="absolute top-[18%] left-[6%] z-[3] hidden sm:block">
        <Star fill="#ffd24c" className="w-10 md:w-12 h-10 md:h-12 sticker animate-wobble" />
      </Parallax>
      <Parallax speed={30} rotate={-20} className="absolute top-[26%] right-[8%] z-[3]">
        <Sparkle className="w-7 md:w-10 h-7 md:h-10 text-cream" />
      </Parallax>
      <Parallax speed={-20} className="absolute top-[44%] right-[26%] z-[3] hidden md:block">
        <Sparkle className="w-8 h-8 text-yellow-sun" />
      </Parallax>

      <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-4 sm:px-6 pt-16 sm:pt-20 pb-[34%] sm:pb-[28%] md:pb-[24%]">
        {/* pink oval glow */}
        <div className="absolute top-[12%] left-1/2 -translate-x-1/2 w-[92%] sm:w-[85%] max-w-[900px] h-[44%] sm:h-[48%] bg-pink-hero/70 rounded-[50%] border-[3px] border-ink" />

        <Reveal y={-20} className="relative z-[5] mb-1 sm:mb-2">
          <BadgeCorner tone="ink">{copy.hero.heroBadge}</BadgeCorner>
        </Reveal>

        <Reveal delay={0.08} y={20} className="relative z-[5] mt-2">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <div className="shrink-0 rotate-[-8deg]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${identity.avatar}`}
                alt={identity.avatarAlt}
                className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full object-cover border-[4px] border-ink sticker animate-bob"
              />
            </div>
            <p className="font-display text-2xl sm:text-3xl md:text-4xl text-cream text-sticker-sm">
              {identity.greeting}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} y={40} className="relative z-[5]">
          <h1
            className="font-display text-cream text-stripe leading-[0.9] pb-6 md:pb-12 text-center"
            style={{ fontSize: "clamp(3rem, 12vw, 8.5rem)" }}
          >
            {identity.name}
          </h1>
        </Reveal>

        <Reveal delay={0.25} className="relative z-[5] mt-2 sm:mt-4 max-w-xl text-center">
          <p className="text-sm sm:text-base md:text-lg text-ink font-medium px-2">
            {identity.bio}
          </p>
        </Reveal>

        <Reveal delay={0.35} className="relative z-[5] mt-4 sm:mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${social.email}`}
            className="font-display text-sm sm:text-lg px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-yellow-sun text-ink border-[3px] border-ink sticker hover:translate-y-[2px] transition-transform"
          >
            {copy.hero.ctaPrimary}
          </a>
          <a
            href={social.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-sm sm:text-lg px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-cream text-ink border-[3px] border-ink sticker hover:translate-y-[2px] transition-transform"
          >
            {copy.hero.ctaSecondary}
          </a>
        </Reveal>

        <Reveal delay={0.45} className="relative z-[5] mt-4 sm:mt-5 flex flex-col items-center gap-2">
          <span className="font-display text-[10px] sm:text-xs tracking-[0.2em] text-ink/70">
            {copy.hero.quickLinksLabel}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {quickLinks.map((l) => (
              <a
                key={l.label}
                href={l.url}
                {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="font-display text-[11px] sm:text-xs px-3 py-1.5 rounded-full bg-cream/90 border-[2px] border-ink sticker hover:translate-y-[2px] transition-transform"
              >
                {l.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      {/* pink floor band with checker */}
      <div className="absolute inset-x-0 bottom-0 z-[4] h-[22%] sm:h-[24%] md:h-[26%]">
        <div className="absolute inset-x-0 top-0 h-1/2 bg-pink-hero border-t-[4px] border-ink" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-cream border-t-[4px] border-ink">
          <div className="absolute inset-0 bg-checker text-pink-hero opacity-80" />
        </div>
      </div>

      {/* floor characters */}
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.7, ease: "backOut" }}
        className="absolute left-[3%] bottom-[1%] z-[6] w-20 sm:w-28 md:w-40"
      >
        <div className="animate-bob">
          <Daisy petal="#fff" center="#ffd24c" body="#7fd3f7" className="w-full sticker" />
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.7, ease: "backOut" }}
        className="absolute left-[22%] sm:left-[26%] bottom-[2%] z-[6] w-24 sm:w-32 md:w-44"
      >
        <div className="animate-bob" style={{ animationDelay: "-1.5s" }}>
          <GlobeBuddy body="#7fd3f7" land="#7ec96a" className="w-full sticker" />
        </div>
      </motion.div>

      <div className="absolute left-[40%] sm:left-[44%] bottom-[20%] sm:bottom-[22%] z-[7] hidden sm:block">
        <Reveal delay={0.9}>
          <SpeechBubble className="rotate-[-3deg]">
            {copy.hero.speech1}
            <br />
            <span className="text-pink-deep">{copy.hero.speech2}</span>
          </SpeechBubble>
        </Reveal>
      </div>

      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.75, duration: 0.7, ease: "backOut" }}
        className="absolute left-[50%] sm:left-[52%] bottom-[1%] z-[6] w-24 sm:w-32 md:w-44 hidden sm:block"
      >
        <div className="animate-bob" style={{ animationDelay: "-3s" }}>
          <GlobeBuddy body="#ffd24c" land="#ff6f9c" className="w-full sticker" />
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 60, opacity: 0, rotate: 10 }}
        animate={{ y: 0, opacity: 1, rotate: -8 }}
        transition={{ delay: 0.8, duration: 0.7, ease: "backOut" }}
        className="absolute right-[3%] bottom-[2%] z-[6] w-20 sm:w-28 md:w-36"
      >
        <div className="animate-bob" style={{ animationDelay: "-2s" }}>
          <HandSticker className="w-full sticker" />
        </div>
      </motion.div>

      <motion.div
        initial={{ x: 60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.7, ease: "backOut" }}
        className="absolute right-[24%] sm:right-[22%] bottom-[1%] z-[6] w-20 sm:w-28 md:w-32 hidden md:block"
      >
        <div className="animate-bob" style={{ animationDelay: "-0.8s" }}>
          <Mascot body="#cdb6ff" belly="#f1eaff" cheek="#ff8fbf" className="sticker" />
        </div>
      </motion.div>

      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 z-[10] font-display text-ink text-[10px] sm:text-xs tracking-widest animate-bob pointer-events-none">
        {copy.hero.scrollHint}
      </div>
    </section>
  );
}
