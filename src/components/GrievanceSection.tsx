"use client";

import React, { useState } from "react";
import {
  Camera,
  CheckCircle2,
  Lock,
  Send,
  Trash2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { wardsData } from "@/data/wards";

interface GrievanceSectionProps {
  ward: string;
  onWardChange: (ward: string) => void;
  resetSignal: number;
  wardAutoSelected?: boolean;
}

interface FormErrors {
  phone?: string;
  ward?: string;
  message?: string;
  photo?: string;
}

const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const DEVANAGARI_DIGITS = "०१२३४५६७८९";

function normalizeMobileInput(raw: string): string {
  return raw
    .replace(/[०-९]/g, (ch) => String(DEVANAGARI_DIGITS.indexOf(ch)))
    .replace(/[\s-]/g, "");
}

function isValidNepaliMobile(raw: string): boolean {
  const cleaned = normalizeMobileInput(raw);
  return /^(98|97)\d{8}$/.test(cleaned);
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function GrievanceSection({
  ward,
  onWardChange,
  resetSignal,
  wardAutoSelected = false,
}: GrievanceSectionProps) {
  const { locale, t } = useLanguage();
  const [phone, setPhone] = useState("");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [message, setMessage] = useState("");
  const [photoInfo, setPhotoInfo] = useState<{
    name: string;
    sizeLabel: string;
    previewUrl: string;
  } | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<{
    trackingId: string;
    ward: string;
    signal: number;
  } | null>(null);

  const activeTicket =
    submittedInfo && submittedInfo.signal === resetSignal ? submittedInfo : null;

  const phoneIsValid = isValidNepaliMobile(phone);

  const handlePhoneChange = (value: string) => {
    setPhone(value);
    const cleaned = normalizeMobileInput(value);

    if (!cleaned) {
      setErrors((prev) => ({
        ...prev,
        phone: phoneTouched ? t.grievance.errors.phoneRequired : undefined,
      }));
      return;
    }

    if (cleaned.length >= 2 && !/^(98|97)/.test(cleaned)) {
      setErrors((prev) => ({ ...prev, phone: t.grievance.errors.phoneInvalid }));
      return;
    }

    if (cleaned.length > 10) {
      setErrors((prev) => ({ ...prev, phone: t.grievance.errors.phoneInvalid }));
      return;
    }

    if (cleaned.length === 10 && !isValidNepaliMobile(cleaned)) {
      setErrors((prev) => ({ ...prev, phone: t.grievance.errors.phoneInvalid }));
      return;
    }

    if (phoneTouched && cleaned.length < 10) {
      setErrors((prev) => ({ ...prev, phone: t.grievance.errors.phoneInvalid }));
      return;
    }

    setErrors((prev) => ({ ...prev, phone: undefined }));
  };

  const handlePhoneBlur = () => {
    setPhoneTouched(true);
    const cleaned = normalizeMobileInput(phone);
    if (!cleaned) {
      setErrors((prev) => ({ ...prev, phone: t.grievance.errors.phoneRequired }));
    } else if (!isValidNepaliMobile(cleaned)) {
      setErrors((prev) => ({ ...prev, phone: t.grievance.errors.phoneInvalid }));
    } else {
      setErrors((prev) => ({ ...prev, phone: undefined }));
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_PHOTO_BYTES) {
      setErrors((prev) => ({
        ...prev,
        photo: `${t.grievance.errors.fileTooLarge} (${formatFileSize(file.size)})`,
      }));
      e.target.value = "";
      return;
    }

    if (photoInfo?.previewUrl) {
      URL.revokeObjectURL(photoInfo.previewUrl);
    }

    setErrors((prev) => ({ ...prev, photo: undefined }));
    setPhotoInfo({
      name: file.name,
      sizeLabel: formatFileSize(file.size),
      previewUrl: URL.createObjectURL(file),
    });
  };

  const clearPhoto = () => {
    if (photoInfo?.previewUrl) {
      URL.revokeObjectURL(photoInfo.previewUrl);
    }
    setPhotoInfo(null);
    setErrors((prev) => ({ ...prev, photo: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneTouched(true);
    const nextErrors: FormErrors = {};
    const cleanedPhone = normalizeMobileInput(phone);

    if (!cleanedPhone) {
      nextErrors.phone = t.grievance.errors.phoneRequired;
    } else if (!isValidNepaliMobile(cleanedPhone)) {
      nextErrors.phone = t.grievance.errors.phoneInvalid;
    }

    if (!ward) {
      nextErrors.ward = t.grievance.errors.wardRequired;
    }

    if (message.trim().length < 10) {
      nextErrors.message = t.grievance.errors.messageRequired;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    setTimeout(() => {
      const paddedWard = String(Number(ward)).padStart(2, "0");
      const randomSuffix = String(Math.floor(1000 + Math.random() * 9000));
      const code = `BRJ-W${paddedWard}-${randomSuffix}`;
      setSubmittedInfo({
        trackingId: code,
        ward,
        signal: resetSignal,
      });
      setSubmitting(false);
    }, 280);
  };

  const handleReset = () => {
    setPhone("");
    setPhoneTouched(false);
    setMessage("");
    clearPhoto();
    setSubmittedInfo(null);
    setErrors({});
  };

  return (
    <section
      id="grievance-form"
      className="scroll-mt-20 border-t border-[#BAE6FD] bg-[#F8FCFF] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-left sm:text-center">
          <span className="inline-flex items-center rounded-full border border-[#BAE6FD] bg-[#E6F7FE] px-3 py-1 text-xs font-bold uppercase leading-relaxed tracking-wider text-[#003B5C]">
            {t.grievance.eyebrow}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight text-[#003B5C] sm:text-4xl">
            {t.grievance.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[#334155]">
            {t.grievance.subtitle}
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-[#BAE6FD] bg-white p-5 shadow-sm sm:p-8">
          {activeTicket ? (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E6F7FE] text-[#008DD2]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-4 text-xl font-extrabold leading-snug text-[#003B5C] sm:text-2xl">
                {t.grievance.success.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334155] sm:text-base">
                {t.grievance.success.subtitle}
              </p>

              {/* Confirmation Tracking ID Card: #E6F7FE bg, #008DD2 border, #003B5C text */}
              <div className="mx-auto mt-6 max-w-sm rounded-xl border-2 border-[#008DD2] bg-[#E6F7FE] p-5">
                <p className="text-xs font-bold uppercase leading-relaxed tracking-wider text-[#003B5C]">
                  {t.grievance.success.ticketLabel}
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold tracking-wider text-[#003B5C]">
                  {activeTicket.trackingId}
                </p>
                <p className="mt-1.5 text-xs font-bold leading-relaxed text-[#0073AB]">
                  {t.grievance.success.wardText} #{activeTicket.ward}
                </p>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl border-2 border-[#008DD2] bg-white px-6 text-sm font-bold text-[#003B5C] transition-colors hover:bg-[#E6F7FE]"
              >
                {t.grievance.success.resetBtn}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Field 1 & Field 2: Phone Number + Ward Number */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="grievance-phone"
                      className="block text-sm font-bold leading-relaxed text-[#003B5C]"
                    >
                      {t.grievance.phoneLabel} <span className="text-[#008DD2]">*</span>
                    </label>
                    {phoneIsValid && !errors.phone && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold leading-relaxed text-[#0073AB]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#008DD2]" />
                        <span>{t.grievance.phoneValidBadge}</span>
                      </span>
                    )}
                  </div>
                  <input
                    id="grievance-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={14}
                    value={phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    onBlur={handlePhoneBlur}
                    placeholder={t.grievance.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    className={`mt-1.5 min-h-[48px] w-full rounded-xl border bg-[#F8FCFF] px-4 py-2.5 text-base leading-relaxed text-[#003B5C] placeholder:text-slate-500 focus:border-[#00AEEF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00AEEF]/40 ${
                      errors.phone
                        ? "border-red-600"
                        : phoneIsValid
                        ? "border-[#008DD2]"
                        : "border-[#BAE6FD]"
                    }`}
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs font-semibold leading-relaxed text-red-700">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="grievance-ward"
                      className="block text-sm font-bold leading-relaxed text-[#003B5C]"
                    >
                      {t.grievance.wardLabel} <span className="text-[#008DD2]">*</span>
                    </label>
                    {wardAutoSelected && ward && (
                      <span className="rounded border border-[#BAE6FD] bg-[#E6F7FE] px-2 py-0.5 text-[11px] font-bold leading-relaxed text-[#003B5C]">
                        {t.grievance.preselectedHint}
                      </span>
                    )}
                  </div>
                  <select
                    id="grievance-ward"
                    value={ward}
                    onChange={(e) => {
                      onWardChange(e.target.value);
                      if (errors.ward) setErrors((p) => ({ ...p, ward: undefined }));
                    }}
                    aria-invalid={Boolean(errors.ward)}
                    className={`mt-1.5 min-h-[48px] w-full cursor-pointer rounded-xl border bg-[#F8FCFF] px-4 py-2.5 text-base leading-relaxed text-[#003B5C] focus:border-[#00AEEF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00AEEF]/40 ${
                      errors.ward
                        ? "border-red-600"
                        : wardAutoSelected && ward
                        ? "border-[#008DD2] ring-1 ring-[#008DD2]/30"
                        : "border-[#BAE6FD]"
                    }`}
                  >
                    <option value="">{t.grievance.wardPlaceholder}</option>
                    {wardsData.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w[locale].wardLabel} — {w[locale].area}
                      </option>
                    ))}
                  </select>
                  {errors.ward && (
                    <p role="alert" className="mt-1.5 text-xs font-semibold leading-relaxed text-red-700">
                      {errors.ward}
                    </p>
                  )}
                </div>
              </div>

              {/* Field 3: Message + Optional Photo Upload */}
              <div>
                <label
                  htmlFor="grievance-message"
                  className="block text-sm font-bold leading-relaxed text-[#003B5C]"
                >
                  {t.grievance.messageLabel} <span className="text-[#008DD2]">*</span>
                </label>
                <textarea
                  id="grievance-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message && e.target.value.trim().length >= 10) {
                      setErrors((p) => ({ ...p, message: undefined }));
                    }
                  }}
                  placeholder={t.grievance.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  className={`mt-1.5 w-full rounded-xl border bg-[#F8FCFF] p-4 text-base leading-relaxed text-[#003B5C] placeholder:text-slate-500 focus:border-[#00AEEF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00AEEF]/40 ${
                    errors.message ? "border-red-600" : "border-[#BAE6FD]"
                  }`}
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs font-semibold leading-relaxed text-red-700">
                    {errors.message}
                  </p>
                )}

                {/* Optional Photo Upload with File-Size Preview (max 5 MB) */}
                <div className="mt-3">
                  <span className="block text-xs font-bold uppercase leading-relaxed tracking-wider text-[#003B5C]">
                    {t.grievance.photoLabel}
                  </span>

                  {!photoInfo ? (
                    <label className="mt-1.5 flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#008DD2]/60 bg-[#E6F7FE]/40 px-4 py-3 text-sm font-medium leading-relaxed text-[#003B5C] transition-colors hover:border-[#008DD2] hover:bg-[#E6F7FE]">
                      <Camera className="h-5 w-5 shrink-0 text-[#008DD2]" />
                      <span>{t.grievance.photoHint}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        className="sr-only"
                      />
                    </label>
                  ) : (
                    <div className="mt-1.5 flex items-center justify-between gap-3 rounded-xl border border-[#008DD2] bg-[#E6F7FE]/60 p-2.5">
                      <div className="flex items-center gap-3 overflow-hidden">
                        {/* Local blob preview for user-selected file */}
                        <img
                          src={photoInfo.previewUrl}
                          alt={photoInfo.name}
                          className="h-12 w-12 shrink-0 rounded-lg border border-[#BAE6FD] object-cover"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold leading-relaxed text-[#334155]">
                            {t.grievance.photoSelected}
                          </p>
                          <p className="truncate text-sm font-bold text-[#003B5C]">
                            {photoInfo.name}
                          </p>
                          <p className="mt-0.5 flex items-center gap-2 text-xs font-semibold text-[#0073AB]">
                            <span>{photoInfo.sizeLabel}</span>
                            <span>•</span>
                            <span>{t.grievance.photoReadyBadge}</span>
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={clearPhoto}
                        className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center gap-1 rounded-lg px-3 text-xs font-bold text-red-700 transition-colors hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                        <span>{t.grievance.photoRemove}</span>
                      </button>
                    </div>
                  )}

                  {errors.photo && (
                    <p role="alert" className="mt-1.5 text-xs font-semibold leading-relaxed text-red-700">
                      {errors.photo}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#008DD2] px-6 py-3.5 text-base font-bold leading-relaxed text-white shadow-md shadow-[#008DD2]/25 transition-colors hover:bg-[#0073AB] focus-visible:ring-2 focus-visible:ring-[#00AEEF] disabled:opacity-60"
              >
                <Send className="h-4 w-4 shrink-0" />
                <span>{submitting ? t.grievance.submitting : t.grievance.submitBtn}</span>
              </button>

              <p className="flex items-center justify-center gap-1.5 text-center text-xs leading-relaxed text-[#334155]">
                <Lock className="h-3.5 w-3.5 shrink-0 text-[#008DD2]" />
                <span>{t.grievance.privacyNote}</span>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export { GrievanceSection as ReportIssueForm };
