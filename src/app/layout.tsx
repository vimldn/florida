import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyCallButton from "@/components/StickyCallButton";
import JsonLd from "@/components/JsonLd";
import { businessSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.businessName} | Air Duct Cleaning in ${site.city}, ${site.regionShort}`,
    template: `%s | ${site.businessName}`,
  },
  description: `Local air duct and dryer vent cleaning in ${site.city}, ${site.regionShort}. Honest quotes, same day service. Call ${site.phone}.`,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.businessName,
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-800 antialiased">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XD8C3RLF2D"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XD8C3RLF2D');
          `}
        </Script>

        <JsonLd data={[businessSchema(), websiteSchema()]} />
        <Header />
        <main className="pb-16 lg:pb-0">{children}</main>
        <Footer />
        <StickyCallButton />
      </body>
    </html>
  );
}
