import { MENU_CATEGORIES } from "@/data/site-data";

const items = MENU_CATEGORIES.flatMap((c) => c.items);

/** `word` is what the big lettering says; name, price and note come from the shop's menu. */
const stops = [
  { id: "nasi", code: "N01", word: "nasi lemak", w: 750, h: 643 },
  { id: "karipap", code: "TT02", word: "karipap", w: 562, h: 411 },
  { id: "meesiam", code: "S07", word: "mee siam", w: 809, h: 565 },
  { id: "toast", code: "BF02", word: "toast", w: 464, h: 362 },
  { id: "cendol", code: "TT01", word: "cendol", w: 860, h: 911 },
];

export const DISHES = stops.map((s) => {
  const item = items.find((i) => i.code === s.code);
  if (!item) throw new Error(`No menu item ${s.code}`);
  const teaTime = item.numericPrice === undefined;
  return { ...s, name: item.name, note: item.note, teaTime, price: teaTime ? "2pm to 6pm" : item.price };
});
