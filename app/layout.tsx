import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

import { menus } from "@/lib/navigation";
import "./commercial.css";
const brand = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--brand-font",
});
import { live, origin } from "@/lib/seo";
import { Metrics } from "@/components/Metrics";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  robots: { index: live, follow: live },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : {},
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className={brand.variable}>
      <body className="bg-canvas text-navy antialiased">
        {/* Accessibility: lets keyboard users jump past the nav */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-electric focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <noscript>
          <style>{`.choices{display:none!important}[role="tabpanel"][hidden]{display:block!important}[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Header menus={menus} />
        <main id="main">{children}</main>
        <Footer />
        {live && <Metrics />}
      </body>
    </html>
  );
}
