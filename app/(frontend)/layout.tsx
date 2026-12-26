import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "../globals.css";
import SideEnquiry from "@/components/SideEnquiry";

const GA_MEASUREMENT_ID = "G-1LHH0C2L0M";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dholeraindustrialplot.com"),
  title: "Dholera Industrial Plots",
  description: "Premium industrial properties in Dholera SIR",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "hQsZyZv8aE-GqbMCBtnACeooh3jwlybC5gQJpy-Ynj0",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} min-h-full flex flex-col antialiased`}
      >
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NMGBK8W2"
          strategy="afterInteractive"
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        <div className="premium-site min-h-screen bg-[#ffffff] text-[#081A3A]">
          {children}
        </div>
        <SideEnquiry />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
