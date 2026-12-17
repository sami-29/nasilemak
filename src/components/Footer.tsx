import React from "react";
import { ArrowUpRight } from "lucide-react";
import { NLSLogo } from "./NLSLogo";

export function Footer() {
  return (
    <footer className="bg-ink text-santan">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-12 lg:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-santan/15 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <NLSLogo size="lg" inverted />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-santan/70">
              Simple comfort food in a simple space. Fragrant coconut rice, crispy
              Ayam Goreng Berempah, golden kerak, and slow-simmered sambal across
              Klang Valley & Johor Bahru.
            </p>
            <p className="mt-5 font-condensed text-xl font-bold uppercase tracking-[0.2em] text-sambal">
              JUST EAT LAH! · MARI CUBA TRY
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-santan/50">
                Explore
              </p>
              <ul className="mt-4 space-y-3 text-sm text-santan/80">
                <li>
                  <a href="#the-plate" className="hover:text-santan">
                    The Plate
                  </a>
                </li>
                <li>
                  <a href="#menu" className="hover:text-santan">
                    Full Menu
                  </a>
                </li>
                <li>
                  <a href="#craft" className="hover:text-santan">
                    Our Craft
                  </a>
                </li>
                <li>
                  <a href="#outlets" className="hover:text-santan">
                    11 Outlets
                  </a>
                </li>
                <li>
                  <a href="#catering" className="hover:text-santan">
                    Catering
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-santan/50">
                Flagship Hours
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-santan/80">
                <li>Daily: 10:00 AM – 10:00 PM</li>
                <li className="text-kerak">BU4 Sat–Sun: 9:00 AM – 10:00 PM</li>
                <li className="pt-2 text-xs text-santan/60">
                  G10, Oasis Business Centre BU4, Bandar Utama, 47800 PJ
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-santan/50">
                Connect
              </p>
              <ul className="mt-4 space-y-3 text-sm text-santan/80">
                <li>
                  <a
                    href="https://www.instagram.com/nasilemakshop.my/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-santan"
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
                    className="inline-flex items-center gap-1 hover:text-santan"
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
                    className="inline-flex items-center gap-1 hover:text-santan"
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
                    className="inline-flex items-center gap-1 hover:text-santan"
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
          <p className="select-none font-condensed text-[clamp(3.2rem,12vw,10.5rem)] leading-[0.86] font-bold tracking-[-0.03em] text-santan/12">
            nasi lemak shop.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-santan/50">
            <span>© {new Date().getFullYear()} The Nasi Lemak Shop Malaysia</span>
            <span>BU · SS15 · J1 · BGS · MV · PAV · 163 · SCM · SQ · MVS · TEB</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
