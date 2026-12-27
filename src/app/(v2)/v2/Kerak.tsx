"use client";
import { useEffect, useRef, useState } from "react";
import { startPile, type PileHandle } from "./engine/pile";
import { prefersStill } from "./useStill";

export function Kerak() {
  const canvas = useRef<HTMLCanvasElement>(null), pile = useRef<PileHandle | null>(null);
  const [count, setCount] = useState(0);
  useEffect(() => {
    const h = (pile.current = startPile(canvas.current!, { atlas: "/v2-media/kerak.webp", still: prefersStill(), onCount: setCount }));
    return () => h.destroy();
  }, []);
  const hold = useRef(0);
  const stop = () => { clearInterval(hold.current); hold.current = 0; };
  useEffect(() => stop, []);
  return (
    <section className="kerak" aria-labelledby="t-kerak"
      onPointerMove={(e) => { if (e.pointerType === "mouse" && Math.random() < 0.5) pile.current?.pour(e.clientX, 2); }}>
      <div className="kerak-copy">
        <h2 id="t-kerak">This is kerak.</h2>
        <p>The crunchy golden bits that fry up with the chicken. We don&rsquo;t do a pinch. You get a hill of it, right on top of the rice.</p>
        <button className="btn ink" type="button" data-cursor="Hold"
          onPointerDown={() => { stop(); pile.current?.pour(null, 30); hold.current = window.setInterval(() => pile.current?.pour(null, 22), 90); }}
          onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
          onClick={(e) => { if (e.detail === 0) pile.current?.pour(null, 120); }}>
          Hold to pour
        </button>
        <p className="kerak-count" aria-live="off">{count > 0 ? `${count.toLocaleString("en-MY")} crumbs poured. Still not enough.` : "Go on."}</p>
      </div>
      <canvas ref={canvas} aria-hidden="true" />
    </section>
  );
}
