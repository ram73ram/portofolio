---
name: r-space-studio
description: Design Engineer & Creative Studio skill for R.space. Use whenever designing, building, or polishing the R.space Crayon Blind Box portfolio, interactive digital gift/invitation products, touch gestures, tactile Web Audio SFX, or client JSON configs.
---

# R.space — Design Engineer Studio Playbook

## 1. Brand Identity & Dual-Artstyle Rule

**R.space** is a 2-in-1 Creative Portfolio & Digital Product Studio (Indonesia) built for a non-IT founder.

- **Portfolio Hub (`/`) — "Crayon Sketchbook Blind Box"**:
  - Concept: Original tactile **Blind Box** on a warm sketchbook craft desk (ATM-inspired spatial unboxing, NOT a copy of cutting mat / sticker pack).
  - Visual World: Warm textured paper, hand-drawn crayon & oil-pastel strokes, soft charcoal crayon ink outlines, die-cut paper collectibles, and physical desk props.
  - Mode: `Experience` — the interactive artifact leads, traditional navbars/chrome recede.
- **Commercial Products (`/demo/ultah/`, future `/demo/wedding/`) — Buyer-First Artstyle**:
  - Commercial templates adapt to what converts best for Indonesian Shopee/TikTok/WA buyers:
    - **Ucapan Ultah / Kado Digital (`/demo/ultah/`)**: *Cozy Pastel Scrapbook & Polaroid Gift* — warm handmade feel, interactive envelope/ribbon unboxing, interactive cake candles (tap to blow out with smoke + chime), polaroid memory deck, letter card, music/SFX toggle, and one-tap WhatsApp reply.
    - **Undangan Wedding (`/demo/wedding/`, next phase)**: *Warm Editorial Minimalis* — cream & sage palette, clean magazine typography, guest name via `?to=`, countdown, map, digital gift copy-to-clipboard, and WhatsApp RSVP.

## 2. R.space Crayon Palette & Typography Tokens

Avoid generic AI aesthetics (no purple-on-dark gradients, no sterile SaaS cards, no textureless flat surfaces).

- **Paper & Desk Surfaces**:
  - Sketchbook Cream: `#FBF6EC`
  - Warm Desk Sand: `#F2E7D3`
  - Kraft Box Cardboard: `#E5C392` / shadow `#C89E68`
  - Soft Cardstock White: `#FFFDF8`
- **Crayon Ink & Accents**:
  - Crayon Charcoal Ink: `#2B2523` (never harsh `#000000`)
  - Muted Graphite Secondary: `#6B605A`
  - Crayon Terracotta Red: `#E45745` (tear tab, urgent stamps)
  - Butter Crayon Yellow: `#F5C443` (box seal, badges, star doodles)
  - Sage Crayon Green: `#5FA882` (live badge, desk accents)
  - Pastel Sky Blue: `#6AA2D4` (collectible accent)
  - Berry Pastel Pink: `#E889A5` (birthday / romantic accent)
- **Typography**:
  - Display / Hand-crafted Headings: `'Fredoka'` or `'Patrick Hand'` / `'Caveat'` (warm, expressive, crisp on mobile) paired with `'Plus Jakarta Sans'` for ultra-legible Indonesian UI copy & card descriptions.
  - Maintain clear hierarchy: titles feel hand-drawn/playful; descriptions & CTAs stay clean and scannable at `>= 14px`.

## 3. Mobile-First 60fps Crayon Craft Rules

- **NEVER animate live SVG `<feTurbulence>` / `<feDisplacementMap>` per frame** — it causes dropped frames and battery drain on mid-range mobile devices.
- **How to achieve authentic Crayon texture at 60fps**:
  1. Use lightweight static SVG noise data-URI for paper grain (`pointer-events: none`, subtle opacity `0.04–0.07`).
  2. Craft organic hand-drawn SVG paths with slightly imperfect wobble and dashed/layered crayon stroke accents.
  3. If using cartoon *line-boil* jitter on hero doodles, toggle between 2–3 pre-authored static SVG frames/offsets at low cadence (`4–5 fps`) and disable completely under `prefers-reduced-motion: reduce`.
  4. Animate ONLY GPU-composited `transform` and `opacity` during transitions and drags.
- **Mobile Viewport & Touch Craft**:
  - Design for `390×844` mobile portrait FIRST, then expand gracefully to desktop (`1440×900`).
  - Use `100dvh` (not `100vh`) so mobile browser address bars never clip bottom controls.
  - Minimum tap target: `44×44px`.
  - Gate hover states behind `@media (hover: hover) and (pointer: fine)` so touch taps never stick.
  - Set `touch-action: none` ONLY on active drag handles (like the Blind Box rip strip), keeping modals/cards scrollable where needed.

## 4. Tactile Gesture & Web Audio SFX Rules

- **Blind Box Tear Strip Gesture (2-Phase Physics)**:
  - **Track Phase (pointer down)**: Map strip offset `1:1` directly to pointer delta via `element.style.transform` (no easing, no CSS variable mutation on parent). Add subtle resistance/rubber-band near boundaries.
  - **Release Phase (pointer up)**: Open if drag distance >= 45% OR flick velocity passes threshold; otherwise snap back briskly. Also support **click/tap + keyboard Enter/Space** fallback so every user and accessibility tool can open the box effortlessly.
- **Zero-KB Synthesized Web Audio SFX**:
  - Generate crisp, gentle tactile sounds via `AudioContext` (paper crinkle/rip noise burst, soft wooden/crayon pop, card rustle, birthday candle blow + warm chime).
  - Lazy-init `AudioContext` on first user interaction.
  - Provide a visible `Sound On / Off` toggle (`aria-pressed`), respecting user mute preference.

## 5. Zero-Backend, Non-IT Friendly Architecture

- **Hosting**: Static files only — zero build step required, auto-deployed to **Cloudflare Pages / Workers Static Assets** (free tier, commercial-use allowed, unlimited static bandwidth).
- **Config-Driven Products**:
  - Store studio info (WhatsApp number, Shopee URL, social links, catalog items) in `data/studio.json`.
  - Store each product/client instance in a simple JSON file under `data/ultah/<slug>.json`.
  - Support dynamic recipient greeting via URL query `?to=Nama+Tamu` (fallback to JSON default if absent).
  - Checkout & RSVP always generate pre-filled `https://wa.me/<number>?text=<encoded>` links (plus optional Shopee link once active).
