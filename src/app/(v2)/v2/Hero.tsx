"use client";
import { useEffect, useRef, useState } from "react";
import { OUTLETS } from "@/data/site-data";
import { startHero, type HeroHandle, type Pusher } from "./engine/hero";
import { klNow, outletStatus } from "./hours";
import { Logo } from "./Logo";
import { prefersStill } from "./useStill";

/** Real ingredients cut from the shop's photos. x/y are fractions of the hero, w is a share of its width. */
const PIECES = [
  { id: "chicken", w: 0.29, mw: 0.37, x: 0.865, y: 0.27, mx: 0.79, my: 0.645, r: -14 },
  { id: "egg", w: 0.115, mw: 0.23, x: 0.655, y: 0.2, mx: 0.33, my: 0.565, r: 12 },
  { id: "cucumber", w: 0.13, mw: 0.27, x: 0.47, y: 0.86, mx: 0.2, my: 0.685, r: -8 },
  { id: "nut1", w: 0.034, mw: 0.075, x: 0.6, y: 0.33, mx: 0.52, my: 0.61, r: 20 },
  { id: "nut3", w: 0.04, mw: 0.085, x: 0.705, y: 0.36, mx: 0.94, my: 0.73, r: -30 },
  { id: "nut2", w: 0.026, mw: 0.055, x: 0.385, y: 0.93, mx: 0.44, my: 0.7, r: 0 },
  { id: "nut4", w: 0.031, mw: 0.065, x: 0.96, y: 0.6, mx: 0.1, my: 0.52, r: 60 },
];

