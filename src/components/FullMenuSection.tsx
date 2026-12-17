"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MENU_CATEGORIES } from "@/data/site-data";

export function FullMenuSection() {
  const [activeCatId, setActiveCatId] = useState(MENU_CATEGORIES[0].id);
  const [hoveredItemCode, setHoveredItemCode] = useState<string | null>(null);

  const activeCategory =
    MENU_CATEGORIES.find((c) => c.id === activeCatId) ?? MENU_CATEGORIES[0];

  const activeItem =
    activeCategory.items.find((i) => i.code === hoveredItemCode) ??
    activeCategory.items[0];
  const previewImage = activeItem.image ?? activeCategory.defaultImage;

  return (
    <section
      id="menu"
      className="border-t border-black/10 bg-[#F3ECE1]/65 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B8361E]">
              THE MENU
            </p>
            <h2 className="mt-2 font-serif text-4xl leading-none text-[#111110] sm:text-6xl">
              What everyone orders first.
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[#57534E]">
            Menu codes match our printed kopitiam ledger. Prices shown from
            Klang Valley menu; mall and JB pricing may vary slightly.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="mt-9 flex flex-wrap gap-2 border-b border-black/12 pb-6">
          {MENU_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeCatId;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCatId(cat.id);
                  setHoveredItemCode(null);
                }}
                className={`relative rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? "text-[#FAF7F2]"
                    : "text-[#57534E] hover:text-[#111110]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="fullMenuTab"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#111110]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Grid + Clean Sticky Real Photo Frame */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Ledger with smooth category crossfade */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mb-4 text-xs text-[#57534E]">
                  {activeCategory.subtitle}
                </p>
                <div className="divide-y divide-black/12 border-y border-black/12">
                  {activeCategory.items.map((item) => {
                    const isSelected = activeItem.code === item.code;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        data-cursor={item.price}
                        onMouseEnter={() => setHoveredItemCode(item.code)}
                        onClick={() => setHoveredItemCode(item.code)}
                        className={`group flex w-full items-baseline justify-between gap-4 py-5 text-left transition-opacity ${
                          isSelected ? "opacity-100" : "opacity-75 hover:opacity-100"
                        }`}
                      >
                        <div className="flex items-baseline gap-4 sm:gap-5">
                          <span
                            className={`w-10 shrink-0 font-mono text-xs transition-colors ${
                              isSelected ? "text-[#B8361E]" : "text-[#57534E]"
                            }`}
                          >
                            {item.code}
                          </span>
                          <div>
                            <div className="flex flex-wrap items-baseline gap-3">
                              <h3 className="font-serif text-2xl text-[#111110] transition-transform duration-300 group-hover:translate-x-1 sm:text-[1.85rem]">
                                {item.name}
                              </h3>
                              {item.badge && (
                                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B8361E]">
                                  · {item.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-sm text-[#57534E]">{item.note}</p>
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-sm font-medium text-[#111110]">
                          {item.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Clean Sticky Real Photo Frame */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-black/10 bg-[#FAF7F2]">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#181614]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${activeItem.code}-${previewImage}`}
                    src={previewImage}
                    alt={activeItem.name}
                    initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.08 }}
                    animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
              <div className="flex items-center justify-between border-t border-black/10 px-5 py-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534E]">
                  {activeItem.code} · {activeItem.name}
                </span>
                <span className="shrink-0 font-mono text-xs font-semibold text-[#B8361E]">
                  {activeItem.price}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
