# Nasi Lemak Shop (`nasi lemak shop.`) — Design & Architecture Spec

## 1. Visual System: Neo-Kopitiam Editorial

- **Aesthetic Anchor:** Derived directly from the real `@nasilemakshop.my` architectural black-and-white `NLS` bracket logo and their philosophy *"Simple comfort food in a simple space."*
- **Color Tokens:**
  - `--santan`: `#FAF6F0` (Warm santan rice paper — primary canvas)
  - `--santan-deep`: `#F1EAE0` (Secondary editorial surface / warm kopitiam marble)
  - `--ink`: `#111110` (Architectural ink black — primary typography & logo)
  - `--ink-muted`: `#57534E` (Warm stone secondary copy)
  - `--sambal`: `#B93822` (Deep caramelized sambal crimson — primary CTA & spice accent)
  - `--pandan`: `#2E5238` (Deep banana-leaf pandan green — JAKIM Halal badge & heritage accent)
  - `--kerak`: `#C88A2E` (Golden crispy *kerak* ochre — rating stars & warm highlight)
- **Typography:**
  - **Display Serif:** `Instrument Serif` (editorial headlines, dish titles, pull quotes — *Delta Cafés* warmth)
  - **Architectural Condensed / Grotesque:** `Syne` or `Barlow Condensed` (matches the condensed `nasi / lemak / shop.` + `NLS` logo geometry)
  - **Body Sans:** `Plus Jakarta Sans` (crisp, legible modern Malaysian kopitiam UI)
  - **Mono / Metadata:** `JetBrains Mono` (prices in RM, outlet lot numbers, hours, JAKIM badge indices)
- **Motion & Tactility:**
  - **Lenis** smooth scroll for buttery editorial pacing.
  - **Framer Motion** scroll-linked reveals, subtle image parallax, magnetic pill hover, smooth layoutId tab transitions in Menu & Outlet Finder, interactive Dish Anatomy hotspots.
  - Subtle paper-grain texture overlay (pure CSS/SVG noise at 2.5% opacity) + crisp `1px` architectural hairlines (`#111110/12`).

## 2. Page Architecture & Sections

1. **Floating Editorial Header:**
   - Custom crisp SVG `NLS | nasi lemak shop.` lockup.
   - Minimal links: *The Plate*, *Menu*, *Outlets (11)*, *Our Craft*, *Catering*.
   - Right CTA: `Order Now` pill (opens/scrolls to Order Hub).
2. **Hero — Cinema & Craft:**
   - Full-bleed split/editorial composition with real Nasi Lemak Shop video/photography loop + kinetic display headline: *"Simple comfort food, obsessively made."*
   - Live metadata strip: `11 Outlets · Klang Valley & JB` · `8 Outlets JAKIM Halal Certified` · `4.5★ (2,000+ BU4 Reviews)` · `Sat–Sun 9AM Breakfast @ BU4`.
3. **The Plate — Interactive Signature Dish Anatomy:**
   - Interactive breakdown of the flagship **Nasi Lemak Ayam Goreng Berempah** (`RM15.90–19.80`):
     - `01` **Santan Rice** — Steamed fragrant coconut milk & pandan leaf, fluffy grain-by-grain.
     - `02` **Ayam Goreng Berempah** — Whole spiced chicken leg/thigh, fried fresh to order for shatteringly crisp skin.
     - `03` **Golden Kerak** — Signature crunchy spiced batter crumbs showered over every plate.
     - `04` **House Sambal** — Slow-simmered sweet-savory-spicy chili paste, balanced so you ask for extra.
     - `05` **Classic Accompaniments** — Crispy *ikan bilis*, roasted peanuts, cool cucumber, hard-boiled egg.
4. **Full Interactive Menu:**
   - Category tabs with animated `layoutId` indicator: **Nasi Lemak**, **Noodles & Classics**, **Sides**, **Cendol & Bingsu**, **Kopitiam Drinks**.
   - Signature badges (`Best Seller`, `Collab`, `Spicy`), RM pricing, real dish photography, and dietary/add-on notes.
5. **Founder & Craft Story ("Mari Cuba Try"):**
   - Editorial narrative on **Colin Soh** and why they obsess over details (e.g., spending RM68,000 to solve a single kitchen consistency problem).
   - Real community social proof marquee/grid (Google Reviews, DanielFoodDiary, Eatbook, IG community quotes).
6. **11-Outlet Finder (Klang Valley & Johor Bahru):**
   - Filterable by region (`All (11)`, `Petaling Jaya`, `Kuala Lumpur`, `Subang & Shah Alam`, `Johor Bahru`).
   - Each card shows: Outlet Name, Region tag, JAKIM Halal badge, Exact Lot/Address, Hours (highlighting **Sat–Sun 9AM Breakfast** at BU4 & **NEW Dec 2026** at AEON Tebrau City), and direct **Waze** + **Google Maps** links.
7. **Order, Pickup & Delivery Hub:**
   - Clear 3-way conversion strip: **Dine-In (Table QR Ordering)**, **Self-Pickup (Skip the Peak Queue)**, **Delivery (GrabFood)**.
8. **Catering, Bulk Orders & Franchise Inquiry:**
   - Interactive event/bulk pack inquiry form (office lunches, weddings, campus fests like *Manisnya Life Fest*) with instant confirmation state + direct Instagram/WhatsApp/Email contact block.
9. **Architectural Editorial Footer:**
   - Oversized `nasi lemak shop.` typographic wordmark, `"JUST EAT LAH!"`, links to `@nasilemakshop.my` (IG & Threads), outlets summary, copyright.
