# GEMINI.md — R.space Project Playbook

This repository powers **R.space** — a 2-in-1 **Interactive Crayon Blind Box Portfolio** and **Digital Product Studio** (interactive birthday gifts, wedding invitations, and custom micro-web products) designed for a **non-IT founder** with **Rp 0 hosting cost**.

---

## 1. Golden Rules (Boris-Style Agentic Workflow)

1. **Read Before Editing**: Always inspect existing files (`GEMINI.md`, `data/studio.json`, target page files) before making changes.
2. **Plan-First Mandatory**: Before implementing any new page, major interaction, or refactor, write a concise plan and confirm with the founder first.
3. **Skill-Driven Design Engineering**: Load the relevant skills in `.agents/skills/` before writing UI code:
   - `r-space-studio` — R.space brand DNA, Crayon 60fps rules, JSON client architecture.
   - `impeccable` — Anti-AI-slop design craft, hierarchy, critique & audit.
   - `go-wide` / `design-vocabulary` / `tidy-ui` — Concept exploration & clean visual rhythm.
   - `emil-design-eng` / `gestures` / `animation-performance` — 1:1 finger tracking, spring feel, interruptible motion, 60fps mobile performance.
   - `web-design-guidelines` — Accessibility, reduced motion, touch target QA.
4. **Visual Feedback Loop**: Never mark a UI task complete without verifying both **Mobile (`390×844`)** and **Desktop (`1440×900`)** in a live browser preview, checking console errors (must be 0), and testing all interactive states (tear/open, modals, `Esc`, sound toggle, `?to=` URL params, WhatsApp CTA).
5. **Non-IT Founder Friendly**: Communicate clearly in Indonesian when collaborating with the founder. Keep code modular, dependency-free, and editable through plain JSON config files so new client orders take < 2 minutes with zero coding.

---

## 2. Tech Stack & Hosting Constraints

- **Stack**: Pure Static **HTML5 + Vanilla CSS3 + Vanilla ES Modules** (zero framework overhead, zero build step, instant load on Indonesian 4G).
- **Hosting**: **Cloudflare Pages / Workers with Static Assets** (connected to this GitHub repo — Free Tier, commercial use allowed, unlimited static bandwidth).
- **Zero Backend / Zero Database**:
  - Order & RSVP flows use pre-filled **WhatsApp deep links** (`https://wa.me/...`) and optional **Shopee** links configured in `data/studio.json`.
  - Dynamic guest/recipient names use URL query parameters (`?to=Nama+Tamu`).
  - Optional future guestbook persistence can use Google Sheets + Apps Script (Rp 0).

---

## 3. Planned Repository Structure

```text
/
├── GEMINI.md                    # Project context, rules, and workflows (this file)
├── _redirects                   # Cloudflare Pages clean URL routes (/u/:slug, etc.)
├── index.html                   # R.space Crayon Blind Box Portfolio & Catalog Hub
├── css/
│   ├── tokens.css               # Shared R.space colors, typography, paper textures
│   └── portfolio.css            # Blind Box stage, tear physics, sketchbook cards
├── js/
│   ├── sfx.js                   # Zero-KB Web Audio API tactile sound synthesizer
│   ├── gesture.js               # 1:1 pointer tear/drag physics with velocity release
│   └── portfolio.js             # Blind Box unboxing state, collectible modals, desk props
├── data/
│   ├── studio.json              # Brand info, WhatsApp, Shopee link, Blind Box catalog items
│   └── ultah/
│       └── demo.json            # Demo client data for Ucapan Ultah Interaktif
├── demo/
│   └── ultah/
│       ├── index.html           # Reusable Interactive Birthday Gift Engine (?c=slug&to=Name)
│       ├── style.css            # Korean Stationery & Watercolor theme
│       ├── app.js               # Guided 5/6-page story, mic blow-out, VN cassette, WYSIWYG PNG
│       └── assets/              # Optimized WebP watercolor art (cake, botanical, demo polaroids)
└── .agents/
    └── skills/                  # Installed Design Engineer skills (auto-discovered)
```

---

## 4. Local Commands & Deployment

- **Local preview server**:
  ```bash
  python3 -m http.server 8080
  ```
  *(Open `http://localhost:8080/` for the Blind Box portfolio and `http://localhost:8080/demo/ultah/?to=Sahabat` for the Interactive Birthday demo.)*
- **Deploy to Cloudflare Pages**:
  - Connect GitHub repo `ram73ram/portofolio` in Cloudflare Dashboard.
  - Framework preset: **None**
  - Build command: *(leave empty)*
  - Build output directory: `/`
  - Every `git push` to `main` automatically deploys live.

---

## 5. Non-IT SOP: Adding a New Customer Order (Ucapan Ultah)

