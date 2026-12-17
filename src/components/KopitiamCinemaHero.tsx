"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, ShieldCheck, Menu } from "lucide-react";
import { NLSLogo } from "./NLSLogo";

type TimeModeId = "breakfast" | "allday" | "teatime";

interface TimeMode {
  id: TimeModeId;
  label: string;
  headline: string;
  subline: string;
  image: string;
  meta: string;
}

const TIME_MODES: TimeMode[] = [
  {
    id: "breakfast",
    label: "09:00 BREAKFAST",
    headline: "RISE & SAMBAL.",
    subline: "Bandar Utama opens at 9AM on weekends for morning nasi lemak and kopi.",
    image: "/media/hero-breakfast.jpg",
    meta: "SAT & SUN · BU4 FLAGSHIP",
  },
  {
    id: "allday",
    label: "ALL-DAY",
    headline: "JUST EAT LAH!",
    subline:
      "Double-steamed coconut rice, crispy Ayam Goreng Berempah, crunchy kerak, and free sambal refills.",
    image: "/media/hero-allday.jpg",
    meta: "11 OUTLETS · KL, PJ & JB",
  },
  {
    id: "teatime",
    label: "14:00 TEA TIME",
    headline: "WORK CAN WAIT.",
    subline:
      "Weekday tea time runs Mon to Fri, 2 to 6PM with karipap, Fajar Rojak, and Makan Time Cendol.",
    image: "/media/hero-teatime.jpg",
    meta: "MON–FRI · 2PM TO 6PM",
  },
];

const FILM_SCENES = [
  {
    id: "scene-1",
    index: "01",
    title: "AYAM GORENG BEREMPAH",
    caption: "Crisp spiced chicken leg, coconut rice, and crunchy kerak.",
    video: "/media/video/v-allday.mp4",
  },
  {
    id: "scene-2",
    index: "02",
    title: "MAKAN TIME CENDOL",
    caption: "Fresh green pandan jelly pressed into ice with real gula melaka.",
    video: "/media/video/v-teatime.mp4",
  },
  {
    id: "scene-3",
    index: "03",
    title: "BANDAR UTAMA TO JB",
    caption: "Eleven outlets across Klang Valley and Johor Bahru.",
    video: "/media/video/v-breakfast.mp4",
  },
];

const NAV_LINKS = [
  { label: "STORY", href: "#story" },
  { label: "MENU", href: "#menu" },
  { label: "OUTLETS (11)", href: "#outlets" },
  { label: "ORDER", href: "#order" },
  { label: "CATERING", href: "#catering" },
];

const INTRO_WORDS = ["MAKAN.", "HAPPY.", "BALIK."];
const AUTO_CYCLE_MS = 6500;

