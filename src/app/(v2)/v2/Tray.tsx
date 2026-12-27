"use client";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { MENU_CATEGORIES } from "@/data/site-data";

const PRICES = new Map(MENU_CATEGORIES.flatMap((c) => c.items.map((i) => [i.code, i] as const)));
type Tray = Record<string, number>;
const Ctx = createContext<{ tray: Tray; add: (code: string, by: number) => void }>({ tray: {}, add: () => {} });
export const useTray = () => useContext(Ctx);

export function TrayProvider({ children }: { children: React.ReactNode }) {
  const [tray, setTray] = useState<Tray>({});
  const value = useMemo(() => ({
    tray,
    add: (code: string, by: number) => setTray((t) => {
      const next = { ...t, [code]: Math.max(0, (t[code] ?? 0) + by) };
      if (!next[code]) delete next[code];
      return next;
    }),
  }), [tray]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function TrayBar() {
  const { tray, add } = useTray();
  const [open, setOpen] = useState(false), [copied, setCopied] = useState(false), [away, setAway] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const lines = Object.entries(tray).map(([code, n]) => ({ item: PRICES.get(code)!, n }));
  const count = lines.reduce((s, l) => s + l.n, 0);
  const total = lines.reduce((s, l) => s + (l.item.numericPrice ?? 0) * l.n, 0);
  const unpriced = lines.some((l) => l.item.numericPrice === undefined);
  const text = `Makan order, nasi lemak shop.\n${lines.map((l) => `${l.n} x ${l.item.name} (${l.item.code})`).join("\n")}\nAbout RM ${total.toFixed(2)}${unpriced ? " plus tea time items" : ""}`;
  useEffect(() => { if (!count) setOpen(false); }, [count]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [open]);
  // Out of the way of the map links and the catering form: those sections own the screen while they're on it.
  useEffect(() => {
    const seen = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setAway(seen.size > 0); if (seen.size) setOpen(false);
    });
    document.querySelectorAll("#outlets, #catering").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  const less = (code: string, n: number) => {
    add(code, -1);
    if (n > 1) return; // the row is about to go, so move focus somewhere that stays
    if (lines.length > 1) toggle.current?.focus();
    else document.querySelector<HTMLElement>('#menu [role="tab"][aria-selected="true"]')?.focus({ preventScroll: true });
  };
  if (!count || away) return null;
  return (
    <aside className="tray" aria-label="Your group order">
      {open && (
        <div className="tray-list" id="tray-list">
          <ul>{lines.map(({ item, n }) => (
            <li key={item.code}><span>{item.name}</span>
              <span className="qty"><button type="button" onClick={() => less(item.code, n)} aria-label={`Remove one ${item.name}`}>−</button><b>{n}</b><button type="button" onClick={() => add(item.code, 1)} aria-label={`Add one ${item.name}`}>+</button></span></li>
          ))}</ul>
          <p>For sorting out who wants what. It doesn&rsquo;t place an order.{unpriced ? " Tea time items aren't in the total." : ""}</p>
          <div className="row">
            <a className="btn yolk" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">Send on WhatsApp</a>
            <button className="btn ghost" type="button" onClick={async () => { try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { setCopied(false); } }}>{copied ? "Copied" : "Copy list"}</button>
          </div>
        </div>
      )}
      <button ref={toggle} type="button" className="tray-bar" aria-expanded={open} aria-controls="tray-list" onClick={() => setOpen(!open)}>
        <b key={count}>{count}</b><span aria-live="polite">{count === 1 ? "dish" : "dishes"} on the tray</span><strong>RM {total.toFixed(2)}</strong><em>{open ? "Close" : "Open"}</em>
      </button>
    </aside>
  );
}
