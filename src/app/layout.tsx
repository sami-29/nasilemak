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
  title: "nasi lemak shop. — Simple Comfort Food, Obsessively Made",
  description:
    "Malaysia's modern Neo-Kopitiam celebrating fragrant coconut rice, crispy Ayam Goreng Berempah with golden kerak, and slow-simmered sambal across 11 outlets in Klang Valley & Johor Bahru. JAKIM Halal certified.",
  openGraph: {
    title: "nasi lemak shop. — Simple Comfort Food, Obsessively Made",
    description:
      "Fragrant santan rice, crispy Ayam Goreng Berempah, golden kerak, and house sambal across 11 outlets in Klang Valley & Johor Bahru.",
    type: "website",
    locale: "en_MY",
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
      className={`${instrumentSerif.variable} ${barlowCondensed.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="paper-grain bg-santan text-ink antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
