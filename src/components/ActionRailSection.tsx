"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

const RAIL_COLUMNS = [
  {
    label: "DINE IN",
    href: "#outlets",
    cursor: "11 OUTLETS",
    image: "/media/real-signboard.jpg",
    alt: "nasi lemak shop. illuminated signboard",
    caption: "11 branches · Table QR",
  },
  {
    label: "ALL-DAY MENU",
    href: "#menu",
    cursor: "FULL MENU",
    image: "/media/real-nasi-lemak-plate.jpg",
    alt: "Real plate of Nasi Lemak Ayam Goreng Berempah",
    caption: "Nasi Lemak, Noodles & Bingsu",
  },
  {
    label: "TEA TIME 2–6PM",
    href: "#menu",
    cursor: "14:00–18:00",
    image: "/media/real-cendol.jpg",
    alt: "Makan Time Cendol collaboration in chilled steel bowl",
    caption: "Makan Time Cendol · Karipap · Rojak",
  },
  {
    label: "CATERING",
    href: "#catering",
    cursor: "BULK PACKS",
    image: "/media/real-spread.jpg",
    alt: "Kopitiam spread of Mee Siam, Asam Laksa, Karipap and Nasi Lemak",
    caption: "Offices, kenduris & pop-ups",
  },
];

const OUTLET_MARQUEE = [
  "BANDAR UTAMA",
  "PAVILION KL",
  "MID VALLEY",
  "SS15 COURTYARD",
  "JAYA ONE",
  "BANGSAR SOUTH",
  "SUNWAY 163",
  "SETIA CITY MALL",
  "SUNWAY SQUARE",
  "SOUTHKEY JB",
  "AEON TEBRAU",
];

export function ActionRailSection() {
  return (
    <section aria-label="Quick navigation rail">
      {/* Tripletta-inspired asymmetric 4-column full-bleed architectural strip */}
      <div className="grid grid-cols-1 border-y border-[#173326] bg-[#173326] sm:grid-cols-2 lg:grid-cols-[1.1fr_1.65fr_1.45fr_1.1fr]">
        {RAIL_COLUMNS.map((col, idx) => (
          <a
            key={col.label}
            href={col.href}
            data-cursor={col.cursor}
            className={`group flex flex-col bg-[#FAF7F2] ${
              idx > 0 ? "border-t border-[#173326] sm:border-t-0 lg:border-l" : ""
            } ${idx === 1 ? "sm:border-l" : ""} ${idx === 2 ? "sm:border-t lg:border-t-0" : ""} ${
              idx === 3 ? "sm:border-t sm:border-l lg:border-t-0" : ""
            }`}
          >
            {/* Solid pandan-sage header bar */}
            <div className="flex items-center justify-between border-b border-[#173326] bg-[#DCE7D7] px-5 py-3.5 text-[#173326] transition-colors duration-300 group-hover:bg-[#173326] group-hover:text-[#FAF7F2]">
              <span className="font-condensed text-2xl font-extrabold tracking-wide uppercase sm:text-3xl">
                {col.label}
              </span>
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>

            {/* Raw edge-to-edge real photo — uniform flush height across all 4 unequal columns */}
            <div className="relative h-[320px] w-full flex-1 overflow-hidden bg-[#141311] lg:h-[400px]">
              <img
                src={col.image}
                alt={col.alt}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent px-4 pt-10 pb-3.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/90">
                  {col.caption}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Colossal Deep-Pandan 11-Outlet Marquee */}
      <a
        href="#outlets"
        data-cursor="ALL 11"
        className="block overflow-hidden border-b border-[#173326] bg-[#173326] py-5 text-[#DCE7D7] transition-colors hover:text-white"
      >
        <div className="animate-marquee flex items-center gap-12">
          {[...OUTLET_MARQUEE, ...OUTLET_MARQUEE].map((branch, idx) => (
            <div key={idx} className="flex items-center gap-12">
              <span className="font-condensed text-[clamp(3.2rem,7.5vw,6.2rem)] leading-none font-extrabold tracking-[-0.01em] uppercase">
                {branch}
              </span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#E0482A]" />
            </div>
          ))}
        </div>
      </a>
    </section>
  );
}
