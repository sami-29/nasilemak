---
name: nasi lemak shop. (V2)
description: Look of V2 only (route /v2). V1 at / has its own look and is not covered here.
colors:
  sambal: "#b81f0d"
  sambal-deep: "#6d0d05"
  yolk: "#ffc42b"
  yolk-hover: "#ffd663"
  sage: "#a9ccae"
  paper: "#dcbb8a"
  enamel: "#fbfcff"
  cobalt: "#1c3b94"
  leaf: "#0f5a34"
  leaf-deep: "#083620"
  leaf-text: "#f3ffe9"
  noodle-orange: "#f0601f"
  toast: "#efd9a7"
  ice: "#bfe4f5"
  bandung: "#ff9cb9"
  ink: "#1c0d07"
  ink-hover: "#43200f"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Bagel Fat One, Arial Rounded MT Bold, sans-serif"
    fontSize: "clamp(4rem, 13.4vw, 13rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bagel Fat One, Arial Rounded MT Bold, sans-serif"
    fontSize: "clamp(3.2rem, 9.4vw, 9.5rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bagel Fat One, Arial Rounded MT Bold, sans-serif"
    fontSize: "clamp(1.45rem, 2.65vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 750
    lineHeight: 1.5
rounded:
  none: "0"
  logo: "12px"
  panel: "16px"
  pill: "99px"
  circle: "50%"
spacing:
  tight: "0.4rem"
  row: "0.7rem"
  gutter: "clamp(1.1rem, 2.8vw, 2.6rem)"
  section: "clamp(4rem, 9vw, 8rem)"
components:
  button-yolk:
    backgroundColor: "{colors.yolk}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.6rem"
    height: "3.4rem"
  button-yolk-hover:
    backgroundColor: "{colors.yolk-hover}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.6rem"
    height: "3.4rem"
  button-ink-hover:
    backgroundColor: "{colors.ink-hover}"
  button-red:
    backgroundColor: "{colors.sambal}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.6rem"
    height: "3.4rem"
  button-red-hover:
    backgroundColor: "{colors.sambal-deep}"
  button-ghost:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.6rem"
    height: "3.4rem"
  button-ghost-hover:
    backgroundColor: "{colors.sage}"
  button-line:
    backgroundColor: "{colors.enamel}"
    textColor: "{colors.cobalt}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 1.6rem"
    height: "3.4rem"
  button-line-hover:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.white}"
  area-pill-selected:
    backgroundColor: "{colors.yolk}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.15rem"
    height: "2.9rem"
  outlet-strip:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.leaf-text}"
    padding: "1.05rem clamp(1.1rem, 2.8vw, 2.6rem)"
  sentence-field:
    textColor: "{colors.sambal-deep}"
    rounded: "{rounded.none}"
    padding: "0 0.06em"
    height: "1.36em"
  tray-bar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0 1.2rem 0 0.55rem"
    height: "3.7rem"
  tray-list:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.panel}"
    padding: "1.2rem"
---

# Design System: nasi lemak shop. (V2)

**Scope: this file describes V2 only**, the page at `/v2` (`src/app/(v2)`). The repo also holds V1, the page at `/` (`src/app/(v1)`). V1 keeps its own look. Do not restyle V1 from this file, and do not carry V1 styles into V2.

## Overview

**Creative North Star: "The Plate You Can Play With"**

The shop's own ingredients run the page. Rice, kerak and sambal behave like physical stuff: you can scatter them, pour them and smear them. Around them the page is simple: large flat fields of colour, very big rounded letters, plain text for the facts, and pill-shaped controls.

Food is always real. It comes from the shop's own photos, cut out or turned into textures. Dishes without a photo say so in words.

Motion follows the material. Things fall, settle, spin or swell, then stop. Most moves start fast and slow down hard. With reduced motion on, CSS animation is off, the hero is still until something is moved, the film does not autoplay, and the egg cursor does not appear.

**Key Characteristics:**
- One flat colour field per section, edge to edge.
- Plump display letters at very large sizes, with a plain grotesque for facts.
- Real photo cut-outs and photo textures on flat colour.
- Pill and circle controls with a small tilt or swell on hover.
- Effects sit beside the facts. Outlet, hours and prices are ordinary text.

## Colors

Strong, flat colours named after what is on and around the plate.

### Primary
- **Sambal Red** (sambal): the film section, red buttons, field underlines, the hover fill on most menu rows, and the reply line in the sambal heading.
- **Deep Sambal** (sambal-deep): the hero's base colour, the red button's hover, and text typed into catering fields.

