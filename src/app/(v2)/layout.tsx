import type { Metadata, Viewport } from "next";
import { Bagel_Fat_One, Hanken_Grotesk } from "next/font/google";
import "./v2/v2.css";

const display = Bagel_Fat_One({ subsets: ["latin"], weight: "400", variable: "--f-display", display: "swap" });
const text = Hanken_Grotesk({ subsets: ["latin"], variable: "--f-text", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://nasilemak.samibentaleb.com"),
  title: "nasi lemak shop. Just eat lah!",
  description:
    "Nasi lemak with a heap of kerak, across 11 outlets in the Klang Valley and Johor Bahru. Menu, prices, opening hours and directions.",
  // Pitch version: keep it out of search until the shop picks one.
  robots: { index: false, follow: false },
  openGraph: { title: "nasi lemak shop. Just eat lah!", type: "website", locale: "en_MY", url: "/v2" },
};
export const viewport: Viewport = { themeColor: "#8d1408" };

export default function V2Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-MY" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
