import React from "react";
import { ArrowUpRight } from "lucide-react";
import { NLSLogo } from "./NLSLogo";

export function Footer() {
  return (
    <footer className="bg-[#111110] text-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-12 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <NLSLogo size="lg" inverted />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">
              Simple comfort food in a simple space. Double-steamed coconut rice,
              Ayam Goreng Berempah, golden kerak, and slow-simmered sambal across
              Klang Valley and Johor Bahru.
            </p>
            <p className="mt-5 font-condensed text-xl font-bold uppercase tracking-[0.2em] text-[#E0482A]">
              MAKAN · HAPPY · BALIK.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                Explore
              </p>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                <li>
                  <a href="#story" className="transition-colors hover:text-white">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#menu" className="transition-colors hover:text-white">
                    Full Menu
                  </a>
                </li>
                <li>
                  <a href="#outlets" className="transition-colors hover:text-white">
                    11 Outlets
                  </a>
                </li>
                <li>
                  <a href="#order" className="transition-colors hover:text-white">
                    Order & Pick Up
                  </a>
                </li>
                <li>
                  <a href="#catering" className="transition-colors hover:text-white">
                    Catering
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                Hours
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>Daily: 10:00 AM – 10:00 PM</li>
                <li className="text-[#E6B86A]">BU4 Sat–Sun: 9:00 AM – 10:00 PM</li>
                <li className="text-white/70">Tea Time: Mon–Fri 2:00 – 6:00 PM</li>
                <li className="pt-2 text-xs text-white/55">
                  G10, Oasis Business Centre BU4, Bandar Utama, 47800 PJ
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                Connect
              </p>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                <li>
                  <a
                    href="https://www.instagram.com/nasilemakshop.my/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    Instagram
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.threads.com/@nasilemakshop.my"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    Threads
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/nasilemakshop.my"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    Facebook
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://waze.com/ul/hw283bjw3q"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    Waze (BU4)
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental Typographic Sign-off */}
        <div className="pt-10">
          <p className="select-none font-condensed text-[clamp(3.2rem,12vw,10.5rem)] leading-[0.86] font-bold tracking-[-0.03em] text-white/10">
            nasi lemak shop.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
            <span>© {new Date().getFullYear()} The Nasi Lemak Shop Malaysia</span>
            <span>BU · SS15 · J1 · BGS · MV · PAV · 163 · SCM · SQ · MVS · TEB</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
