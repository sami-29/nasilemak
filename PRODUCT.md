# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Diners in the Klang Valley and Johor Bahru, mostly on a phone, deciding where and what to eat: which outlet is nearest, is it open, is it halal, what does it cost.
- Office and event organisers who want a group order or catering.
- The shop's own team, who will be shown this site as a pitch by an employee.

## Product Purpose

A website for nasi lemak shop., an 11-outlet Malaysian casual restaurant. Its current site is an empty GoDaddy page. Success is the team saying yes to the pitch, and then diners finding an outlet and a dish quickly.

## Positioning

Nasi lemak topped with a heap of kerak (crunchy spiced fried crumbs) next to ayam goreng berempah, served on brown paper and banana leaf in a clean air-conditioned kopitiam. The wall sign says "NEED MORE SAMBAL? JUST ASK LAH." (It does not say free; do not claim free.)

## Operating Context

Dine-in with QR table ordering, takeaway and GrabFood. Open 10AM to 10PM daily; Bandar Utama opens 9AM on Saturday and Sunday. The tea time menu runs 2PM to 6PM, Monday to Friday, dine-in only (stated in the shop's own reel).

## Capabilities and Constraints

- Static export on Cloudflare; no backend. Catering and group orders hand off to WhatsApp.
- V1 stays live and unchanged at `/`. V2 lives at `/v2`.
- Menu codes, names and prices come from the printed menu, corrected by an employee (`src/data/site-data.ts`).
- Open: tea time prices, exact GrabFood links, which 8 of the 11 outlets hold the JAKIM certificate.

## Brand Commitments

- Name is styled `nasi lemak shop.`: lowercase, with the full stop.
- Bracketed NLS logo lockup, black on white or black on the shop's sage green.
- House lines: "Just eat lah!", "Mari cuba try", "Makan, happy, balik", "Need more sambal? Just ask lah."

## Evidence on Hand

- The shop's Instagram photos and reels in `public/media`. Photo edits are allowed; inventing dishes is not.
- About 4.5 stars from 2,000+ Google reviews at Bandar Utama. 8 outlets JAKIM halal certified, as the shop states on Instagram.
- No verified verbatim customer quotes. Do not write any.

## Product Principles

1. Food first: real plates, never invented ones.
2. A hungry person on a phone gets outlet, hours and price without waiting for an effect.
3. Talk like the shop talks: short, warm, a bit cheeky.
4. Unconfirmed facts are left out or marked, never guessed.
