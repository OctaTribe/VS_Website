import type { Metadata } from "next";
import { LanguageProvider } from "@/context/LanguageContext";
import { CampaignPageClient } from "@/components/CampaignPageClient";
import { translations, type Locale } from "@/lib/translations";

function resolveLocale(lang?: string | string[]): Locale {
  const val = Array.isArray(lang) ? lang[0] : lang;
  if (val === "en" || val === "bho" || val === "ne") {
    return val;
  }
  return "ne";
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const locale = resolveLocale(params.lang);
  const meta = translations[locale].meta;

  return {
    title: meta.title,
    description: meta.description,
    openGraph: {
      type: "website",
      locale: locale === "ne" ? "ne_NP" : locale === "bho" ? "bho_NP" : "en_US",
      title: meta.title,
      description: meta.description,
      images: [
        {
          url: "/images/og-image.jpg",
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/images/og-image.jpg"],
    },
  };
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const initialLocale = resolveLocale(params.lang);

  return (
    <LanguageProvider initialLocale={initialLocale}>
      <CampaignPageClient />
    </LanguageProvider>
  );
}
