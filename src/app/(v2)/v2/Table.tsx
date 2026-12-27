"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { DISHES } from "./dishes";
import { Logo } from "./Logo";

const N = DISHES.length;
const mod = (n: number) => ((n % N) + N) % N;
/** Shortest way round the table from `pos` to stop `i`, between -N/2 and N/2. */
const offset = (i: number, pos: number) => mod(i - pos + N / 2) - N / 2;

export function Table() {
  const [index, setIndex] = useState(0);
  const stops = useRef<(HTMLButtonElement | null)[]>([]);
  const m = useRef({ pos: 0, vel: 0, target: 0, raf: 0, last: 0 });
  const drag = useRef<{ id: number; x: number; pos: number; moved: boolean; lastX: number; lastT: number; v: number } | null>(null);
  const swallowClick = useRef(false);

  const paint = useCallback(() => {
    stops.current.forEach((el, i) => el?.style.setProperty("--o", offset(i, m.current.pos).toFixed(4)));
    setIndex(mod(Math.round(m.current.pos)));
  }, []);

  const settle = useCallback((target: number) => {
    const s = m.current;
    s.target = target;
    cancelAnimationFrame(s.raf);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.pos = target;
      s.vel = 0;
      return paint();
    }
    s.last = performance.now();
    const step = (now: number) => {
      let dt = Math.min(0.05, (now - s.last) / 1000);
      s.last = now;
      // A heavy table on a good bearing: quick to start, one small overshoot.
      for (; dt > 0; dt -= 0.008) {
        const h = Math.min(dt, 0.008);
        s.vel += ((s.target - s.pos) * 70 - s.vel * 13.5) * h;
        s.pos += s.vel * h;
      }
      if (Math.abs(s.target - s.pos) < 0.0008 && Math.abs(s.vel) < 0.004) {
        s.pos = s.target;
        s.vel = 0;
        return paint();
      }
      paint();
      s.raf = requestAnimationFrame(step);
    };
    s.raf = requestAnimationFrame(step);
  }, [paint]);

  const turn = useCallback((by: number) => settle(Math.round(m.current.target) + by), [settle]);

  useEffect(() => {
    const s = m.current;
    return () => cancelAnimationFrame(s.raf);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.dish = DISHES[index].id;
  }, [index]);

  const onDown = (e: PointerEvent) => {
    if (e.button || !e.isPrimary) return;
    swallowClick.current = false;
    drag.current = { id: e.pointerId, x: e.clientX, pos: m.current.pos, moved: false, lastX: e.clientX, lastT: e.timeStamp, v: 0 };
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const stepPx = e.currentTarget.clientWidth * (e.currentTarget.clientWidth < 700 ? 0.7 : 0.42);
    if (!d.moved) {
      if (Math.abs(e.clientX - d.x) < 6) return;
      d.moved = true;
      d.x = e.clientX;
      d.pos = m.current.pos;
      cancelAnimationFrame(m.current.raf);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const dt = Math.max(1, e.timeStamp - d.lastT);
    d.v = 0.6 * d.v + 0.4 * (-(e.clientX - d.lastX) / stepPx / dt) * 1000;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    m.current.pos = d.pos - (e.clientX - d.x) / stepPx;
    paint();
  };
  const onUp = (e: PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    swallowClick.current = true;
    const s = m.current;
    s.vel = e.timeStamp - d.lastT > 80 ? 0 : Math.max(-6, Math.min(6, d.v));
    const from = Math.round(d.pos);
    settle(Math.max(from - 1, Math.min(from + 1, Math.round(s.pos + s.vel * 0.22))));
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    turn(e.key === "ArrowRight" ? 1 : -1);
  };

  const dish = DISHES[index];
  const words = dish.word.split(" ");

  return (
    <section className="one" id="top" aria-label="From the menu" onKeyDown={onKey}>
      <h1 className="sr">nasi lemak shop. Malaysian food at 11 outlets in the Klang Valley and Johor Bahru</h1>

      <div
        className="stage"
        role="group"
        aria-roledescription="carousel"
        aria-label="Dishes"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onClickCapture={(e) => {
          if (swallowClick.current) e.stopPropagation();
          swallowClick.current = false;
        }}
      >
        <p className="word" key={dish.id} aria-hidden="true">
          {words.map((w, k) => (
            <span className="line" key={w}>
              {[...w].map((c, i) => (
                <span className="ch" key={i} style={{ "--i": i + k * words[0].length } as CSSProperties}>{c}</span>
              ))}
            </span>
          ))}
        </p>

        <div className="wheel">
          <div className="top" />
          {DISHES.map((d, i) => (
            <button
              key={d.id}
              ref={(el) => { stops.current[i] = el; }}
              className={`stop ${d.id}`}
              style={{ "--o": offset(i, 0) } as CSSProperties}
              tabIndex={-1}
              aria-hidden={i !== index}
              aria-label={d.name}
              onClick={() => { const o = Math.round(offset(i, m.current.target)); if (o) turn(o); }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/v2-media/${d.id}.webp`} width={d.w} height={d.h} alt={i === index ? d.name : ""} draggable={false} fetchPriority={i === 0 ? "high" : "low"} />
            </button>
          ))}
        </div>
      </div>

      <header className="bar">
        <a href="#top" className="logo"><Logo /></a>
        <nav aria-label="Main">
          <a href="#menu">Menu</a>
          <a href="#outlets">Outlets</a>
        </nav>
      </header>

      <div className="info" aria-live="polite">
        <div key={dish.id} className="swap">
          <h2>{dish.name}</h2>
          <p className="note">{dish.note}</p>
          <p className="price">{dish.teaTime && <span>Weekday tea time</span>}{dish.price}</p>
        </div>
      </div>

      <div className="act">
        <div className="turn">
          <button type="button" onClick={() => turn(-1)} aria-label="Previous dish"><Arrow back /></button>
          <button type="button" onClick={() => turn(1)} aria-label="Next dish"><Arrow /></button>
        </div>
        <a className="cta" href="#outlets">Find your outlet</a>
      </div>
    </section>
  );
}

function Arrow({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={back ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M4 12h15M13 5.5 19.5 12 13 18.5" />
    </svg>
  );
}
