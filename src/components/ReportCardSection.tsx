"use client";

import React from "react";
import { CheckCircle2, Construction, HeartPulse, MonitorCheck, Trash2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

const METRIC_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  roads: Construction,
  covid: HeartPulse,
  digital: MonitorCheck,
  waste: Trash2,
};

export function ReportCardSection() {
  const { t } = useLanguage();

  return (
    <section id="report-card" className="scroll-mt-20 bg-[#F8FCFF] pb-14 pt-12 sm:pb-20 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#E6F7FE] px-3 py-1 text-xs font-bold uppercase leading-relaxed tracking-wider text-[#003B5C]">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#008DD2]" />
            {t.reportCard.eyebrow}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight text-[#003B5C] sm:text-4xl">
            {t.reportCard.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            {t.reportCard.subtitle}
          </p>
        </div>

        {/* 4 Verifiable Metric Cards */}
        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {t.reportCard.metrics.map((metric) => {
            const Icon = METRIC_ICONS[metric.id] || CheckCircle2;
            return (
              <article
                key={metric.id}
                className="flex flex-col justify-between rounded-2xl border border-[#BAE6FD] bg-white p-5 shadow-xs transition-shadow duration-200 hover:shadow-md hover:shadow-[#008DD2]/10"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F7FE] text-[#008DD2]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#BAE6FD] bg-[#E6F7FE] px-2.5 py-1 text-[11px] font-bold leading-relaxed text-[#003B5C]">
                      <CheckCircle2 className="h-3 w-3 shrink-0 text-[#008DD2]" />
                      {t.reportCard.verifiedLabel}
                    </span>
                  </div>

                  <div className="mt-4 text-3xl font-extrabold tracking-tight text-[#008DD2]">
                    {metric.value}
                  </div>
                  <h3 className="mt-1 text-base font-bold leading-relaxed text-[#003B5C]">
                    {metric.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    {metric.detail}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#BAE6FD]/60 pt-3 text-xs font-semibold leading-relaxed text-[#0073AB]">
                  {metric.verifiedTag}
                </div>
              </article>
            );
          })}
        </div>

        {/* Before vs. After Image Comparison Slider */}
        <div className="mt-10">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-lg font-bold leading-relaxed text-[#003B5C] sm:text-xl">
                {t.reportCard.sliderTitle}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#334155]">
                {t.reportCard.sliderSubtitle}
              </p>
            </div>
          </div>

          <BeforeAfterSlider
            beforeSrc="/images/before-road.webp"
            afterSrc="/images/after-road.webp"
            beforeLabel={t.reportCard.beforeLabel}
            afterLabel={t.reportCard.afterLabel}
            hint={t.reportCard.sliderHint}
            locationTag={t.reportCard.locationTag}
          />
        </div>
      </div>
    </section>
  );
}
