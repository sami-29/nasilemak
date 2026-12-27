import type { Outlet } from "@/data/site-data";

/** Malaysia has no daylight saving, so KL wall time is always UTC+8. */
export function klNow(at = new Date()) {
  const d = new Date(at.getTime() + 8 * 3600e3);
  return { day: d.getUTCDay(), min: d.getUTCHours() * 60 + d.getUTCMinutes() };
}

const opensAt = (o: Pick<Outlet, "id">, day: number) => (o.id === "bu4" && (day === 0 || day === 6) ? 9 : 10);
const CLOSE = 22;

export function outletStatus(o: Pick<Outlet, "id">, now = klNow()) {
  const h = now.min / 60, opens = opensAt(o, now.day);
  if (h >= opens && h < CLOSE) return { open: true, label: h >= CLOSE - 1 ? "Closes at 10pm" : "Open till 10pm" };
  const next = h < opens ? opens : opensAt(o, (now.day + 1) % 7);
  return { open: false, label: h < opens ? `Opens ${next}am today` : `Opens ${next}am tomorrow` };
}

