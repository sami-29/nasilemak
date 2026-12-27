"use client";
import { useEffect, useRef, useState } from "react";
import { MENU_CATEGORIES } from "@/data/site-data";
import { teaStatus } from "./hours";
import { useTray } from "./Tray";

/** Only dishes we have a real photo of. Everything else shows no picture rather than the wrong one. */
const PHOTO: Record<string, string> = { N01: "lemak", S07: "meesiam", S05: "curry", S08: "currymee", TT01: "cendol", TT02: "karipap", TT03: "rojak", BF01: "kaya", BF02: "peanut", A04: "curry", A01: "chicken", B13: "calamansi", B16: "bandung" };
const LEAD: Record<string, string | null> = { "nasi-lemak": "lemak", noodles: "meesiam", teatime: "cendol", "light-bites-addons": "peanut", bingsu: null, drinks: "bandung" };
const LINE: Record<string, string> = {
  "nasi-lemak": "Rice, sambal, ikan bilis, peanuts, egg and cucumber on every plate. You pick what goes beside it.",
  noodles: "For the days you don't feel like rice. It happens.",
  teatime: "Monday to Friday, 2pm to 6pm, dine-in only. The cendol is made with Makan Time.",
  "light-bites-addons": "Toast, eggs, and extra lauk for people who planned badly.",
  bingsu: "Shaved ice for a very hot country.",
  drinks: "First price is hot, second is iced.",
};

export function Menu() {
  const [cat, setCat] = useState(0), [dish, setDish] = useState<string | null>(null), [tea, setTea] = useState<string | null>(null);
  const { tray, add } = useTray();
  const tabs = useRef<HTMLDivElement>(null);
  const c = MENU_CATEGORIES[cat];
  const photo = dish ?? LEAD[c.id];
  useEffect(() => setTea(teaStatus().label), []);
  const pick = (i: number, focus = false) => {
    setCat(i); setDish(null);
    const b = tabs.current?.children[i] as HTMLElement | undefined;
    b?.parentElement?.scrollTo({ left: b.offsetLeft - 20, behavior: "smooth" });
    if (focus) b?.focus({ preventScroll: true });
  };
  return (
    <section className="menu" id="menu" data-cat={c.id} aria-labelledby="t-menu">
      <div className="menu-head">
        <h2 id="t-menu">Eat what?</h2>
        <div className="tabs" role="tablist" aria-label="Menu sections" ref={tabs}
          onKeyDown={(e) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { e.preventDefault(); pick((cat + d + MENU_CATEGORIES.length) % MENU_CATEGORIES.length, true); } }}>
          {MENU_CATEGORIES.map((m, i) => (
            <button key={m.id} role="tab" type="button" id={`tab-${m.id}`} aria-selected={i === cat} aria-controls="menu-panel" tabIndex={i === cat ? 0 : -1} onClick={() => pick(i)}>{m.label}</button>
          ))}
        </div>
      </div>
      <div className="menu-body" id="menu-panel" role="tabpanel" aria-labelledby={`tab-${c.id}`}>
        <div className="menu-list">
          <p className="menu-line">{LINE[c.id]}{c.id === "teatime" && tea ? <strong> {tea}.</strong> : null}</p>
          <ul key={c.id}>
            {c.items.map((it) => {
              const n = tray[it.code] ?? 0, p = PHOTO[it.code];
              const show = () => setDish(p ?? null);
              return (
                <li key={it.code} data-on={n || undefined} onPointerEnter={show} onFocus={show}>
                  <h3>{it.name.replace("Add-On: ", "Extra ")}</h3>
                  <span className="price">{it.numericPrice === undefined ? "Ask in store" : it.price}</span>
                  <button type="button" data-cursor="Add" onClick={() => { add(it.code, 1); show(); }} aria-label={`Add ${it.name} to your tray${n ? `, ${n} so far` : ""}`}>{n || "+"}</button>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="dish" aria-hidden="true">
          {photo ? <img key={photo} src={`/v2-media/${photo}.webp`} alt="" data-photo={photo} /> : <p key="none">No photo yet. Trust us.</p>}
        </div>
      </div>
    </section>
  );
}