1. Duplicate `data/ultah/demo.json` → save as `data/ultah/<nama-klien>.json` and set `"isDemo": false`.
2. Edit recipient name, age, letter, WhatsApp reply number, and 3 client photos (min **600 px** shortest side, ideal 800–1200 px JPG/WebP < 300 KB; set `"fit": "cover"` with `"position": "top"|"center"|"bottom"` or `"fit": "contain"` for wide uncropped photos).
3. **Paket Standar vs Paket Plus Voice Note (Add-on Upsell)**:
   - **Paket Standar (5 Halaman)**: set `"voiceNote": { "enabled": false }` → Page 4 otomatis dilewati dan indikator progres menyusut mulus menjadi 5 titik.
   - **Paket Plus VN (6 Halaman)**: simpan file rekaman pembeli (`.mp3` / `.m4a` / `.ogg`, < 2 MB) di folder aset klien lalu set `"voiceNote": { "enabled": true, "audioUrl": "...", "title": "...", "durationLabel": "0:32" }`.
4. Push to GitHub → Cloudflare Pages auto-deploys in ~15 seconds.
5. Send client link: `https://<domain>/demo/ultah/?c=<nama-klien>&to=<Nama+Penerima>`.

---

## 6. Founder Direction & Decisions Log (`# remember`)

- **Portfolio (`R.space`) — Next Iteration (Higher Art Craft, Deferred until Product #1 Launch)**:
  - Not just a product catalog: showcases **all personal projects, experiments, AND digital products**.
  - **Privacy Rule**: Contact / message feature on the portfolio must be a **Private Mailbox (Kotak Surat)** readable only by the founder (e.g., Google Sheets + Apps Script or Formspree at Rp 0) — **NOT connected to personal WhatsApp**.
  - **Custom Art Workflow**: Founder does not have desktop Figma app/MCP; craft bespoke visual art via generated/optimized transparent WebP illustrations or Canva/IbisPaint/Figma Web exports to reach gallery tier (`apps.muhraufan.com`).
- **Product #1 (`Ucapan Ultah Interaktif`) — v3 Korean Stationery & Watercolor Edition (Verified & Ready)**:
  - **Art Direction**: Warm linen canvas (`#F5EEE5`), ivory cotton cardstock (`#FCF8F0`) with double hairline borders, 3D burgundy wax seal (`#A84457`), transparent RGBA pressed-flower watercolor botanicals, hand-painted strawberry cream watercolor cake, `Cormorant Garamond` + `Plus Jakarta Sans`, 1:1 Instax Square Polaroids.
  - **Guided Paged Story UX (Zero Spoilers, Dynamic 5 or 6 Pages)**:
    1. Sealed Cotton Envelope + Postage Stamp + 3D Wax Seal (`Untuk [Nama]`)
    2. Watercolor Birthday Cake with **Real Microphone Blow-Out** (`getUserMedia` + Web Audio `AnalyserNode` with `noiseSuppression: false`, live flame tilt, plus **Hold-to-Blow** & direct tap fallback)
    3. 1:1 Instax Square Polaroid Memory Deck (1:1 swipe/tap, smart face-safe crop)
    4. *(Optional Add-on Upsell)* **Boutique Mini-Cassette Voice Note Page** — spinning antique-gold spools, 16-bar animated waveform, real `<audio>` playback (or warm music-box preview in Demo Mode); cleanly auto-skipped when `voiceNote.enabled` is `false`.
    5. Pressed-Flower Cotton Stationery Letter Card
    6. **Full-Card WYSIWYG Drawable Scrapbook Finale** — entire Scrapbook card is drawable (`Mode Coret: ON` / `Mode Scroll` toggle, 4 stationery ink swatches, Undo/Hapus) + live reply text + **Anti-Overflow Auto-Fitted PNG Compositor (`780×1140`)** with piecewise-linear Y-landmark stroke mapping so doodles align 1:1 with Polaroids/reply box when shared via native Web Share API (`files`) or automatic PNG download + pre-filled `wa.me` link.
- **Shopee Launch & Multi-Occasion Roadmap (`# remember`)**:
  - Product #1 is already listed on Shopee with price-free slides, safe non-URL dummy QR on Slide 6, and minimalist `R.space` brand logo stored in Google Drive folder `R.space — Aset Toko & Etalase Shopee` (`19tpcBpvFriEjEjO9kNb0D5jw71unQafI`).
  - Founder note: Current package slide feels a bit too direct ("terlalu blak-blakan"); keep live to validate first orders, then redesign storefront slides to be cleaner/more subtle once multiple templates/models are built (Anniversary, Wisuda/Graduation, Undangan Digital reusing the same 6-page engine).
  - Keep `marketing/` out of public Cloudflare Pages deployment (via `.gitignore`) when pushing to GitHub.

