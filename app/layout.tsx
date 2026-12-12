import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import {
  GoogleTagManager,
  GoogleTagManagerNoScript,
} from "@/components/GoogleTagManager";
import { Analytics } from "@/components/Analytics";
import { ConsentModeDefault } from "@/components/ConsentModeDefault";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { LangOffer } from "@/components/LangOffer";
import { site } from "@/lib/site";
import "./globals.css";
import "./ui.css";
import "./brain.css";

// Self-hosted at build time by next/font — no render-blocking request to
// fonts.googleapis.com, which the prototype still had in its <head>.
const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} Second Brain — AI, která zná vaši firmu | ERP, automatizace, AI asistenti`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    siteName: site.name,
    title: `${site.name} Second Brain — AI, která zná vaši firmu`,
    description: site.description,
    url: site.url,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // lang="cs" je výchozí; stránky pod /en/ přepíše scripts/set-html-lang.mjs po buildu (PF-1011).
    <html lang="cs" className={`${outfit.variable} ${dmSans.variable}`}>
      <head>
        {/* Pořadí je důležité: výchozí souhlas musí být v dataLayer dřív než GTM. */}
        <ConsentModeDefault />
        <GoogleTagManager />
      </head>
      <body>
        <GoogleTagManagerNoScript />
        {children}
        <MobileCtaBar />
        <LangOffer />
        <CookieConsentBanner />
        <Analytics />
      </body>
    </html>
  );
}
