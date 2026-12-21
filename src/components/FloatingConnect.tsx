"use client";

import React, { useState } from "react";
import { MessageCircle, PhoneCall, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function FloatingConnect() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {open && (
        <div className="w-[calc(100vw-2rem)] max-w-72 rounded-2xl border border-[#BAE6FD] bg-white p-4 shadow-xl shadow-[#003B5C]/15">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-extrabold leading-relaxed text-[#003B5C]">
                {t.floatingConnect.title}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#334155]">
                {t.floatingConnect.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.floatingConnect.close}
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#003B5C] hover:bg-[#E6F7FE]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 flex flex-col gap-2">
            <a
              href="https://wa.me/9779800000000?text=Namaste%20Birgunj%20Ward%20Desk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#008DD2] px-4 text-sm font-bold text-white transition-colors hover:bg-[#0073AB]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>{t.floatingConnect.whatsapp}</span>
            </a>
            <a
              href="viber://chat?number=%2B9779800000000"
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#008DD2] bg-[#E6F7FE] px-4 text-sm font-bold text-[#003B5C] transition-colors hover:bg-[#BAE6FD]/60"
            >
              <PhoneCall className="h-4 w-4 shrink-0 text-[#008DD2]" />
              <span>{t.floatingConnect.viber}</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={t.floatingConnect.toggleLabel}
        className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-[#008DD2] px-4 py-2.5 text-sm font-bold leading-relaxed text-white shadow-lg shadow-[#003B5C]/25 transition-all duration-150 hover:scale-[1.02] hover:bg-[#0073AB]"
      >
        <span className="flex h-2.5 w-2.5 rounded-full bg-[#E6F7FE]" />
        <MessageCircle className="h-4 w-4 shrink-0 text-white" />
        <span>{t.floatingConnect.toggleLabel}</span>
      </button>
    </div>
  );
}
