import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
  adjustFontFallback: true,
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
  adjustFontFallback: true,
});

export const viewport: Viewport = {
  themeColor: "#008DD2",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://vijaysarawagi.org"),
  title: "वीरगञ्जको विजय — विजय कुमार सरावगी | वीरगञ्ज महानगरपालिका",
  description:
    "वीरगञ्ज महानगरपालिकाका पूर्व नगरप्रमुख (२०७४–२०७९) विजय कुमार सरावगी। पाँच वर्षको प्रमाणित कार्यविवरण, ३२ वडाको कार्ययोजना, भ्रम र यथार्थ हेर्नुहोस् र वडाको समस्या सिधै पठाउनुहोस्।",
  openGraph: {
    type: "website",
    locale: "ne_NP",
    siteName: "वीरगञ्जको विजय — विजय कुमार सरावगी",
    title: "वीरगञ्जको विजय — विजय कुमार सरावगी | वीरगञ्ज महानगरपालिका",
    description:
      "पूर्व नगरप्रमुख (२०७४–२०७९)। पाँच वर्षको प्रमाणित रिपोर्ट कार्ड, ३२ वडाको कार्ययोजना र प्रत्यक्ष नागरिक गुनासो पोर्टल।",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "वीरगञ्ज घण्टाघर — विजय कुमार सरावगी अभियान",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "वीरगञ्जको विजय — विजय कुमार सरावगी | वीरगञ्ज महानगरपालिका",
    description:
      "वीरगञ्ज महानगरपालिकाका पूर्व नगरप्रमुख (२०७४–२०७९)। प्रमाणित कार्यविवरण र ३२ वडाको कार्ययोजना।",
    images: ["/images/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ne"
      className={`${plusJakarta.variable} ${notoDevanagari.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#F8FCFF] text-[#334155] antialiased selection:bg-[#00AEEF]/25 selection:text-[#003B5C]">
        {children}
      </body>
    </html>
  );
}
