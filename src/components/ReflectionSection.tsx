"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AlertCircle, CheckCircle2, Compass, Play, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function ReflectionSection() {
  const { t } = useLanguage();
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section id="reflection" className="border-y border-[#BAE6FD] bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Signed Open Letter Card */}
          <div className="rounded-2xl border border-[#BAE6FD] bg-[#E6F7FE]/50 p-5 shadow-xs sm:p-8 lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-[#BAE6FD] bg-white px-3 py-1 text-xs font-bold uppercase leading-relaxed tracking-wider text-[#0073AB]">
              {t.reflection.eyebrow}
            </span>

            <h2 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight text-[#003B5C] sm:text-3xl">
              {t.reflection.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#334155] sm:text-base">
              {t.reflection.subtitle}
            </p>

            <div className="mt-6 rounded-xl border border-[#BAE6FD] bg-white p-5 sm:p-6">
              <p className="text-sm font-bold leading-relaxed text-[#003B5C] sm:text-base">
                {t.reflection.salutation}
              </p>

              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                {t.reflection.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Signature Block */}
              <div className="mt-6 flex flex-col gap-2 border-t border-[#BAE6FD]/60 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-serif text-xl font-bold italic leading-relaxed text-[#003B5C]">
                    {t.reflection.signatureName}
                  </p>
                  <p className="text-xs font-medium leading-relaxed text-[#334155]">
                    {t.reflection.signatureTitle}
                  </p>
                </div>
                <span className="inline-flex w-fit items-center rounded-md border border-[#BAE6FD] bg-[#E6F7FE] px-2.5 py-1 text-xs font-bold text-[#003B5C]">
                  {t.reflection.timelineBadge}
                </span>
              </div>
            </div>
          </div>

          {/* Right: 3 Lessons + Lightweight Video Thumbnail Card */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Lightweight Video Reflection Card */}
            <div className="overflow-hidden rounded-2xl border border-[#BAE6FD] bg-[#003B5C] text-white shadow-sm">
              {!videoOpen ? (
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="group relative block min-h-[44px] w-full cursor-pointer text-left"
                  aria-label={t.reflection.videoPlayLabel}
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#003B5C]">
                    <Image
                      src="/images/birgunj-civic.webp"
                      alt={t.reflection.videoCardTitle}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 94vw, 40vw"
                      className="object-cover opacity-85 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#003B5C] via-[#003B5C]/40 to-transparent" />
                    <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-xs font-bold leading-relaxed text-[#003B5C]">
                      {t.reflection.videoCardBadge}
                    </span>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#008DD2] text-white shadow-lg ring-4 ring-white/30 transition-all duration-200 group-hover:scale-105 group-hover:bg-[#00AEEF]">
                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                      </span>
                    </div>
                  </div>
                  <div className="p-4 sm:p-5">
                    <p className="text-base font-bold leading-relaxed text-white">
                      {t.reflection.videoCardTitle}
                    </p>
                    <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#E6F7FE]">
                      {t.reflection.videoCardDuration} • {t.reflection.videoPlayLabel}
                    </p>
                  </div>
                </button>
              ) : (
                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="rounded bg-[#00AEEF]/25 px-2 py-0.5 text-[11px] font-bold leading-relaxed text-[#E6F7FE]">
                        {t.reflection.videoCardBadge}
                      </span>
                      <h3 className="mt-2 text-base font-bold leading-relaxed text-white">
                        {t.reflection.videoCardTitle}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setVideoOpen(false)}
                      aria-label={t.reflection.videoTranscriptClose}
                      className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-lg bg-white/15 text-white transition-colors hover:bg-white/25"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  <blockquote className="mt-4 rounded-xl border border-white/20 bg-white/10 p-4 text-sm leading-relaxed text-white">
                    {t.reflection.videoTranscript}
                  </blockquote>
                  <button
                    type="button"
                    onClick={() => setVideoOpen(false)}
                    className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-[#008DD2] px-4 text-xs font-bold text-white transition-colors hover:bg-[#00AEEF]"
                  >
                    {t.reflection.videoTranscriptClose}
                  </button>
                </div>
              )}
            </div>

            {/* 3 Honest Breakdown Cards */}
            <div className="space-y-3">
              {/* What went right */}
              <div className="rounded-xl border border-[#BAE6FD] bg-[#E6F7FE]/70 p-4">
                <div className="flex items-center gap-2 text-sm font-bold leading-relaxed text-[#003B5C]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#008DD2]" />
                  <span>{t.reflection.whatWorkedTitle}</span>
                </div>
                <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#334155]">
                  {t.reflection.whatWorked.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#008DD2]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What slowed progress */}
              <div className="rounded-xl border border-[#BAE6FD] bg-[#F8FCFF] p-4">
                <div className="flex items-center gap-2 text-sm font-bold leading-relaxed text-[#003B5C]">
                  <AlertCircle className="h-4 w-4 shrink-0 text-[#00AEEF]" />
                  <span>{t.reflection.whatSlowedTitle}</span>
                </div>
                <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#334155]">
                  {t.reflection.whatSlowed.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00AEEF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What changes */}
              <div className="rounded-xl border border-[#008DD2]/40 bg-white p-4 shadow-xs">
                <div className="flex items-center gap-2 text-sm font-bold leading-relaxed text-[#003B5C]">
                  <Compass className="h-4 w-4 shrink-0 text-[#008DD2]" />
                  <span>{t.reflection.whatChangesTitle}</span>
                </div>
                <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#334155]">
                  {t.reflection.whatChanges.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#003B5C]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
