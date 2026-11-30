import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import "@/app/globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vela by Svasti — Stay in the Moment | Hotel at vip square, Raipur",
    template: "%s — Vela by Svasti, Raipur",
  },
  description:
    "Vela by Svasti is a contemporary lifestyle hotel at vip square, Raipur, Chhattisgarh — 70+ rooms, fine dining, café, bar, spa, gym, rooftop pool and banquet facilities. Enquire for availability.",
  keywords: [
    "Vela by Svasti",
    "hotel in Raipur",
    "vip square Raipur hotel",
    "luxury hotel Chhattisgarh",
    "rooms in Raipur",
    "banquets near vip square",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Vela by Svasti",
    title: "Vela by Svasti — Stay in the Moment",
    description:
      "Contemporary lifestyle hotel at vip square, Raipur — stays, dining, wellness, events and time well spent.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Vela by Svasti — Stay in the Moment",
    description:
      "Contemporary lifestyle hotel at vip square, Raipur — stays, dining, wellness, events and time well spent.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>
        <Script id="google-tag-manager-init" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MQGVHGN9"
          strategy="beforeInteractive"
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-brass focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
