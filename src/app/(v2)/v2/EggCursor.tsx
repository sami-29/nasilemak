"use client";
import { useEffect, useRef } from "react";

/** Half an egg that follows the mouse. The yolk swells to say what a click does. */
export function EggCursor() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const n = el.current!, label = n.querySelector("b")!, root = document.documentElement;
    let x = 0, y = 0, cx = 0, cy = 0, vx = 0, vy = 0, raf = 0, shown = false;
    const tick = () => {
      vx = (vx + (x - cx) * 0.32) * 0.56; vy = (vy + (y - cy) * 0.32) * 0.56; cx += vx; cy += vy;
      const s = Math.min(0.35, Math.hypot(vx, vy) / 90), a = Math.atan2(vy, vx);
      n.style.transform = `translate(${cx}px,${cy}px) rotate(${a}rad) scale(${1 + s},${1 - s * 0.6}) rotate(${-a}rad)`;
      raf = Math.abs(vx) + Math.abs(vy) + Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY;
      if (!shown) { shown = true; cx = x; cy = y; root.classList.add("egg-on"); }
      const t = e.target as Element;
      const say = t.closest?.<HTMLElement>("[data-cursor]"), field = t.closest?.("input,select"), link = t.closest?.("a,button");
      n.dataset.s = field ? "off" : say ? "say" : link ? "link" : "";
      if (say) label.textContent = say.dataset.cursor!;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const press = (e: Event) => { n.toggleAttribute("data-down", e.type === "pointerdown"); };
    const gone = () => { shown = false; root.classList.remove("egg-on"); };
    addEventListener("pointermove", move, { passive: true }); addEventListener("pointerdown", press); addEventListener("pointerup", press); root.addEventListener("pointerleave", gone);
    return () => { cancelAnimationFrame(raf); gone(); removeEventListener("pointermove", move); removeEventListener("pointerdown", press); removeEventListener("pointerup", press); root.removeEventListener("pointerleave", gone); };
  }, []);
  return <div ref={el} className="egg" aria-hidden="true"><i><b /></i></div>;
}