### Secondary
- **Egg Yolk** (yolk): the main hero button, the menu's first field, the selected area pill, the tray count, text selection and the cursor's yolk.
- **Shop Sage** (sage): the kerak section, the footer and the page background. It is the shop's own green.

### Tertiary
- **Enamel White** (enamel) and **Rim Cobalt** (cobalt): the sambal plate section, used as a pair. Cobalt is the rim, text and outline button there.
- **Banana Leaf** (leaf, leaf-deep, leaf-text): the outlets section and the Tea Time menu field. Outlet strips alternate between three close greens.
- **Brown Paper** (paper): the flat colour under the catering section's paper texture.
- **Menu Fields** (noodle-orange, toast, ice, bandung): background colours for Noodles, Light Bites & Add-Ons, Bingsu and Drinks. They belong to the menu.

### Neutral
- **Kopi Ink** (ink): text on light fields, dark buttons and the tray.
- **White** (white): text on red and ink, the nav pill, the logo tile and the ghost button.

### Named Rules
**The One Field Rule.** Each section owns one flat colour from edge to edge. Sections meet at a hard edge with no blend between them.

**The Menu Swap Rule.** Changing the menu tab changes the background, text and row hover colours together. A new category needs all three set and checked for contrast.

## Typography

**Display Font:** Bagel Fat One (with Arial Rounded MT Bold, sans-serif)
**Body Font:** Hanken Grotesk (with system-ui, sans-serif)

**Character:** The display face is plump, like grains of rice, and carries the shop's voice. The grotesque is plain and carries the facts.

### Hierarchy
- **Display** (400, 0.9 line height): the kerak heading. The footer line goes larger still, up to 19rem. The hero name is drawn from the same face in rice grains.
- **Headline** (400, 0.9 line height): section headings. The sambal and film headings use their own fitted sizes.
- **Title** (400, about 1 line height): dish names and, slightly larger, outlet names. The catering sentence uses the display face at up to 4.4rem.
- **Lead** (500, 1.2 to 1.3rem): the short text under a heading, kept to about 30 to 54 characters a line.
- **Body** (500, 1.0625rem): addresses, notes and general text.
- **Label** (650 to 750, 1 to 1.1rem): buttons, tabs, nav links, prices and status. Prices, totals and counts use tabular figures.

### Named Rules
**The Voice and Facts Rule.** Headings, dish names, outlet names and the catering sentence use the display face. Prices, addresses, hours and buttons use the grotesque.

**The Shop Name Rule.** The name is always `nasi lemak shop.`, lowercase with the full stop.

## Layout

Sections run full width with one shared side gutter. Most have generous top and bottom padding; the hero, kerak and sambal sections are sized to about one screen. Copy sits on the left, with the food on the right or below.

- **Hero:** full screen height, 620px to 1300px. The name fills most of the width; the line, buttons and open count sit bottom left.
- **Menu:** list and photo in a 1.35 to 1 split. The photo sticks while the list scrolls.
- **Film:** a tilted portrait frame in the middle, with three words placed around it.
- **Outlets:** full-width strips with name, address, status and map buttons.
- **Under 1100px:** outlet details stack on the left, with map buttons on the right.
- **Under 760px:** everything becomes one column. The menu photo moves above the list, the area pills wrap, the menu tabs scroll sideways, and the hero buttons share the row.

## Elevation & Depth

Colour fields are flat. Depth belongs to food, which casts soft, warm-tinted shadows, and to the tray and egg cursor, which float over the page. Buttons, rows and strips have no shadow. Inset strokes on tabs, pills and the outline button are outlines, not depth.

### Shadow Vocabulary
- **Loose ingredient** (`filter: drop-shadow(3px 14px 12px rgb(40 0 0 / .55))`): cut-outs lying on the sambal.
- **Served dish** (`filter: drop-shadow(6px 26px 24px rgb(40 12 0 / .45))`): the large menu photo.
- **Tray** (`box-shadow: 0 10px 26px rgb(20 5 0 / .4)`): the floating order bar.
- **Egg** (`box-shadow: 0 3px 8px rgb(30 0 0 / .35)`): the cursor.

### Named Rules
**The Food Casts Shadows Rule.** Photo cut-outs get a soft shadow. Page sections and list rows stay flat.

## Shapes

Controls are pills (99px) or circles. The film frame and the open tray list have soft corners (16px); the logo tile is a little tighter (12px). Sections and outlet strips are square and run off both edges. Catering fields have no box, only a red underline.

