import React from "react";

const BAND_ITEMS = [
  "JUST EAT LAH!",
  "MARI CUBA TRY",
  "SEDAP IS NOT GOOD ENOUGH",
  "8 OUTLETS JAKIM HALAL",
  "11 OUTLETS · KL, PJ & JB",
  "MAKAN · HAPPY · BALIK",
];

export function MarqueeBand() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-black/15 bg-[#111110] py-4 text-[#FAF7F2]"
    >
      <div className="animate-marquee flex items-center gap-10">
        {[...BAND_ITEMS, ...BAND_ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center gap-10">
            <span className="font-condensed text-xl font-extrabold tracking-[0.18em] uppercase sm:text-2xl">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#E0482A]" />
          </div>
        ))}
      </div>
    </div>
  );
}
