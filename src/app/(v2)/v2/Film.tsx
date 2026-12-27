"use client";
import { useEffect, useRef, useState } from "react";
import { prefersStill } from "./useStill";

export function Film() {
  const v = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const el = v.current!, still = prefersStill(); let byHand = false;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!still && !byHand) el.play().catch(() => undefined); } else el.pause(); }, { threshold: 0.35 });
    io.observe(el);
    const on = () => setPaused(el.paused);
    const click = () => { byHand = !el.paused; };
    el.addEventListener("play", on); el.addEventListener("pause", on); el.parentElement!.addEventListener("click", click, true);
    return () => { io.disconnect(); el.removeEventListener("play", on); el.removeEventListener("pause", on); };
  }, []);
  return (
    <section className="film" aria-labelledby="t-film">
      <h2 id="t-film"><span>Makan.</span><span>Happy.</span><span>Balik.</span></h2>
      <button type="button" className="film-frame" data-cursor={paused ? "Play" : "Pause"} aria-label={paused ? "Play the film" : "Pause the film"}
        onClick={() => { const el = v.current!; if (el.paused) el.play(); else el.pause(); }}>
        <video ref={v} src="/v2-media/table.mp4" poster="/v2-media/table.webp" muted loop playsInline preload="none" />
      </button>
      <p>One table at our place, filmed from above. Come hungry and order too much.</p>
    </section>
  );
}
