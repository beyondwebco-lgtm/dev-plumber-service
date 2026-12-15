import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { JsonLd } from "@/components/JsonLd";
import { businessConfig } from "@/config/business";
import { absoluteUrl, getLocalBusinessJsonLd } from "@/lib/seo";

const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const jakarta = localFont({
  src: "../fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(businessConfig.siteUrl),
  title: {
    default: "Dev Plumbing and Tiles Work | Plumber & Bathroom Renovation in Miyapur",
    template: "%s",
  },
  description:
    "Dev Plumbing and Tiles Work offers professional plumbing, bathroom renovation, water meter and grouting services in Miyapur and surrounding Hyderabad areas. Established in 2012.",
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    title: "Dev Plumbing and Tiles Work | Plumber & Bathroom Renovation in Miyapur",
    description:
      "Dev Plumbing and Tiles Work offers professional plumbing, bathroom renovation, water meter and grouting services in Miyapur and surrounding Hyderabad areas. Established in 2012.",
    url: absoluteUrl("/"),
    siteName: businessConfig.companyName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: absoluteUrl("/images/hero-plumber.webp"),
        width: 1200,
        height: 800,
        alt: "Professional plumber installing chrome bathroom mixer fittings in Miyapur, Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dev Plumbing and Tiles Work | Plumber & Bathroom Renovation in Miyapur",
    description:
      "Professional plumbing, bathroom renovation, water meter and grouting services in Miyapur and surrounding Hyderabad areas. Established in 2012.",
    images: [absoluteUrl("/images/hero-plumber.webp")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#111827]">
        <JsonLd data={getLocalBusinessJsonLd()} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0B1F3A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
