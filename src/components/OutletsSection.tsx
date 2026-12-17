"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation, Clock, ShieldCheck, Search, Sparkles } from "lucide-react";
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
    <section id="outlets" className="border-t hairline bg-santan-deep/45 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sambal">
              04 · 11 Outlets Nationwide
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.02] text-ink sm:text-6xl">
              Find your nearest <span className="italic">nasi lemak shop.</span>
            </h2>
          </div>

          {/* Search input */}
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search mall, area, or JB..."
              className="w-full rounded-full border hairline bg-santan py-3 pr-4 pl-11 text-sm text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
            />
          </div>
        </div>

        {/* Region Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2 border-b hairline pb-6">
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
                className={`relative rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? "text-santan"
                    : "border hairline bg-santan text-ink-soft hover:border-ink/40"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="outletRegionPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative z-10">
                  {region} ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Outlet Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredOutlets.map((outlet) => (
            <motion.article
              layout
              key={outlet.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="group flex flex-col justify-between rounded-3xl border hairline bg-santan p-6 transition-all duration-300 hover:border-ink/35 hover:shadow-lg hover:shadow-ink/5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink font-condensed text-base font-bold tracking-wider text-santan">
                      {outlet.shortCode}
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                        {outlet.region}
                      </p>
                      <h3 className="font-serif text-2xl leading-tight text-ink">
                        {outlet.name}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Badges */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] ${
                      outlet.halalStatus === "JAKIM Halal Certified"
                        ? "bg-pandan-soft text-pandan"
                        : "bg-santan-deep text-ink-muted"
                    }`}
                  >
                    <ShieldCheck className="h-3 w-3" />
                    {outlet.halalStatus}
                  </span>
                  {outlet.highlight && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] ${
                        outlet.isNew
                          ? "bg-sambal text-santan"
                          : "bg-sambal/10 text-sambal"
                      }`}
                    >
                      <Sparkles className="h-2.5 w-2.5" />
                      {outlet.highlight}
                    </span>
                  )}
                </div>

                {/* Address & Hours */}
                <div className="mt-5 space-y-2.5 text-sm text-ink-muted">
                  <p className="flex items-start gap-2.5 leading-snug">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted/70" />
                    <span>{outlet.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5 font-mono text-xs text-ink">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-sambal" />
                    <span>{outlet.hours}</span>
                  </p>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="mt-6 flex items-center gap-2.5 border-t hairline pt-4">
                <a
                  href={outlet.wazeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-santan transition-colors hover:bg-sambal"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Waze
                </a>
                <a
                  href={outlet.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border hairline px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink hover:bg-santan-deep"
                >
                  Google Maps
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredOutlets.length === 0 && (
          <div className="mt-10 rounded-3xl border hairline bg-santan p-10 text-center">
            <p className="font-serif text-2xl text-ink">No matching outlets found.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedRegion("All");
                setQuery("");
              }}
              className="mt-4 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-santan"
            >
              Show all 11 outlets
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
