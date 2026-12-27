"use client";

import { useState, type FormEvent } from "react";
import { MENU_CATEGORIES } from "@/data/site-data";

const PACKS = MENU_CATEGORIES[0].items;
const MIN = 10, MAX = 2000, SHOWN = 24;

export function Catering() {
  const [pax, setPax] = useState(50);
  const [code, setCode] = useState("N01");
  const [date, setDate] = useState("");
  const [place, setPlace] = useState("");
  const pack = PACKS.find((d) => d.code === code)!;
  const set = (n: number) => setPax(Math.min(MAX, Math.max(MIN, Math.round(n) || MIN)));

  const send = (e: FormEvent) => {
    e.preventDefault();
    const text = `Hi nasi lemak shop! I'd like to ask about catering.\n${pax} packs of ${pack.name}\nDate: ${date || "not set yet"}\nPlace: ${place || "not set yet"}`;
    window.open(`https://wa.me/60183992828?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <section className="catering curve" id="catering" aria-labelledby="t-catering">
      <h2 id="t-catering">Feeding a crowd?</h2>
      <form onSubmit={send}>
        <p className="say">
          <span>We need</span>
          <span className="pax">
            <button type="button" aria-label="10 fewer packs" onClick={() => set(pax - 10)}>&minus;</button>
            <input type="number" inputMode="numeric" min={MIN} max={MAX} value={pax || ""} aria-label="How many packs" onChange={(e) => setPax(Math.min(MAX, Number(e.target.value)))} onBlur={() => set(pax)} />
            <button type="button" aria-label="10 more packs" onClick={() => set(pax + 10)}>+</button>
          </span>
          <span>packs of</span>
          <select value={code} aria-label="Dish" onChange={(e) => setCode(e.target.value)}>
            {PACKS.map((d) => <option key={d.code} value={d.code}>{d.name}</option>)}
          </select>
          <span className="pair">on <input type="date" value={date} aria-label="Date" onChange={(e) => setDate(e.target.value)} /></span>
          <span className="pair">at <input type="text" value={place} aria-label="Place" placeholder="our office" onChange={(e) => setPlace(e.target.value)} /></span>
        </p>
        <div className="ask">
          <p aria-live="polite"><strong>RM {((pack.numericPrice ?? 0) * pax).toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong> at menu price. The team confirms the real quote on WhatsApp.</p>
          <button className="cta" type="submit">Ask on WhatsApp</button>
        </div>
      </form>
      {/* One plate for every ten packs. */}
      <div className="plates" aria-hidden="true">
        {Array.from({ length: Math.min(SHOWN, Math.max(1, Math.round(pax / 10))) }, (_, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src="/v2-media/nasi.webp" width={750} height={643} alt="" loading="lazy" />
        ))}
      </div>
    </section>
  );
}