Food keeps its own cut-out outline. Tilts are small: the film frame rests at 2.5 degrees and buttons tip by about 1 degree on hover. The sambal section has thick cobalt bands at top and bottom (16px, 12px on phones), like the rim of an enamel plate.

## Components

### Materials
Food textures and cut-outs come only from the shop's own photos.

- **Sambal** (`sambal.webp`): the hero surface and the smear section. Shaders move, grade and light the photo.
- **Rice** (`rice.webp`): the surface of every grain in the hero name.
- **Kerak** (`kerak.webp`): a sheet of 64 crumbs, used in the hero and the pile.
- **Brown paper** (`paper.webp`): the catering background.
- **Cut-outs:** chicken, egg, cucumber, peanuts and the menu dishes, all in `public/v2-media`.

**The Shop's Own Photos Rule.** Food textures and cut-outs may be edited from the shop's photos, never generated. The only shader-coloured part is the sambal's oil film.

Plain stand-in colours may show while a texture loads. If the hero cannot start WebGL, it shows the name as normal display text on a red background.

### Buttons
- **Shape:** full pills, 3.4rem high (2.9rem inside the tray).
- **Yolk:** the main action in the hero and tray.
- **Ink:** the main action on sage and paper.
- **Red and Line:** a pair for the enamel section.
- **Ghost:** white, for the second action next to yolk.
- **Hover / Active:** grows slightly (1.045) and tips by 1.2 degrees; shrinks to 0.95 when pressed.
- **Focus:** a 3px ink outline over a white ring, the same on every control.

### Chips
- **Menu tabs:** outlined pills in the field's text colour. The selected tab swaps text and background colours. Arrow keys move between tabs.
- **Area pills:** outlined in pale leaf. The selected pill turns yolk with ink text.

### Menu Rows
- **Style:** dish name, price and a round add button on the bare colour field.
- **Hover / Focus:** the row fills as a pill in the menu's hot colour, text turns white, and the name slides right on hover.
- **Added:** the plus becomes the count.
- **Photo:** the dish spins in from the right. With no photo, the space reads "No photo yet. Trust us."

### Outlet Strips
- **Style:** full-width leaf strips with a status dot and pale map pills.
- **Hover:** with a mouse, the strip slides and tilts to show yolk underneath.
- **Status:** the dot is always paired with words.

### Inputs / Fields
- **Style:** catering fields sit inside a sentence in the display face, with a sambal underline and deep sambal text.
- **Hover / Focus:** a pale wash behind the field. Keyboard and text focus also shows the shared focus ring.
- **Number:** red round minus and plus buttons on either side.

### Navigation
- **Style:** a white logo tile on the left and a white pill of three links on the right, both over the hero. Links turn yolk on hover. It scrolls away with the hero and keeps all three links on phones.
- **Logo:** the shop's bracketed lockup, black on white in the nav and ink on sage in the footer.

### Group Order Tray
An ink pill fixed bottom right once a dish is added. It opens upward into a list with quantities and share buttons. It hides while the outlets or catering section is on screen.

### Egg Cursor
Half an egg, drawn in CSS, that follows a mouse. The yolk swells to show a short word such as "Add" or "Pour", and it disappears over form fields. It is a pointer for fine-pointer devices only, and its labels only repeat what a control already shows or does.

### Play Surfaces
- **Rice name:** grains scatter from the pointer and settle back.
- **Loose ingredients:** can be dragged and thrown.
- **Kerak pile:** hold the button to pour; one press from the keyboard pours a batch.
- **Sambal plate:** drag to smear, or use the buttons to add and wipe.

## Do's and Don'ts

### Do:
- **Do** use this file for `/v2` only.
- **Do** make new food textures and cut-outs from the shop's own photos.
- **Do** give each section one flat field from the palette and set text and controls to suit it.
- **Do** keep outlet, hours and prices as ordinary readable text, separate from any effect.
- **Do** give every play surface a real button where it has an action, and a still version for reduced motion.
- **Do** use the shared fast-start easing, `cubic-bezier(.16, 1, .3, 1)`, for interface movement.

### Don't:
- **Don't** restyle V1 (`src/app/(v1)`, route `/`) from this file.
- **Don't** generate food, or stand in a different dish when a photo is missing.
- **Don't** colour food in a shader, apart from the sambal's oil film. Lighting and grading a photo texture is fine.
- **Don't** put a shadow on buttons, menu rows or outlet strips.
- **Don't** set addresses, prices or hours in the display face.
