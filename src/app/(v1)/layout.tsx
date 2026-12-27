import type { Metadata } from "next";
import {
  Instrument_Serif,
  Barlow_Condensed,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "nasi lemak shop. — Makan · Happy · Balik",
  description:
    "Simple comfort food in a simple space. Coconut rice, crispy Ayam Goreng Berempah, crunchy kerak, and house sambal across 11 outlets in Klang Valley & Johor Bahru. 8 outlets JAKIM Halal certified.",
  openGraph: {
    title: "nasi lemak shop. — Makan · Happy · Balik",
    description:
      "Coconut rice, crispy Ayam Goreng Berempah, crunchy kerak, and house sambal across 11 outlets in Klang Valley & Johor Bahru.",
    type: "website",
    locale: "en_MY",
  },
};

const RESTAURANT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "nasi lemak shop.",
  alternateName: "The Nasi Lemak Shop",
  servesCuisine: ["Malaysian", "Nasi Lemak", "Kopitiam"],
  priceRange: "RM 4.30 – RM 18.90",
  telephone: "+60-18-399-2828",
  address: {
    "@type": "PostalAddress",
    streetAddress: "G10, Oasis Business Centre BU4, Changkat Bandar Utama",
    addressLocality: "Petaling Jaya",
    addressRegion: "Selangor",
    postalCode: "47800",
    addressCountry: "MY",
  },
  sameAs: [
    "https://www.instagram.com/nasilemakshop.my/",
    "https://www.facebook.com/nasilemakshop.my",
    "https://www.threads.com/@nasilemakshop.my",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-MY"
      className={`${instrumentSerif.variable} ${barlowCondensed.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(RESTAURANT_SCHEMA) }}
        />
      </head>
      <body className="paper-grain bg-[#FAF7F2] text-[#111110] antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
