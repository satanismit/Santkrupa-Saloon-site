# SMART SALON — Phase 1 (Frontend Prototype)

A premium, mobile-first Progressive Web App (PWA) and interactive 3D web experience for a local men's barbershop/salon.

> **Phase 1 Scope:** Frontend-only experience using local mock data, React Context, and `localStorage`. No backend, database, real authentication, or booking/payment systems are included in this phase.

---

## Features Implemented

- **Mobile-First App Experience:** Native-inspired fixed bottom navigation (`Home`, `Live Status`, `Styles`, `Gallery`, `Contact`), safe-area support, touch-friendly bottom-sheet modals, and desktop top navigation.
- **3D Hero Section:** Interactive React Three Fiber + Three.js scene with a stylized barber chair, floating scissors, clippers, comb, turquoise accent lighting, particles, and a WebGL fallback.
- **Live Salon Status Simulation:** `LOW`, `MEDIUM`, and `HOUSEFULL` crowd levels with animated occupancy meter, estimated wait times, and instant sync from the Owner Demo Dashboard.
- **Haircut Style Showcase:** 11 categories (`Low Fade`, `Mid Fade`, `High Fade`, `Taper Fade`, `Textured Crop`, `Pompadour`, `Undercut`, `Crew Cut`, `Buzz Cut`, `Classic Haircuts`, `Modern Hairstyles`) with category filtering and multi-photo detail modal.
- **Salon Photo Gallery:** Responsive masonry layout with category filtering (`All`, `Haircuts`, `Beard`, `Styling`, `Salon Interior`) and zoomable lightbox.
- **Customer Traffic Statistics:** Recharts weekly bar chart, animated number counters, and busiest/quietest day highlights (clearly marked as demo data).
- **Owner Demo Dashboard:** Mock login screen, live crowd status switcher, customer counter controls, haircut CRUD, local-file gallery upload preview, and analytics.
- **PWA Ready:** `manifest.webmanifest`, service worker (`sw.js`), offline fallback (`offline.html`), install prompt banner, and iOS Safari Add-to-Home-Screen instructions.

---

## Installation & Local Development

1. **Install dependencies:**

```bash
npm install
```

2. **Start the development server:**

```bash
npm run dev
```

3. **Build for production:**

```bash
npm run build
```

4. **Preview production build:**

```bash
npm run preview
```

---

## Customizing Business Details

All placeholder business information (brand name, address, phone number, WhatsApp link, opening hours, and social links) is centralized in:

- `src/data/salonData.ts` (`SALON_CONFIG`)
