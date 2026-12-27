"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { MENU_CATEGORIES, type MenuItem } from "@/data/site-data";

/** Lettering, a short line and the photo that goes with each part of the shop's menu. */
const LOOK: Record<string, { word: string; line: string; photo?: { id: string; w: number; h: number } }> = {
  "nasi-lemak": { word: "nasi lemak", line: "Coconut rice, sambal, ikan bilis, peanuts, egg and cucumber come with every plate.", photo: { id: "nasi", w: 750, h: 643 } },
  noodles: { word: "noodles", line: "Hot bowls and fried beehoon, all day.", photo: { id: "meesiam", w: 809, h: 565 } },
  teatime: { word: "tea time", line: "Monday to Friday, 2pm to 6pm, dine-in only. Ask at the counter for prices.", photo: { id: "cendol", w: 860, h: 911 } },
  "light-bites-addons": { word: "toast & extras", line: "Toast, eggs and extra lauk for your plate.", photo: { id: "toast", w: 464, h: 362 } },
  bingsu: { word: "bingsu", line: "Shaved milk ice. Five flavours, one price." },
  drinks: { word: "drinks", line: "Where there are two prices, the first is hot and the second is iced." },
};

const tidy = (item: MenuItem) => ({
  code: item.code,
  name: item.name.replace("Add-On: ", ""),
  note: item.note.replace(/ \(Hot[^)]*\)/, ""),
  price: item.numericPrice === undefined ? null : item.price,
});

export function Menu() {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cat = MENU_CATEGORIES[at];
  const look = LOOK[cat.id];
  const extras = cat.items.filter((i) => i.name.startsWith("Add-On: "));
  const mains = cat.items.filter((i) => !extras.includes(i));

  const onKey = (e: KeyboardEvent) => {
    const n = MENU_CATEGORIES.length;
    const to = { ArrowRight: (at + 1) % n, ArrowLeft: (at + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setAt(to);
    tabs.current[to]?.focus();
  };

  return (
    <section className="menu" id="menu" data-cat={cat.id} aria-labelledby="t-menu">
      <div className="curve">
        <h2 id="t-menu">What&rsquo;s your order?</h2>
        <div className="tabs" role="tablist" aria-label="Menu" onKeyDown={onKey}>
          {MENU_CATEGORIES.map((c, i) => (
            <button
              key={c.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={i === at}
              aria-controls="menu-list"
              tabIndex={i === at ? 0 : -1}
              onClick={() => setAt(i)}
            >
              {LOOK[c.id].word}
            </button>
          ))}
        </div>

        <div className={look.photo ? "panel swap" : "panel wide swap"} id="menu-list" role="tabpanel" aria-labelledby={`tab-${cat.id}`} key={cat.id}>
          <div className="side">
            <p>{look.line}</p>
            {look.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`/v2-media/${look.photo.id}.webp`} width={look.photo.w} height={look.photo.h} alt="" loading="lazy" />
            )}
          </div>
          <div className="lists">
            <List items={mains} />
            {extras.length > 0 && <><h3>Extras for your plate</h3><List items={extras} /></>}
          </div>
        </div>
      </div>
    </section>
  );
}

function List({ items }: { items: MenuItem[] }) {
  return (
    <ul>
      {items.map(tidy).map((i) => (
        <li key={i.code}>
          <span className="dish">{i.name}</span>
          {i.price && <span className="cost">{i.price}</span>}
          <span className="what">{i.note}</span>
        </li>
      ))}
    </ul>
  );
}
