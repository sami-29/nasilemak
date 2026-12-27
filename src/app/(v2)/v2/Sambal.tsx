"use client";
import { useEffect, useRef, useState } from "react";
import { startSmear, type SmearHandle } from "./engine/smear";
import { prefersStill } from "./useStill";

const SAY = ["Just ask lah.", "Okay, a bit more.", "Eh, slowly.", "You sure ah?", "Where's your rice?"];

export function Sambal() {
  const canvas = useRef<HTMLCanvasElement>(null), h = useRef<SmearHandle | null>(null);
  const [say, setSay] = useState(0);
  useEffect(() => {
    try { h.current = startSmear(canvas.current!, "/v2-media/sambal.webp", prefersStill(), (f) => setSay(f < 0.22 ? 0 : f < 0.45 ? 1 : f < 0.7 ? 2 : f < 1 ? 3 : 4)); } catch (e) { console.error(e); }
    return () => h.current?.destroy();
  }, []);
  return (
    <section className="sambal" aria-labelledby="t-sambal">
      <canvas ref={canvas} data-cursor="Smear" aria-hidden="true" />
      <div className="sambal-copy">
        <h2 id="t-sambal">Need more sambal?<br /><span aria-live="polite">{SAY[say]}</span></h2>
        <p>It&rsquo;s written on the wall at our outlets, and we mean it.</p>
        <div className="row">
          <button className="btn red" type="button" data-cursor="Lagi" onClick={() => h.current?.dollop()}>Lagi sambal</button>
          <button className="btn line" type="button" onClick={() => h.current?.wipe()}>Wipe the plate</button>
        </div>
      </div>
    </section>
  );
}