export function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const table = useRef<HTMLDivElement>(null);
  const engine = useRef<HeroHandle | null>(null);
  const [flat, setFlat] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const now = klNow();
    setOpen(OUTLETS.filter((o) => outletStatus(o, now).open).length);
  }, []);

  useEffect(() => {
    const el = table.current!, still = prefersStill();
    const nodes = [...el.querySelectorAll<HTMLElement>("[data-piece]")];
    type B = { x: number; y: number; vx: number; vy: number; a: number; va: number; r: number; held: boolean };
    let W = 1, H = 1, raf = 0, last = 0, dead = false;
    const bodies: B[] = nodes.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, a: 0, va: 0, r: 1, held: false }));
    const place = () => {
      const oldW = W, oldH = H, b = el.getBoundingClientRect(); W = b.width; H = b.height;
      const small = W < 760;
      nodes.forEach((n, i) => {
        const p = PIECES[i], q = bodies[i], w = small ? p.mw * W : p.w * Math.min(W, H * 1.75);
        n.style.width = `${w}px`;
        if (oldW <= 1) { q.x = (small ? p.mx : p.x) * W; q.y = (small ? p.my : p.y) * H; q.a = p.r; }
        else { q.x *= W / oldW; q.y *= H / oldH; }
        q.r = Math.min(w, n.offsetHeight || w) * 0.46;
      });
      paint();
    };
    const paint = () => nodes.forEach((n, i) => { const q = bodies[i]; n.style.transform = `translate(${q.x}px,${q.y}px) translate(-50%,-50%) rotate(${q.a}deg) scale(${q.held ? 1.06 : 1})`; });
    const tick = (t: number) => {
      raf = 0; const dt = Math.min(0.033, (t - last) / 1000 || 0.016); last = t; let busy = false;
      bodies.forEach((q, i) => {
        if (q.held) { busy = true; return; }
        q.x += q.vx * dt; q.y += q.vy * dt; q.a += q.va * dt;
        const f = Math.exp(-2.3 * dt); q.vx *= f; q.vy *= f; q.va *= f;
        const m = q.r * 0.45;
        if (q.x < m) { q.x = m; q.vx = Math.abs(q.vx) * 0.6; } if (q.x > W - m) { q.x = W - m; q.vx = -Math.abs(q.vx) * 0.6; }
        if (q.y < m) { q.y = m; q.vy = Math.abs(q.vy) * 0.6; } if (q.y > H - m) { q.y = H - m; q.vy = -Math.abs(q.vy) * 0.6; }
        for (let j = i + 1; j < bodies.length; j++) {
          const z = bodies[j], dx = z.x - q.x, dy = z.y - q.y, d = Math.hypot(dx, dy) || 1, min = (q.r + z.r) * 0.86;
          if (d < min) {
            const nx = dx / d, ny = dy / d, over = min - d, mq = q.held ? 0 : (z.r * z.r) / (q.r * q.r + z.r * z.r), mz = z.held ? 0 : 1 - mq;
            q.x -= nx * over * mq; q.y -= ny * over * mq; z.x += nx * over * mz; z.y += ny * over * mz;
            const rv = (z.vx - q.vx) * nx + (z.vy - q.vy) * ny;
            if (rv < 0) { q.vx += rv * nx * mq * 1.5; q.vy += rv * ny * mq * 1.5; z.vx -= rv * nx * mz * 1.5; z.vy -= rv * ny * mz * 1.5; z.va += rv * 0.08; }
          }
        }
        if (Math.hypot(q.vx, q.vy) > 4 || Math.abs(q.va) > 2) busy = true;
      });
      paint(); if (busy) wake();
    };
    const wake = () => { if (!raf && !dead) { if (performance.now() - last > 60) last = performance.now(); raf = requestAnimationFrame(tick); } };

    const offs = nodes.map((n, i) => {
      let gx = 0, gy = 0, px = 0, py = 0, pt = 0; const q = bodies[i];
      const down = (e: PointerEvent) => { n.setPointerCapture(e.pointerId); const b = el.getBoundingClientRect(); gx = e.clientX - b.left - q.x; gy = e.clientY - b.top - q.y; px = e.clientX; py = e.clientY; pt = e.timeStamp; q.held = true; q.vx = q.vy = 0; n.style.zIndex = "9"; wake(); };
      const move = (e: PointerEvent) => {
        if (!q.held) return; const b = el.getBoundingClientRect(), d = Math.max(8, e.timeStamp - pt) / 1000;
        q.x = e.clientX - b.left - gx; q.y = e.clientY - b.top - gy;
        q.vx = q.vx * 0.4 + ((e.clientX - px) / d) * 0.6; q.vy = q.vy * 0.4 + ((e.clientY - py) / d) * 0.6; q.va = q.vx * 0.14;
        px = e.clientX; py = e.clientY; pt = e.timeStamp;
      };
      const up = (e: PointerEvent) => { if (!q.held) return; q.held = false; n.style.zIndex = ""; if (e.timeStamp - pt > 90 || still) { q.vx = q.vy = q.va = 0; } const s = Math.hypot(q.vx, q.vy); if (s > 2600) { q.vx *= 2600 / s; q.vy *= 2600 / s; } wake(); };
      n.addEventListener("pointerdown", down); n.addEventListener("pointermove", move); n.addEventListener("pointerup", up); n.addEventListener("pointercancel", up);
      return () => { n.removeEventListener("pointerdown", down); n.removeEventListener("pointermove", move); n.removeEventListener("pointerup", up); n.removeEventListener("pointercancel", up); };
    });
    const ro = new ResizeObserver(place); ro.observe(el);

    const pushers = (): Pusher[] => bodies.map((q) => ({ x: q.x, y: q.y, r: q.r * 1.12 }));
    const font = getComputedStyle(document.documentElement).getPropertyValue("--f-display").trim();
    const family = font.split(",")[0];
    document.fonts.load(`200px ${family}`, "nasi lemak shop.").catch(() => undefined).then(() => {
      if (dead) return;
      try { engine.current = startHero(canvas.current!, { font: family, atlas: "/v2-media/kerak.webp", mash: "/v2-media/sambal.webp", rice: "/v2-media/rice.webp", still, pushers }); }
      catch (e) { console.error(e); }
      if (!engine.current) setFlat(true); else el.dataset.live = "";
    });
    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); offs.forEach((f) => f()); engine.current?.destroy(); engine.current = null; };
  }, []);

  return (
    <header className="hero" data-flat={flat || undefined}>
      <canvas ref={canvas} aria-hidden="true" />
      <h1 className="hero-word"><span>nasi</span> <span>lemak</span> <span>shop.</span></h1>
      <div className="pieces" ref={table}>
        {PIECES.map((p) => (
          <img key={p.id} data-piece data-cursor="Throw me" src={`/v2-media/${p.id}.webp`} alt="" draggable={false} />
        ))}
      </div>
      <nav className="nav" aria-label="Main">
        <a href="#top" aria-label="nasi lemak shop., back to top"><Logo className="logo" /></a>
        <div className="nav-links"><a href="#menu">Menu</a><a href="#outlets">Outlets</a><a href="#catering">Catering</a></div>
      </nav>
      <div className="hero-foot">
        <p className="hero-line">Rice, sambal and far too much kerak. 11 outlets, from PJ to JB.</p>
        <div className="row">
          <a className="btn yolk" href="#outlets" data-cursor="Jom">Find your outlet</a>
          <button className="btn ghost" type="button" data-cursor="Pour" onClick={() => engine.current?.pour(260)}>More kerak</button>
        </div>
        <p className="hero-open" aria-live="polite">{open === null ? "Open 10am to 10pm daily" : open ? `${open} of 11 outlets open right now` : "Closed for the night. Back at 10am"}</p>
      </div>
    </header>
  );
}
