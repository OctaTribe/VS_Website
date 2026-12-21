"use client";

import React from "react";
import { BarChart3, BriefcaseBusiness, FileCheck2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const PILLAR_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  budget: BarChart3,
  digital: FileCheck2,
  trade: BriefcaseBusiness,
};

export function GovernanceSection() {
  const { t } = useLanguage();

  return (
    <section className="border-y border-[#BAE6FD] bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-[#BAE6FD] bg-[#E6F7FE] px-3 py-1 text-xs font-bold uppercase leading-relaxed tracking-wider text-[#003B5C]">
            {t.governance.eyebrow}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight text-[#003B5C] sm:text-4xl">
            {t.governance.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            {t.governance.subtitle}
          </p>
        </div>

        {/* 3-Column Executive Grid */}
        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.governance.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] || BarChart3;
            return (
              <article
                key={pillar.id}
                className="flex flex-col justify-between rounded-2xl border border-[#BAE6FD] bg-[#F8FCFF] p-6 shadow-xs transition-shadow duration-200 hover:shadow-md hover:shadow-[#008DD2]/10"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6F7FE] text-[#008DD2] ring-1 ring-[#BAE6FD]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="mt-5 text-xs font-bold uppercase leading-relaxed tracking-wider text-[#0073AB]">
                    {pillar.subtitle}
                  </p>
                  <h3 className="mt-1 text-xl font-extrabold leading-snug text-[#003B5C]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 rounded-xl border border-[#BAE6FD] bg-white px-4 py-3">
                  <span className="text-xs font-semibold leading-relaxed text-[#334155]">
                    {pillar.metricLabel}
                  </span>
                  <span className="text-sm font-extrabold leading-relaxed text-[#0073AB]">
                    {pillar.metricValue}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
