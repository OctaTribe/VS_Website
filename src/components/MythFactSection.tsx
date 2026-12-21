"use client";

import React, { useState } from "react";
import { CheckCircle2, ChevronDown, ExternalLink, HelpCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function MythFactSection() {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string>(t.mythFact.items[0]?.id || "drainage-funds");

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section id="myth-fact" className="scroll-mt-20 bg-[#F8FCFF] py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-left sm:text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#E6F7FE] px-3 py-1 text-xs font-bold uppercase leading-relaxed tracking-wider text-[#003B5C]">
            <HelpCircle className="h-3.5 w-3.5 shrink-0 text-[#008DD2]" />
            {t.mythFact.eyebrow}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight text-[#003B5C] sm:text-4xl">
            {t.mythFact.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#334155]">
            {t.mythFact.subtitle}
          </p>
        </div>

        {/* Clean Non-Defensive Accordion */}
        <div className="mt-9 space-y-3">
          {t.mythFact.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-[#BAE6FD] bg-white shadow-xs transition-shadow duration-200 hover:shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 px-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#00AEEF] sm:px-6"
                >
                  <div className="space-y-1.5">
                    <span className="inline-block rounded border border-[#BAE6FD] bg-[#E6F7FE] px-2 py-0.5 text-[11px] font-bold uppercase leading-relaxed tracking-wider text-[#003B5C]">
                      {t.mythFact.rumorPrefix}
                    </span>
                    <p className="text-sm font-bold leading-relaxed text-[#003B5C] sm:text-base">
                      {item.rumor}
                    </p>
                  </div>
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 border-[#008DD2] bg-[#008DD2] text-white"
                        : "border-[#BAE6FD] bg-[#E6F7FE] text-[#003B5C]"
                    }`}
                  >
                    <ChevronDown className="h-5 w-5" />
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-[#BAE6FD]/70 bg-[#E6F7FE]/45 px-4 pb-5 pt-4 sm:px-6">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#008DD2]" />
                      <div>
                        <span className="text-xs font-bold uppercase leading-relaxed tracking-wider text-[#0073AB]">
                          {t.mythFact.factPrefix}
                        </span>
                        <p className="mt-1 text-sm font-bold leading-relaxed text-[#003B5C] sm:text-base">
                          {item.factSummary}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                          {item.factDetail}
                        </p>

                        <a
                          href={item.sourceRef}
                          className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold leading-relaxed text-[#0073AB] underline decoration-[#00AEEF] underline-offset-4 hover:text-[#003B5C]"
                        >
                          <span>
                            {t.mythFact.sourcePrefix} {item.sourceLabel}
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
