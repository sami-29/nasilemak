---
name: nasi lemak shop. (V2)
description: Look of V2 only (route /v2). V1 at / has its own look and is not covered here.
colors:
  bandung: "#f8a3bb"
  bandung-table: "#fdcbd8"
  bandung-ink: "#6e0c28"
  butter: "#ffcf3f"
  butter-table: "#ffe48c"
  enamel-ink: "#1b3490"
  pandan: "#9ed27c"
  pandan-table: "#c6e8ad"
  pandan-ink: "#123d27"
  tile: "#7fd3cb"
  tile-table: "#b5e8e2"
  tile-ink: "#0c3c49"
  coconut: "#ffeccd"
  coconut-ink: "#17512c"
  rice: "#fffaf3"
  mango: "#ffb648"
  mango-table: "#ffd592"
  mango-ink: "#5a1c06"
typography:
  display:
    fontFamily: "Gasoek One, sans-serif"
    fontWeight: 400
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
---

# One plate, big colour

One whole dish or drink on a flat, bright ground. The page takes its colour from the food.

## Rules

- **Food:** cut-outs of whole, plated dishes from the shop's own photos, sharp at the size shown. No loose ingredients, smears, drips or extreme close-ups: the owner rejected those. No drawn or generated food. A dish without a good photo gets colour and type only.
- **Colour:** each screen or section sets three values, `--bg`, `--table` (a lighter tint) and `--ink` (a deep partner). Text, buttons, lines and shadows all come from those three. White is used only for text on an `--ink` fill.
- **Table curve:** the hero's turning table is one big circle, and every section below rises with the same curved top edge.
- **Type:** Gasoek One, lowercase for dish names and the shouted lines, sentence case for headings. Below about 22px it fills in, so use Hanken Grotesk 800 there.
- **Controls:** pills and circles, at least 44px tall. Filled `--ink` means chosen or the main action.
- **Motion:** the turning table is the one big move. Everything else is a short change of colour or a small settle, and all of it stops under reduced motion.
- **Weight:** no 3D, custom cursor, background video or animation library.
