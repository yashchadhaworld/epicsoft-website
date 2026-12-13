import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { siteConfig } from "@/config/site";
import { hasTracking, trackingBootstrap } from "@/lib/tracking-script";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url || "http://localhost:3000"),
  title: {
    default: `${siteConfig.companyName} | Custom Software, SaaS & AI Development`,
    template: `%s | ${siteConfig.companyName}`,
  },
  description:
    "Custom software, SaaS platforms, AI agents, CRM and ERP systems, web and mobile apps for growing businesses.",
  applicationName: siteConfig.companyName,
  robots: siteConfig.noindex ? { index: false, follow: false } : { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
  ...(siteConfig.tracking.searchConsoleVerification
    ? { verification: { google: siteConfig.tracking.searchConsoleVerification } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#071530",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const tracking = {
    gtmId: siteConfig.tracking.gtmId,
    ga4Id: siteConfig.tracking.ga4Id,
    adsId: siteConfig.tracking.adsConversionId,
    labels: Object.fromEntries(Object.entries(siteConfig.tracking.adsLabels).filter(([, label]) => Boolean(label))),
    consentDefault: siteConfig.tracking.consentDefault,
  };

  return (
    <html lang="en" className={inter.variable}>
      <body>
        {hasTracking(tracking) ? (
          <Script id="tracking-bootstrap" strategy="beforeInteractive">
            {trackingBootstrap(tracking)}
          </Script>
        ) : null}
        {children}
      </body>
    </html>
  );
}
