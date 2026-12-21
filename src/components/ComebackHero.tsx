"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

function GhantagharSketchBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none h-full w-full text-[#008DD2]/22"
    >
      {/* Subtle architectural line-art sketch of Birgunj Ghantaghar Clock Tower */}
      <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <line x1="180" y1="20" x2="180" y2="62" />
        <circle cx="180" cy="40" r="4" />
        <path d="M168 62C172 52 188 52 192 62" />
        <path d="M148 92C148 70 162 62 180 62C198 62 212 70 212 92H148Z" />
        <rect x="142" y="92" width="76" height="10" rx="1" />
        <line x1="152" y1="102" x2="152" y2="128" />
        <line x1="180" y1="102" x2="180" y2="128" />
        <line x1="208" y1="102" x2="208" y2="128" />
        <rect x="134" y="128" width="92" height="12" rx="1" />
        <rect x="128" y="140" width="104" height="104" />
        <rect x="136" y="148" width="88" height="88" strokeDasharray="3 3" opacity="0.65" />
        <circle cx="180" cy="192" r="30" strokeWidth="1.6" />
        <circle cx="180" cy="192" r="24" opacity="0.6" />
        <line x1="180" y1="192" x2="180" y2="173" strokeWidth="1.8" />
        <line x1="180" y1="192" x2="195" y2="198" strokeWidth="1.8" />
        <circle cx="180" cy="192" r="2.2" fill="currentColor" />
        <path d="M116 140L128 124L140 140" />
        <path d="M220 140L232 124L244 140" />
        <rect x="116" y="244" width="128" height="14" />
        <rect x="124" y="258" width="112" height="122" />
        <path d="M150 326V294C150 282 162 276 180 276C198 276 210 282 210 294V326H150Z" />
        <line x1="180" y1="276" x2="180" y2="326" opacity="0.5" />
        <rect x="110" y="380" width="140" height="18" />
        <rect x="92" y="398" width="176" height="22" />
        <path d="M40 432H320" strokeWidth="1.5" />
        <path d="M20 452H340" opacity="0.5" strokeDasharray="6 6" />
        <path d="M28 340H116" opacity="0.35" />
        <path d="M244 340H332" opacity="0.35" />
        <path d="M52 290H112" opacity="0.25" />
        <path d="M248 290H308" opacity="0.25" />
      </g>
    </svg>
  );
}

export function ComebackHero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#BAE6FD] bg-white px-4 pb-8 pt-4 sm:px-6 sm:pb-14 sm:pt-8 lg:px-8 lg:py-16 lg:pb-24"
    >
      {/* Subtle sky-blue ambient gradient accent in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#E6F7FE]/80 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-12 items-center gap-3 sm:gap-5 lg:gap-x-12 lg:gap-y-0">
        {/* Left Top Block (Mobile full-width top; Desktop left top) */}
        <div className="col-span-12 animate-fade-up lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end">
          <h1 className="text-[2.5rem] font-extrabold uppercase leading-[1.08] tracking-tight sm:text-[3.75rem] lg:text-[5.5rem] xl:text-[6.5rem]">
            <span className="block text-[#003B5C]">{t.hero.headlineTop}</span>
            <span className="block bg-gradient-to-r from-[#008DD2] to-[#00AEEF] bg-clip-text pb-1 text-transparent">
              {t.hero.headlineAccent}
            </span>
          </h1>

          <p className="mt-2 text-base font-bold leading-snug text-[#003B5C] sm:mt-4 sm:text-xl lg:mt-5 lg:text-2xl">
            {t.hero.subheadline}
          </p>
        </div>

        {/* Portrait Card Column (Mobile: compact horizontal card; Desktop: tall vertical card on right) */}
        <div className="col-span-12 animate-fade-up lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
          <div className="relative mx-auto w-full lg:max-w-lg">
            {/* Soft blue Ghantaghar Clock Tower line-art sketch blended behind portrait (desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-8 hidden h-[108%] w-[92%] select-none opacity-85 lg:block"
            >
              <GhantagharSketchBackdrop />
            </div>

            {/* Subtle sky border offset frame (desktop) */}
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 hidden h-full w-full rounded-2xl border-2 border-[#BAE6FD] lg:block"
            />

            {/* Compact Horizontal Card on Mobile (< lg), Tall Vertical Card on Desktop (lg:) */}
            <div className="relative flex flex-row items-center justify-between gap-3 rounded-2xl border border-sky-100 bg-white p-3 shadow-sm lg:flex-col lg:items-stretch lg:gap-0 lg:overflow-hidden lg:border-[#BAE6FD] lg:p-0 lg:shadow-xl lg:shadow-[#003B5C]/10">
              {/* Name & Title (Left on mobile, Bottom caption on desktop) */}
              <div className="min-w-0 flex-1 lg:order-2 lg:border-t-2 lg:border-[#008DD2] lg:bg-white/95 lg:px-4 lg:py-3 lg:backdrop-blur-md">
                <p className="text-lg font-bold leading-snug text-[#003B5C] lg:text-sm lg:font-extrabold lg:uppercase lg:tracking-[0.06em]">
                  {t.hero.captionName}
                </p>
                <div className="mt-1 flex items-start gap-2 lg:items-center">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#00AEEF] lg:mt-0" />
                  <p className="text-xs font-medium leading-relaxed text-slate-600">
                    {t.hero.captionRole}
                  </p>
                </div>
              </div>

              {/* Cropped Small Portrait on Mobile (Right), Full Portrait on Desktop (Top) */}
              <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-white sm:h-32 sm:w-28 lg:order-1 lg:h-[460px] lg:w-full lg:rounded-b-none lg:rounded-t-2xl">
                <Image
                  src="/images/vijay-sarawagi-portrait.jpg"
                  alt={t.hero.portraitCaption}
                  fill
                  priority
                  sizes="(max-width: 640px) 112px, (max-width: 1024px) 128px, 46vw"
                  className="relative z-10 h-full w-full scale-125 object-cover object-[50%_15%] lg:scale-100 lg:object-top"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Intro, CTAs & Verification Ticks */}
        <div className="col-span-12 animate-fade-up lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start">
          <p className="mt-0 max-w-2xl text-sm leading-relaxed text-[#334155] sm:mt-1 sm:text-base lg:mt-4 lg:text-lg">
            {t.hero.subline}
          </p>

          {/* Dual Campaign CTAs */}
          <div className="mt-3 flex flex-col gap-2.5 sm:mt-5 sm:flex-row sm:items-center sm:gap-3 lg:mt-6">
            <a
              href="#ward-explorer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#008DD2] px-6 py-3 text-sm font-bold leading-relaxed text-white shadow-md shadow-[#008DD2]/25 transition-colors hover:bg-[#0073AB] sm:text-base"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>

            <a
              href="#report-card"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-[#008DD2] bg-white px-6 py-3 text-sm font-bold leading-relaxed text-[#003B5C] transition-colors hover:bg-[#E6F7FE] sm:text-base"
            >
              <span>{t.hero.secondaryCta}</span>
            </a>
          </div>

          {/* 3 Compact Verification Ticks */}
          <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#BAE6FD]/70 pt-3.5 text-xs font-bold leading-relaxed text-[#003B5C] sm:mt-5 sm:gap-x-5 sm:pt-4 lg:mt-6 lg:pt-5 sm:text-sm">
            {t.hero.ticks.map((tick) => (
              <li key={tick} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#008DD2]" />
                <span>{tick}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
