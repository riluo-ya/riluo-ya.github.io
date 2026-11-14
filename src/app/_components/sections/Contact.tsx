"use client";

import { Mascot, Star, Sparkle, Flower } from "../Mascot";
import {
  Cloud,
  Daisy,
  GlobeBuddy,
  HandSticker,
  BadgeCorner,
  SpeechBubble,
} from "../Stickers";
import { Reveal } from "../Reveal";
import { Parallax } from "../Parallax";
import { Marquee } from "../Marquee";
import { motion } from "motion/react";
import { config } from "@config";

const { identity, social, marquees, copy, branding } = config;

const contactCards = [
  { label: "主邮箱", value: social.email, url: `mailto:${social.email}`, external: false },
  { label: "备用邮箱", value: social.emailAlt, url: `mailto:${social.emailAlt}`, external: false },
  { label: "GitHub", value: `@${social.githubHandle}`, url: social.githubUrl, external: true },
  { label: "哔哩哔哩", value: social.bilibiliHandle, url: social.bilibiliUrl, external: true },
  { label: "抖音", value: `@${social.douyinHandle}`, url: social.douyinUrl, external: true },
];

export function Contact() {
  return (
    <section className="snap-section bg-lavender-deep text-cream overflow-hidden">
      <div className="absolute inset-0 bg-checker text-lavender opacity-35" />

      <Parallax speed={-25} className="absolute top-4 left-[8%] w-16 sm:w-24 md:w-32 z-[2]">
        <Cloud fill="#fff" className="w-full" />
      </Parallax>
      <Parallax speed={20} className="absolute top-2 right-[10%] w-20 sm:w-28 md:w-36 z-[2]">
        <Cloud fill="#fff" className="w-full" />
      </Parallax>
      <Parallax speed={-15} className="absolute top-[30%] left-[44%] w-16 md:w-24 z-[2] hidden md:block">
        <Cloud fill="#fff" className="w-full" />
      </Parallax>

      <div className="absolute top-3 left-3 md:top-5 md:left-5 z-30 flex gap-1.5 sm:gap-2">
        <BadgeCorner tone="cream">
          <span className="hidden sm:inline">{branding.seriesCode} — </span>第 005 页
        </BadgeCorner>
        <div className="hidden sm:block">
          <BadgeCorner tone="ink">第五章 · 来聊两句</BadgeCorner>
        </div>
      </div>
      <div className="absolute top-3 right-3 md:top-5 md:right-5 z-30">
        <BadgeCorner tone="yellow">★ 在线</BadgeCorner>
      </div>

      <Parallax speed={-70} rotate={20} className="absolute top-[16%] left-[10%] z-[3] hidden sm:block">
        <Star fill="#ffd24c" className="w-12 md:w-14 h-12 md:h-14 sticker animate-wobble" />
      </Parallax>
      <Parallax speed={60} rotate={-20} className="absolute top-[18%] right-[8%] z-[3] hidden sm:block">
        <Flower className="w-12 md:w-14 h-12 md:h-14 sticker animate-spin-slow" petal="#ff8fbf" center="#fff" />
      </Parallax>
      <Parallax speed={-40} className="absolute top-[44%] left-[22%] z-[3] hidden md:block">
        <Sparkle className="w-10 h-10 text-yellow-sun" />
      </Parallax>
      <Parallax speed={40} className="absolute top-[50%] right-[22%] z-[3] hidden md:block">
        <Sparkle className="w-8 h-8 text-cream" />
      </Parallax>

      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto w-full px-4 sm:px-6 pt-16 sm:pt-20 pb-[28%] sm:pb-[26%] lg:pb-[22%]">
        <Reveal y={-20}>
          <BadgeCorner tone="cream">{copy.contact.chapterBadge}</BadgeCorner>
        </Reveal>

        <Reveal y={40} delay={0.1}>
          <h2
            className="font-display text-yellow-sun text-stripe leading-[0.9] mt-4 pb-6 sm:pb-12"
            style={{ fontSize: "clamp(4rem, 18vw, 14rem)" }}
          >
            {copy.contact.titleLine1}
            <br />
            {copy.contact.titleLine2}
          </h2>
        </Reveal>

        <Reveal delay={0.3} className="mt-2">
          <SpeechBubble className="rotate-[-3deg]">
            {copy.contact.speech1}
            <br />
            <span className="text-pink-deep">{copy.contact.speech2}</span>
          </SpeechBubble>
        </Reveal>

        <Reveal delay={0.4} className="mt-4 sm:mt-6">
          <p className="max-w-xl text-sm sm:text-base md:text-lg text-cream/95 px-2 leading-relaxed">
            {copy.contact.blurb}
          </p>
        </Reveal>

        <Reveal delay={0.5} className="mt-5 sm:mt-6 w-full">
          <div className="bg-cream text-ink rounded-3xl border-[4px] border-ink sticker p-4 sm:p-5 text-left">
            <div className="font-display text-[10px] sm:text-xs tracking-[0.2em] text-ink/60 mb-3">
              {copy.contact.cardHeader}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
              {contactCards.map((c) => (
                <a
                  key={c.label}
                  href={c.url}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="block rounded-xl border-[2px] border-ink bg-paper px-2.5 py-2 hover:translate-y-[-2px] transition-transform"
                >
                  <div className="font-display text-[10px] tracking-widest text-ink/60">
                    {c.label}
                  </div>
                  <div className="font-display text-[11px] sm:text-sm break-all leading-snug mt-0.5">
                    {c.value}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.6} className="mt-4 sm:mt-5 flex flex-wrap gap-3 justify-center">
          <a
            href={`mailto:${social.email}`}
            className="font-display text-sm sm:text-lg px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-yellow-sun text-ink border-[3px] border-ink sticker"
          >
            {copy.contact.ctaPrimary}
          </a>
          <a
            href="#top"
            className="font-display text-sm sm:text-lg px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-cream text-ink border-[3px] border-ink sticker"
          >
            {copy.contact.ctaSecondary}
          </a>
        </Reveal>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-[4] h-[22%] sm:h-[24%] md:h-[26%]">
        <div className="absolute inset-x-0 top-0 h-1/2 bg-pink-hero border-t-[4px] border-ink" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-cream border-t-[4px] border-ink">
          <div className="absolute inset-0 bg-checker text-pink-hero opacity-80" />
        </div>
      </div>

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ amount: 0.3 }}
        transition={{ delay: 0.2, duration: 0.6, ease: "backOut" }}
        className="absolute left-[3%] bottom-[1%] z-[6] w-20 sm:w-28 md:w-32"
      >
        <div className="animate-bob">
          <Daisy className="w-full sticker" petal="#fff" center="#ffd24c" body="#7fd3f7" />
        </div>
      </motion.div>
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ amount: 0.3 }}
        transition={{ delay: 0.35, duration: 0.6, ease: "backOut" }}
        className="absolute left-[24%] bottom-[1%] z-[6] w-20 sm:w-28 md:w-32 hidden sm:block"
      >
        <div className="animate-bob" style={{ animationDelay: "-1.5s" }}>
          <Mascot body="#ffd24c" belly="#fff5cf" cheek="#ff6f9c" className="sticker" />
        </div>
      </motion.div>
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ amount: 0.3 }}
        transition={{ delay: 0.4, duration: 0.6, ease: "backOut" }}
        className="absolute left-[42%] bottom-[2%] z-[6] w-24 sm:w-32 md:w-40"
      >
        <div className="animate-bob" style={{ animationDelay: "-2s" }}>
          <HandSticker className="w-full sticker" />
        </div>
      </motion.div>
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ amount: 0.3 }}
        transition={{ delay: 0.45, duration: 0.6, ease: "backOut" }}
        className="absolute left-[60%] bottom-[1%] z-[6] w-24 sm:w-28 md:w-36 hidden md:block"
      >
        <div className="animate-bob" style={{ animationDelay: "-3s" }}>
          <GlobeBuddy className="w-full sticker" body="#7fd3f7" land="#7ec96a" />
        </div>
      </motion.div>
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ amount: 0.3 }}
        transition={{ delay: 0.5, duration: 0.6, ease: "backOut" }}
        className="absolute right-[3%] bottom-[1%] z-[6] w-20 sm:w-28 md:w-32"
      >
        <div className="animate-bob" style={{ animationDelay: "-1s" }}>
          <Mascot body="#ff8fbf" belly="#ffe1ee" cheek="#e23f7a" className="sticker" />
        </div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 z-[7]">
        <Marquee items={marquees.contact} bg="bg-ink" fg="text-yellow-sun" />
      </div>

      <div className="sr-only">
        {identity.fullName} · {identity.location} · {identity.timezone} · {identity.availability}
      </div>
    </section>
  );
}
