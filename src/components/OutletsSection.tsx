"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Search, ShieldCheck } from "lucide-react";
import { OUTLETS, type Outlet } from "@/data/site-data";

const REGIONS: Array<"All" | Outlet["region"]> = [
  "All",
  "Petaling Jaya",
  "Kuala Lumpur",
  "Subang & Shah Alam",
  "Johor Bahru",
];

export function OutletsSection() {
  const [selectedRegion, setSelectedRegion] = useState<"All" | Outlet["region"]>("All");
  const [query, setQuery] = useState("");

  const filteredOutlets = useMemo(() => {
    return OUTLETS.filter((outlet) => {
      const matchesRegion =
        selectedRegion === "All" || outlet.region === selectedRegion;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        outlet.name.toLowerCase().includes(q) ||
        outlet.address.toLowerCase().includes(q) ||
        outlet.region.toLowerCase().includes(q) ||
        outlet.shortCode.toLowerCase().includes(q);
      return matchesRegion && matchesQuery;
    });
  }, [selectedRegion, query]);

  return (
    <section id="outlets" className="border-t border-black/10 bg-[#FAF7F2] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B8361E]">
              11 OUTLETS NATIONWIDE
            </p>
            <h2 className="mt-2 font-serif text-4xl leading-none text-[#111110] sm:text-6xl">
              Find your nearest table.
            </h2>
          </div>

          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#57534E]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search mall, PJ, KL, or JB..."
              className="w-full border-b border-black/25 bg-transparent py-2.5 pr-3 pl-10 text-sm text-[#111110] placeholder:text-[#57534E]/70 focus:border-[#111110] focus:outline-none"
            />
          </div>
        </div>

        {/* Region Filter Strip */}
        <div className="mt-9 flex flex-wrap gap-2 border-b border-black/12 pb-6">
          {REGIONS.map((region) => {
            const isActive = selectedRegion === region;
            const count =
              region === "All"
                ? OUTLETS.length
                : OUTLETS.filter((o) => o.region === region).length;
            return (
              <button
                key={region}
                type="button"
                onClick={() => setSelectedRegion(region)}
                className={`relative rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? "text-[#FAF7F2]"
                    : "text-[#57534E] hover:text-[#111110]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="outletRegionTab"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#111110]"
                  />
                )}
                <span className="relative z-10">
                  {region} ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Architectural Editorial Store Directory (Zero Repetitive SaaS Cards) */}
        <div className="divide-y divide-black/12 border-b border-black/12">
          {filteredOutlets.map((outlet, index) => (
            <div
              key={outlet.id}
              className="group grid grid-cols-1 gap-4 py-6 transition-colors hover:bg-[#F3ECE1]/55 lg:grid-cols-12 lg:items-center lg:px-3"
            >
              {/* Index & Name */}
              <div className="flex items-baseline gap-4 lg:col-span-4">
                <span className="w-8 shrink-0 font-mono text-xs text-[#B8361E]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif text-2xl text-[#111110] sm:text-[1.75rem]">
                    {outlet.name}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em]">
                    <span className="text-[#57534E]">{outlet.region}</span>
                    {outlet.highlight && (
                      <span className="font-semibold text-[#B8361E]">
                        · {outlet.highlight}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="pl-12 text-sm leading-relaxed text-[#57534E] lg:col-span-4 lg:pl-0">
                {outlet.address}
              </div>

              {/* Hours & Halal Status */}
              <div className="pl-12 lg:col-span-2 lg:pl-0">
                <p className="font-mono text-xs text-[#111110]">{outlet.hours}</p>
                <p
                  className={`mt-1 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] ${
                    outlet.halalStatus === "JAKIM Halal Certified"
                      ? "text-[#2D4F3B]"
                      : "text-[#57534E]"
                  }`}
                >
                  <ShieldCheck className="h-3 w-3 shrink-0" />
                  {outlet.halalStatus === "JAKIM Halal Certified"
                    ? "JAKIM Halal"
                    : "Pork-Free"}
                </p>
              </div>

              {/* Direct Navigation Links */}
              <div className="flex items-center gap-5 pl-12 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] lg:col-span-2 lg:justify-end lg:pl-0">
                <a
                  href={outlet.wazeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#111110] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#B8361E] hover:decoration-[#B8361E]"
                >
                  Waze <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={outlet.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#57534E] transition-colors hover:text-[#111110]"
                >
                  Maps <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredOutlets.length === 0 && (
          <div className="py-16 text-center">
            <p className="font-serif text-2xl text-[#111110]">No matching outlets.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedRegion("All");
                setQuery("");
              }}
              className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-[#B8361E] underline underline-offset-4"
            >
              Show all 11 outlets
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
