"use client";
import { useState } from "react";
import { MENU_CATEGORIES } from "@/data/site-data";

const DISHES = MENU_CATEGORIES[0].items;

export function Catering() {
  const [pax, setPax] = useState(50), [code, setCode] = useState("N01"), [date, setDate] = useState(""), [place, setPlace] = useState("");
  const dish = DISHES.find((d) => d.code === code)!;
  const set = (n: number) => setPax(Math.min(2000, Math.max(10, Math.round(n) || 10)));
  const text = `Hi nasi lemak shop! I'd like to ask about catering.\n${pax} packs of ${dish.name}\nDate: ${date || "not set yet"}\nPlace: ${place || "not set yet"}`;
  return (
    <section className="catering" id="catering" aria-labelledby="t-cat">
      <h2 id="t-cat">Feed the whole office.</h2>
      <form onSubmit={(e) => { e.preventDefault(); window.open(`https://wa.me/60183992828?text=${encodeURIComponent(text)}`, "_blank", "noopener"); }}>
        <p className="say">
          <span>We need</span>
          <span className="pax"><button type="button" aria-label="10 fewer" onClick={() => set(pax - 10)}>−</button>
            <input type="number" inputMode="numeric" min={10} max={2000} value={pax} aria-label="How many packs" onChange={(e) => setPax(Number(e.target.value))} onBlur={() => set(pax)} />
            <button type="button" aria-label="10 more" onClick={() => set(pax + 10)}>+</button></span>
          <span>packs of</span>
          <select value={code} aria-label="Dish" onChange={(e) => setCode(e.target.value)}>{DISHES.map((d) => <option key={d.code} value={d.code}>{d.name}</option>)}</select>
          <span>on</span>
          <input type="date" value={date} aria-label="Date" onChange={(e) => setDate(e.target.value)} />
          <span>at</span>
          <input type="text" value={place} aria-label="Place" placeholder="office, hall, kampung" onChange={(e) => setPlace(e.target.value)} />
        </p>
        <div className="cat-foot">
          <p>At menu price that&rsquo;s <strong>RM {((dish.numericPrice ?? 0) * pax).toLocaleString("en-MY", { minimumFractionDigits: 2 })}</strong>. The team confirms the real quote on WhatsApp.</p>
          <button className="btn ink" type="submit" data-cursor="Send">Ask on WhatsApp</button>
        </div>
      </form>
    </section>
  );
}
