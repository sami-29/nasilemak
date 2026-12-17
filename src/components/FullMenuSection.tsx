"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Receipt, X, Copy, Check, MessageCircle } from "lucide-react";
import { MENU_CATEGORIES, type MenuItem } from "@/data/site-data";

interface ChitEntry {
  item: MenuItem;
  qty: number;
}

export function FullMenuSection() {
  const [activeCatId, setActiveCatId] = useState(MENU_CATEGORIES[0].id);
  const [hoveredItemCode, setHoveredItemCode] = useState<string | null>(null);
  const [chit, setChit] = useState<Record<string, ChitEntry>>({});
  const [chitOpen, setChitOpen] = useState(false);
  const [extraKerak, setExtraKerak] = useState(true);
  const [extraSambal, setExtraSambal] = useState(true);
  const [copied, setCopied] = useState(false);

  const activeCategory =
    MENU_CATEGORIES.find((c) => c.id === activeCatId) ?? MENU_CATEGORIES[0];

  const activeItem =
    activeCategory.items.find((i) => i.code === hoveredItemCode) ??
    activeCategory.items[0];
  const previewImage = activeItem.image ?? activeCategory.defaultImage;

  const chitEntries = Object.values(chit);
  const totalQty = chitEntries.reduce((sum, e) => sum + e.qty, 0);
  const estimatedTotal = chitEntries.reduce(
    (sum, e) => sum + (e.item.numericPrice ?? 0) * e.qty,
    0
  );

  const addItem = (item: MenuItem) => {
    setChit((prev) => {
      const existing = prev[item.code];
      return {
        ...prev,
        [item.code]: {
          item,
          qty: existing ? existing.qty + 1 : 1,
        },
      };
    });
  };

  const decItem = (code: string) => {
    setChit((prev) => {
      const existing = prev[code];
      if (!existing) return prev;
      if (existing.qty <= 1) {
        const next = { ...prev };
        delete next[code];
        return next;
      }
      return {
        ...prev,
        [code]: { ...existing, qty: existing.qty - 1 },
      };
    });
  };

  const buildOrderText = () => {
    const lines = chitEntries.map(
      (e) => `${e.qty}x ${e.item.code} ${e.item.name} (${e.item.price})`
    );
    const notes: string[] = [];
    if (extraKerak) notes.push("Extra Kerak");
    if (extraSambal) notes.push("Extra Sambal (Free)");
    return [
      "nasi lemak shop. — Group Order Chit",
      "--------------------------------",
      ...lines,
      notes.length ? `Notes: ${notes.join(", ")}` : "",
      estimatedTotal > 0 ? `Est. Total: RM ${estimatedTotal.toFixed(2)}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleCopyChit = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked
    }
  };

  const whatsappChitUrl = `https://wa.me/?text=${encodeURIComponent(
    buildOrderText()
  )}`;

  return (
    <section
      id="menu"
      className="relative border-t border-black/10 bg-[#F3ECE1]/65 py-24 lg:py-32"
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
              THE MENU · CLICK + TO BUILD AN ORDER CHIT
            </p>
            <h2 className="mt-2 font-serif text-4xl leading-none text-[#111110] sm:text-6xl">
              What everyone orders first.
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[#57534E]">
            Codes match our printed kopitiam ledger. Tap{" "}
            <span className="font-mono font-semibold text-[#111110]">+</span> on
            any dish to build a group order chit for your table or office lunch.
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
                <span className="relative z-10 flex items-center gap-1.5">
                  {cat.label}
                  {cat.hoursBadge && (
                    <span
                      className={`text-[9px] ${
                        isActive ? "text-[#E6B86A]" : "text-[#B8361E]"
                      }`}
                    >
                      ({cat.hoursBadge})
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Menu Grid + Video-Alive Sticky Right Frame */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Ledger */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-[#57534E]">
                    {activeCategory.subtitle}
                  </p>
                  {activeCategory.hoursBadge && (
                    <span className="rounded-full bg-[#173326] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#DCE7D7]">
                      {activeCategory.hoursBadge}
                    </span>
                  )}
                </div>

                <div className="divide-y divide-black/12 border-y border-black/12">
                  {activeCategory.items.map((item) => {
                    const isSelected = activeItem.code === item.code;
                    const inChit = chit[item.code]?.qty ?? 0;
                    return (
                      <div
                        key={item.code}
                        data-cursor={item.price}
                        onMouseEnter={() => setHoveredItemCode(item.code)}
                        onClick={() => setHoveredItemCode(item.code)}
                        className={`group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-opacity ${
                          isSelected ? "opacity-100" : "opacity-80 hover:opacity-100"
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
                            <div className="flex flex-wrap items-baseline gap-2.5">
                              <h3 className="font-serif text-2xl text-[#111110] transition-transform duration-300 group-hover:translate-x-1 sm:text-[1.8rem]">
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

                        <div className="flex shrink-0 items-center gap-3">
                          <span className="font-mono text-xs font-medium text-[#111110] sm:text-sm">
                            {item.price}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              addItem(item);
                            }}
                            aria-label={`Add ${item.name} to order chit`}
                            className={`flex h-8 min-w-8 items-center justify-center rounded-full border px-2 font-mono text-xs font-semibold transition-all ${
                              inChit > 0
                                ? "border-[#B8361E] bg-[#B8361E] text-white"
                                : "border-black/20 bg-[#FAF7F2] text-[#111110] hover:border-[#111110] hover:bg-[#111110] hover:text-white"
                            }`}
                          >
                            {inChit > 0 ? `${inChit}×` : <Plus className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Sticky Video-Alive Preview Frame */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-black/10 bg-[#FAF7F2]">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#181614]">
                <AnimatePresence mode="wait">
                  {activeItem.video ? (
                    <motion.video
                      key={`vid-${activeItem.code}`}
                      src={activeItem.video}
                      poster={previewImage}
                      autoPlay
                      muted
                      loop
                      playsInline
                      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                      exit={{ opacity: 0.4 }}
                      transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <motion.img
                      key={`img-${activeItem.code}-${previewImage}`}
                      src={previewImage}
                      alt={activeItem.name}
                      initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.08 }}
                      animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                      exit={{ opacity: 0.4 }}
                      transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
                      className="h-full w-full object-cover"
                    />
                  )}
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

      {/* Floating Kopitiam Thermal Order Chit Button + Serrated Paper Drawer */}
      <AnimatePresence>
        {totalQty > 0 && !chitOpen && (
          <motion.button
            type="button"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            onClick={() => setChitOpen(true)}
            data-cursor="OPEN CHIT"
            className="fixed right-6 bottom-6 z-50 inline-flex items-center gap-3 rounded-full bg-[#111110] px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] shadow-2xl shadow-black/30 transition-transform hover:scale-105"
          >
            <Receipt className="h-4 w-4 text-[#E6B86A]" />
            <span>ORDER CHIT ({totalQty})</span>
            {estimatedTotal > 0 && (
              <span className="rounded-full bg-[#B8361E] px-2.5 py-0.5 text-[10px]">
                RM {estimatedTotal.toFixed(2)}
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {chitOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setChitOpen(false)}
            className="fixed inset-0 z-[60] flex items-end justify-end bg-black/50 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm overflow-hidden rounded-t-xl border border-black/15 bg-[#FCF9F2] font-mono text-[#111110] shadow-2xl"
            >
              {/* Kopitiam Thermal Chit Header */}
              <div className="flex items-center justify-between border-b border-dashed border-black/25 px-5 py-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em]">
                    [NLS] ORDER CHIT
                  </p>
                  <p className="text-[10px] text-[#57534E]">
                    SHARE WITH YOUR TABLE OR OFFICE
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setChitOpen(false)}
                  aria-label="Close order chit"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-black/15 hover:bg-black hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Line Items */}
              <div className="max-h-64 divide-y divide-dashed divide-black/15 overflow-y-auto px-5 py-2">
                {chitEntries.map(({ item, qty }) => (
                  <div
                    key={item.code}
                    className="flex items-center justify-between gap-3 py-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-semibold">
                        {item.code} · {item.name}
                      </p>
                      <p className="text-[10px] text-[#57534E]">{item.price}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => decItem(item.code)}
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-black/20 hover:bg-black hover:text-white"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-4 text-center font-bold">{qty}</span>
                      <button
                        type="button"
                        onClick={() => addItem(item)}
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-black/20 hover:bg-black hover:text-white"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Kopitiam Modifiers */}
              <div className="flex flex-wrap gap-2 border-t border-dashed border-black/25 px-5 py-3 text-[10px]">
                <button
                  type="button"
                  onClick={() => setExtraKerak((v) => !v)}
                  className={`rounded-full px-3 py-1 uppercase tracking-wider transition-colors ${
                    extraKerak
                      ? "bg-[#173326] text-white"
                      : "border border-black/20 text-[#57534E]"
                  }`}
                >
                  {extraKerak ? "✓ " : "+ "}Extra Kerak
                </button>
                <button
                  type="button"
                  onClick={() => setExtraSambal((v) => !v)}
                  className={`rounded-full px-3 py-1 uppercase tracking-wider transition-colors ${
                    extraSambal
                      ? "bg-[#B8361E] text-white"
                      : "border border-black/20 text-[#57534E]"
                  }`}
                >
                  {extraSambal ? "✓ " : "+ "}Extra Sambal (Free)
                </button>
              </div>

              {/* Total + Actions */}
              <div className="border-t border-dashed border-black/25 bg-[#F3ECE1] px-5 py-4">
                {estimatedTotal > 0 && (
                  <div className="mb-3 flex items-center justify-between text-xs font-bold">
                    <span>ESTIMATED TOTAL</span>
                    <span>RM {estimatedTotal.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex gap-2">
                  <a
                    href={whatsappChitUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#2D4F3B] py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#1E3B2B]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp Group
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyChit}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-black/20 bg-white px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#111110] hover:bg-black hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
