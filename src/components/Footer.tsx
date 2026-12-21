"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Clock, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gradient-to-r from-[#008DD2] to-[#00AEEF] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Mission */}
          <div className="md:col-span-5">
            <Link
              href="/"
              aria-label="वीरगञ्जको विजय - विजय कुमार सरावगी"
              className="inline-flex min-h-[44px] items-center transition-opacity hover:opacity-90"
            >
              <Image
                src="/images/vijay-logo-dark.png"
                alt="वीरगञ्जको विजय - विजय कुमार सरावगी"
                width={520}
                height={144}
                loading="lazy"
                className="h-12 w-auto object-contain sm:h-14"
              />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/95">
              {t.footer.tagline}
            </p>

            <div className="mt-5 space-y-2 text-xs leading-relaxed text-white/95 sm:text-sm">
              <p className="flex items-start gap-2">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-white" />
                <span>
                  <strong className="text-white">{t.footer.officeTitle}:</strong>{" "}
                  {t.footer.officeAddress}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-white" />
                <span>{t.footer.hours}</span>
              </p>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-extrabold uppercase leading-relaxed tracking-wider text-white">
              {t.footer.linksTitle}
            </h3>
            <ul className="mt-3 space-y-1 text-sm font-medium">
              <li>
                <a
                  href="#home"
                  className="inline-flex min-h-[44px] items-center leading-relaxed text-white/95 underline-offset-4 hover:text-white hover:underline"
                >
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a
                  href="#report-card"
                  className="inline-flex min-h-[44px] items-center leading-relaxed text-white/95 underline-offset-4 hover:text-white hover:underline"
                >
                  {t.nav.record}
                </a>
              </li>
              <li>
                <a
                  href="#ward-explorer"
                  className="inline-flex min-h-[44px] items-center leading-relaxed text-white/95 underline-offset-4 hover:text-white hover:underline"
                >
                  {t.nav.wardPlan}
                </a>
              </li>
              <li>
                <a
                  href="#myth-fact"
                  className="inline-flex min-h-[44px] items-center leading-relaxed text-white/95 underline-offset-4 hover:text-white hover:underline"
                >
                  {t.nav.mythFact}
                </a>
              </li>
              <li>
                <a
                  href="#voices"
                  className="inline-flex min-h-[44px] items-center leading-relaxed text-white/95 underline-offset-4 hover:text-white hover:underline"
                >
                  {t.nav.voices}
                </a>
              </li>
            </ul>
          </div>

          {/* Public Commitments */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-extrabold uppercase leading-relaxed tracking-wider text-white">
              {t.footer.transparencyTitle}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-white/95">
              {t.footer.transparencyItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-white" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/25 pt-6 text-xs font-medium leading-relaxed text-white/95">
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
