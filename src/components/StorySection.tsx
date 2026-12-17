"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { REVIEWS } from "@/data/site-data";

export function StorySection() {
  const storyRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start end", "end start"],
  });

  const photoSlowY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const photoFastY = useTransform(scrollYProgress, [0, 1], [-16, 20]);

  return (
    <section
      id="story"
      ref={storyRef}
      className="mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-36"
    >
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B8361E]">
            SIMPLE COMFORT FOOD IN A SIMPLE SPACE
          </p>
          <h2 className="mt-4 font-condensed text-5xl leading-[0.9] font-extrabold tracking-tight text-[#111110] uppercase sm:text-7xl">
            SEDAP IS NOT GOOD ENOUGH.
          </h2>
          <p className="mt-7 max-w-lg text-base leading-relaxed text-[#57534E]">
            Founded by Colin Soh in Bandar Utama in 2023. Eleven outlets later,
            the whole team still trains every Monday. Good food gets a smile;
            real hospitality brings people back.
          </p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#57534E]">
            We spent an extra RM68,000 just to keep kitchen consistency tight
            across branches, and fry Ayam Goreng Berempah in small batches all
            day so every plate lands hot and crisp.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-black/12 pt-7">
            <div>
              <p className="font-condensed text-3xl font-bold text-[#111110] sm:text-4xl">
                11
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E]">
                KL, PJ & JB Outlets
              </p>
            </div>
            <div>
              <p className="font-condensed text-3xl font-bold text-[#2D4F3B] sm:text-4xl">
                8 / 11
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E]">
                JAKIM Halal Certified
              </p>
            </div>
            <div>
              <p className="font-condensed text-3xl font-bold text-[#111110] sm:text-4xl">
                4.5★
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#57534E]">
                2,000+ BU4 Reviews
              </p>
            </div>
          </div>
        </motion.div>

        {/* Crisp Asymmetric Real Photo Diptych */}
        <div className="grid grid-cols-12 items-center gap-4 lg:col-span-6">
          <motion.div
            style={{ y: photoSlowY }}
            className="col-span-7 overflow-hidden rounded-xl border border-black/10 bg-[#EFEAE1]"
          >
            <img
              src="/media/real-nasi-lemak-plate.jpg"
              alt="Real plate of Nasi Lemak Ayam Goreng Berempah"
              className="aspect-[4/5] h-full w-full object-cover"
            />
          </motion.div>
          <motion.div
            style={{ y: photoFastY }}
            className="col-span-5 overflow-hidden rounded-xl border border-black/10 bg-[#111]"
          >
            <img
              src="/media/real-signboard.jpg"
              alt="Real nasi lemak shop. illuminated signboard"
              className="aspect-square h-full w-full object-cover"
            />
          </motion.div>
        </div>
      </div>

      {/* Borderless Editorial Pull-Quote Strip */}
      <div className="mt-24 grid grid-cols-1 divide-y divide-black/12 border-y border-black/12 md:grid-cols-3 md:divide-x md:divide-y-0">
        {REVIEWS.map((review, idx) => (
          <motion.article
            key={review.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between py-8 md:px-8 md:first:pl-0 md:last:pr-0"
          >
            <p className="font-serif text-xl leading-snug text-[#111110]">
              “{review.quote}”
            </p>
            <div className="mt-6 flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-[#111110]">
                {review.author}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#57534E]">
                {review.source}
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
