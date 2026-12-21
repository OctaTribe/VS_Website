"use client";

import React from "react";
import { Award, Headphones, Map, Route, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const STAT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  tenure: Award,
  wards: Map,
  roads: Route,
  desk: Headphones,
  commission: ShieldCheck,
};

export function StatsStrip() {
  const { t } = useLanguage();

  return (
    <section
      aria-label="Key campaign statistics"
      className="relative z-20 -mt-6 px-4 sm:-mt-10 sm:px-6 lg:-mt-14 lg:px-8"
    >
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-[#BAE6FD] bg-white shadow-lg shadow-[#003B5C]/10">
        <div className="grid grid-cols-2 divide-y divide-[#BAE6FD]/80 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
          {t.statsStrip.map((stat, idx) => {
            const Icon = STAT_ICONS[stat.id] || ShieldCheck;
            return (
              <div
                key={stat.id}
                className={`flex flex-col items-center justify-center px-3 py-4 text-center sm:px-4 sm:py-5 ${
                  idx === 4 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#E6F7FE] text-[#00AEEF]"
                >
                  <Icon className="h-4 w-4 stroke-[2.2]" />
                </span>
                <span className="text-lg font-extrabold tracking-tight text-[#008DD2] sm:text-xl lg:text-2xl">
                  {stat.value}
                </span>
                <span className="mt-1 text-[11px] font-semibold leading-snug text-[#334155] sm:text-xs">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
