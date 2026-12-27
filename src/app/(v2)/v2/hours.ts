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
  if (h >= opens && h < CLOSE) return { open: true, label: h >= CLOSE - 1 ? "Open, closes 10pm soon" : "Open till 10pm" };
  const next = h < opens ? opens : opensAt(o, (now.day + 1) % 7);
  return { open: false, label: h < opens ? `Opens ${next}am today` : `Opens ${next}am tomorrow` };
}

export function teaStatus(now = klNow()) {
  const weekday = now.day >= 1 && now.day <= 5, h = now.min / 60;
  if (weekday && h >= 14 && h < 18) return { on: true, label: "Tea time is on now, till 6pm" };
  if (weekday && h < 14) return { on: false, label: "Tea time starts 2pm today" };
  return { on: false, label: now.day >= 5 || now.day === 0 ? "Tea time is back Monday, 2pm" : "Tea time is back tomorrow, 2pm" };
}
