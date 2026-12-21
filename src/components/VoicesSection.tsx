"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play, Quote, Video, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { VoiceTestimonial } from "@/lib/translations";

export function VoicesSection() {
  const { t } = useLanguage();
  const [activeVoice, setActiveVoice] = useState<VoiceTestimonial | null>(null);

  return (
    <section id="voices" className="scroll-mt-20 border-t border-[#BAE6FD] bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#E6F7FE] px-3 py-1 text-xs font-bold uppercase leading-relaxed tracking-wider text-[#003B5C]">
              <Video className="h-3.5 w-3.5 shrink-0 text-[#008DD2]" />
              {t.voices.eyebrow}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight text-[#003B5C] sm:text-4xl">
              {t.voices.title}
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#334155]">
              {t.voices.subtitle}
            </p>
          </div>
          <p className="text-xs font-semibold leading-relaxed text-[#0073AB]">
            {t.voices.lightweightNote}
          </p>
        </div>

        {/* Horizontal scrollable on mobile, 4-col grid on lg */}
        <div className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {t.voices.items.map((voice) => (
            <article
              key={voice.id}
              className="w-[78vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#BAE6FD] bg-[#F8FCFF] shadow-xs transition-shadow duration-200 hover:shadow-md hover:shadow-[#008DD2]/10 sm:w-auto sm:max-w-none"
            >
              {/* Clickable Lightweight Thumbnail (lazy loaded) */}
              <button
                type="button"
                onClick={() => setActiveVoice(voice)}
                aria-label={`${t.voices.watchLabel}: ${voice.name}`}
                className="group relative block min-h-[44px] w-full cursor-pointer text-left"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E6F7FE]">
                  <Image
                    src={voice.image}
                    alt={`${voice.name} — ${voice.role}`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 24vw"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#003B5C]/95 via-[#003B5C]/25 to-transparent" />

                  {/* Duration & Ward Tag */}
                  <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#003B5C]/90 px-2.5 py-1 text-[11px] font-bold leading-relaxed text-white backdrop-blur-xs">
                      {t.voices.wardLabel} {voice.ward} • {voice.area}
                    </span>
                    <span className="rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-bold text-[#003B5C]">
                      {voice.duration}
                    </span>
                  </div>

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#008DD2] shadow-lg transition-transform duration-200 group-hover:scale-105">
                      <Play className="ml-0.5 h-5 w-5 fill-[#008DD2] text-[#008DD2]" />
                    </span>
                  </div>

                  {/* Name & Role Overlay */}
                  <div className="absolute inset-x-3 bottom-3 text-white">
                    <p className="text-base font-extrabold leading-relaxed">
                      {voice.name}
                    </p>
                    <p className="text-xs font-medium leading-relaxed text-[#E6F7FE]">
                      {voice.role}
                    </p>
                  </div>
                </div>
              </button>

              {/* Quote Excerpt */}
              <div className="p-4">
                <p className="line-clamp-3 text-sm leading-relaxed text-[#334155]">
                  “{voice.quote}”
                </p>
                <button
                  type="button"
                  onClick={() => setActiveVoice(voice)}
                  className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 px-1 text-xs font-bold leading-relaxed text-[#0073AB] hover:text-[#003B5C]"
                >
                  <Play className="h-3.5 w-3.5 shrink-0 fill-current" />
                  <span>{t.voices.watchLabel}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightweight On-Demand Story Modal */}
      {activeVoice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="voice-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#003B5C]/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveVoice(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#BAE6FD] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#008DD2] to-[#00AEEF] px-5 py-4 text-white">
              <div>
                <p className="text-xs font-bold leading-relaxed text-[#E6F7FE]">
                  {t.voices.wardLabel} {activeVoice.ward} • {activeVoice.area}
                </p>
                <h3 id="voice-modal-title" className="text-base font-extrabold leading-relaxed">
                  {activeVoice.transcriptTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVoice(null)}
                aria-label={t.voices.closeModal}
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-lg bg-white/20 text-white transition-colors hover:bg-white/30"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#BAE6FD]">
                  <Image
                    src={activeVoice.image}
                    alt={activeVoice.name}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="font-bold leading-relaxed text-[#003B5C]">
                    {activeVoice.name}
                  </p>
                  <p className="text-xs font-medium leading-relaxed text-[#334155]">
                    {activeVoice.role} • {activeVoice.duration}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-[#BAE6FD] bg-[#E6F7FE]/60 p-4">
                <Quote className="h-5 w-5 text-[#008DD2]" />
                <p className="mt-2 text-sm leading-relaxed text-[#334155] sm:text-base">
                  {activeVoice.transcriptBody}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveVoice(null)}
                className="mt-5 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-xl bg-[#008DD2] px-4 text-sm font-bold text-white transition-colors hover:bg-[#0073AB]"
              >
                {t.voices.closeModal}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