export function KopitiamCinemaHero() {
  const [introDone, setIntroDone] = useState(false);
  const [introWordIdx, setIntroWordIdx] = useState(0);
  const [modeIdx, setModeIdx] = useState(1); // start on ALL-DAY
  const [paused, setPaused] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);
  const [filmSceneIdx, setFilmSceneIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  const activeMode = TIME_MODES[modeIdx];
  const activeScene = FILM_SCENES[filmSceneIdx];

  // Crisp 0.95s 3-beat cinema shutter intro
  useEffect(() => {
    const t1 = setTimeout(() => setIntroWordIdx(1), 260);
    const t2 = setTimeout(() => setIntroWordIdx(2), 520);
    const t3 = setTimeout(() => setIntroDone(true), 920);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > window.innerHeight * 0.72);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (paused || reelOpen) return;
    const timer = setInterval(() => {
      setModeIdx((prev) => (prev + 1) % TIME_MODES.length);
    }, AUTO_CYCLE_MS);
    return () => clearInterval(timer);
  }, [paused, reelOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setReelOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* 0. Crisp 3-Beat Cinema Shutter Intro (0.92s) */}
      <AnimatePresence>
        {!introDone && (
          <motion.div
            initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.72, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#111110] text-[#FAF7F2]"
          >
            <NLSLogo size="md" inverted />
            <div className="mt-6 h-10 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={INTRO_WORDS[introWordIdx]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="font-condensed text-3xl font-extrabold tracking-[0.16em] text-[#E0482A] uppercase"
                >
                  {INTRO_WORDS[introWordIdx]}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll-Aware Floating Sticky Header */}
      <AnimatePresence>
        {scrolledPastHero && (
          <motion.header
            initial={{ y: -72, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -72, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 left-0 z-40 border-b border-black/10 bg-[#FAF7F2]/92 backdrop-blur-md"
          >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-12">
              <a href="#top" aria-label="nasi lemak shop.">
                <NLSLogo size="sm" />
              </a>
              <nav className="hidden items-center gap-8 font-mono text-[11px] uppercase tracking-[0.2em] text-[#111110]/80 md:flex">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="transition-colors hover:text-[#B8361E]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <a
                href="#outlets"
                data-cursor="11 OUTLETS"
                className="rounded-full bg-[#111110] px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#B8361E]"
              >
                Find Outlet
              </a>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      <section
        id="top"
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#141311]"
      >
        {/* Real Outpainted 16:9 Photography with Smooth Slow Drift */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMode.id}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 6.5, ease: "linear" },
            }}
            className="absolute inset-0"
          >
            <img
              src={activeMode.image}
              alt={activeMode.headline}
              className="h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-black/80" />
          </motion.div>
        </AnimatePresence>

        {/* Top Architectural Header */}
        <header className="relative z-30 mx-auto w-full max-w-7xl px-6 pt-6 lg:px-12">
          <div className="flex items-center justify-between border-b border-white/20 pb-5">
            <a href="#top" aria-label="nasi lemak shop.">
              <NLSLogo size="sm" inverted />
            </a>

            <nav className="hidden items-center gap-8 font-mono text-[11px] uppercase tracking-[0.2em] text-white/90 md:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-opacity hover:opacity-60"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <div className="hidden items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-md sm:inline-flex">
                <ShieldCheck className="h-3.5 w-3.5 text-[#9CE8B6]" />
                <span>8 JAKIM HALAL</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md md:hidden"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-x-0 top-[82px] z-40 border-b border-white/15 bg-[#141311]/95 px-6 py-7 backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-condensed text-3xl font-bold tracking-wide text-white uppercase"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Unobstructed Editorial Composition */}
        <div className="relative z-20 mx-auto w-full max-w-7xl px-6 pt-24 pb-8 lg:px-12 lg:pb-12">
          <AnimatePresence mode="wait">
            <motion.p
              key={activeMode.meta}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white/85"
            >
              {activeMode.meta}
            </motion.p>
          </AnimatePresence>

          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.h1
                key={activeMode.headline}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-85%", opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="font-condensed text-[clamp(4.2rem,13vw,11.2rem)] leading-[0.86] font-extrabold tracking-[-0.025em] text-white uppercase drop-shadow-[0_12px_32px_rgba(0,0,0,0.35)]"
              >
                {activeMode.headline}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* Bottom Controls Row */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="mt-7 flex flex-col gap-5 border-t border-white/20 pt-5 lg:flex-row lg:items-center lg:justify-between"
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={activeMode.subline}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="max-w-md text-sm leading-relaxed text-white/90"
              >
                {activeMode.subline}
              </motion.p>
            </AnimatePresence>

            {/* Sleek Frosted Time-of-Day Switcher with Progress Line */}
            <div className="inline-flex w-fit items-center rounded-full border border-white/25 bg-black/35 p-1 backdrop-blur-xl">
              {TIME_MODES.map((m, idx) => {
                const isActive = idx === modeIdx;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setModeIdx(idx)}
                    data-cursor="SWITCH"
                    className={`relative overflow-hidden rounded-full px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors sm:px-4 sm:text-[11px] ${
                      isActive ? "text-[#111110]" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="heroTimePill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#FAF7F2]"
                      />
                    )}
                    <span className="relative z-10">{m.label}</span>
                    {isActive && !paused && !reelOpen && (
                      <motion.span
                        key={`progress-${m.id}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: AUTO_CYCLE_MS / 1000, ease: "linear" }}
                        style={{ transformOrigin: "left" }}
                        className="absolute right-3 bottom-0.5 left-3 z-20 h-[2px] rounded-full bg-[#B8361E]/80"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Live Moving Mini-Video Pill Button */}
            <button
              type="button"
              onClick={() => {
                setFilmSceneIdx(0);
                setReelOpen(true);
              }}
              data-cursor="▶ WATCH"
              className="group inline-flex w-fit items-center gap-3 rounded-full border border-white/25 bg-[#FAF7F2] py-1.5 pr-5 pl-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#111110] transition-transform duration-300 hover:scale-[1.03] hover:bg-white"
            >
              <span className="relative h-9 w-12 overflow-hidden rounded-full bg-black">
                <video
                  src="/media/video/v-allday.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                  <Play className="h-3 w-3 fill-current text-white" />
                </span>
              </span>
              <span>WATCH REEL</span>
            </button>
          </div>
        </div>

        {/* 3-Scene Kinetic Real Reel Modal (Native Sharp 4:5 Framing) */}
        <AnimatePresence>
          {reelOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setReelOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0B0A]/92 p-5 backdrop-blur-xl sm:p-8"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="grid w-full max-w-3xl grid-cols-1 items-center gap-6 rounded-2xl border border-white/15 bg-[#141311] p-5 text-[#FAF7F2] shadow-2xl sm:grid-cols-12 sm:p-7"
              >
                {/* Sharp Native 4:5 Video Stage */}
                <div className="relative overflow-hidden rounded-xl bg-black sm:col-span-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScene.id}
                      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                      exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
                      transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                    >
                      <video
                        src={activeScene.video}
                        autoPlay
                        muted
                        playsInline
                        onEnded={() =>
                          setFilmSceneIdx((i) => (i + 1) % FILM_SCENES.length)
                        }
                        className="aspect-[4/5] w-full object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Right Kinetic Scene Switcher */}
                <div className="flex h-full flex-col justify-between sm:col-span-6">
                  <div className="flex items-start justify-between">
                    <NLSLogo size="sm" inverted />
                    <button
                      type="button"
                      onClick={() => setReelOpen(false)}
                      aria-label="Close reel"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white hover:text-black"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="my-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E0482A]">
                      CLIP {activeScene.index} / 03
                    </p>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeScene.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.3 }}
                      >
                        <h3 className="mt-2 font-condensed text-4xl leading-[0.95] font-extrabold tracking-tight uppercase">
                          {activeScene.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/75">
                          {activeScene.caption}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Scene Selector List */}
                  <div className="divide-y divide-white/12 border-t border-white/12">
                    {FILM_SCENES.map((scene, idx) => {
                      const active = idx === filmSceneIdx;
                      return (
                        <button
                          key={scene.id}
                          type="button"
                          onClick={() => setFilmSceneIdx(idx)}
                          className={`flex w-full items-center justify-between py-3 text-left font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                            active ? "text-white" : "text-white/45 hover:text-white/80"
                          }`}
                        >
                          <span>
                            {scene.index} · {scene.title}
                          </span>
                          {active && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#E0482A]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
}
