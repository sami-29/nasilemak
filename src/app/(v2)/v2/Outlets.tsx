"use client";
import { useEffect, useState } from "react";
import { OUTLETS } from "@/data/site-data";
import { klNow, outletStatus } from "./hours";

const AREAS = ["All", "Petaling Jaya", "Kuala Lumpur", "Subang & Shah Alam", "Johor Bahru"] as const;

export function Outlets() {
  const [area, setArea] = useState<(typeof AREAS)[number]>("All");
  const [now, setNow] = useState<ReturnType<typeof klNow> | null>(null);
  useEffect(() => { const f = () => setNow(klNow()); f(); const t = setInterval(f, 60e3); return () => clearInterval(t); }, []);
  const list = OUTLETS.filter((o) => area === "All" || o.region === area);
  return (
    <section className="outlets" id="outlets" aria-labelledby="t-outlets">
      <div className="outlets-head">
        <h2 id="t-outlets">Where you at?</h2>
        <p>Open 10am to 10pm, every day. Bandar Utama starts at 9am on Saturday and Sunday. Eight of our outlets are JAKIM halal certified; look for the certificate at the counter.</p>
        <div className="pills" role="group" aria-label="Filter by area">
          {AREAS.map((a) => <button key={a} type="button" aria-pressed={a === area} onClick={() => setArea(a)}>{a}</button>)}
        </div>
      </div>
      <ul className="leaf" key={area}>
        {list.map((o) => {
          const s = now && outletStatus(o, now);
          return (
            <li key={o.id}>
              <div className="strip">
                <h3>{o.name.replace(" (BU4)", "").replace(" (The Square)", "")}{o.isNew && <em>New</em>}</h3>
                <p>{o.address}</p>
                <p className="status" data-open={s ? String(s.open) : undefined}>{s ? s.label : "10am to 10pm"}</p>
                <div className="go">
                  <a href={o.wazeUrl} target="_blank" rel="noreferrer" data-cursor="Drive" aria-label={`Waze to ${o.name}`}>Waze</a>
                  <a href={o.mapsUrl} target="_blank" rel="noreferrer" data-cursor="Map" aria-label={`Google Maps for ${o.name}`}>Maps</a>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="grab">Not leaving the house? <a href="https://food.grab.com/my/en/" target="_blank" rel="noreferrer">Look for us on GrabFood</a>.</p>
    </section>
  );
}
