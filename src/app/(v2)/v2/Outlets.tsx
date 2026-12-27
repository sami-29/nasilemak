"use client";

import { useEffect, useState } from "react";
import { OUTLETS } from "@/data/site-data";
import { klNow, outletStatus } from "./hours";

const AREAS = ["All", "Petaling Jaya", "Kuala Lumpur", "Subang & Shah Alam", "Johor Bahru"] as const;

export function Outlets() {
  const [area, setArea] = useState<(typeof AREAS)[number]>("All");
  const [now, setNow] = useState<ReturnType<typeof klNow> | null>(null);
  useEffect(() => {
    const tick = () => setNow(klNow());
    tick();
    const t = setInterval(tick, 60e3);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="outlets curve" id="outlets" aria-labelledby="t-outlets">
      <h2 id="t-outlets">Which one&rsquo;s near you?</h2>
      <p className="lead">Open 10am to 10pm every day. Bandar Utama opens at 9am on Saturday and Sunday. Eight of the 11 outlets are JAKIM halal certified, so look for the certificate at the counter.</p>
      <div className="areas" role="group" aria-label="Filter by area">
        {AREAS.map((a) => (
          <button key={a} type="button" aria-pressed={a === area} onClick={() => setArea(a)}>{a}</button>
        ))}
      </div>
      <ul className="places">
        {OUTLETS.filter((o) => area === "All" || o.region === area).map((o) => {
          const s = now && outletStatus(o, now);
          const name = o.name.replace(/ \(.*\)/, "");
          return (
            <li key={o.id}>
              <h3>{name}{o.isNew && <em>New</em>}</h3>
              <p className="where">{o.address}</p>
              <p className="status" data-open={s ? s.open : undefined}>{s ? s.label : "10am to 10pm"}</p>
              <p className="go">
                <a href={o.wazeUrl} target="_blank" rel="noreferrer" aria-label={`Waze to ${name}`}>Waze</a>
                <a href={o.mapsUrl} target="_blank" rel="noreferrer" aria-label={`Google Maps to ${name}`}>Maps</a>
              </p>
            </li>
          );
        })}
      </ul>
      <p className="grab">Staying in? <a href="https://food.grab.com/my/en/" target="_blank" rel="noreferrer">Search for us on GrabFood</a></p>
    </section>
  );
}
