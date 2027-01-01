import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import "./theme.css";
import { SITE_URL } from "@/lib/site";
import Analytics from "@/components/Analytics";
import WhatsAppButton from "@/components/WhatsAppButton";
import AbroadBar from "@/components/AbroadBar";
import Tracker from "@/components/Tracker";

// Svasamm design system typography (IBM Plex). Exposed as CSS vars that both
// nocturne.css (--font-plex) and svasamm.css (--sv-font, remapped in globals.css) use.
const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

// Headings (app/theme.css).
const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"], weight: ["700", "800"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Svasamm One: one system for the whole factory",
    template: "%s | Svasamm",
  },
  description:
    "Svasamm One connects purchase, stores, quality, production, sales, accounts and people in one system for manufacturers. Millingo is its brand for rice, flour, dal, oil and poha mills.",
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    siteName: "Svasamm",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Svasamm One: one system for the whole factory" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${plex.variable} ${plexMono.variable} antialiased`}>
      <body className="min-h-screen bg-bg text-text flex flex-col">
        <a className="sv-skip" href="#main">Skip to content</a>
        {children}
        <Analytics />
        <WhatsAppButton />
        <AbroadBar />
        <Tracker />
      </body>
    </html>
  );
}
