# Frontend Architecture & Future Supabase Integration Plan

This document explains how the Phase 1 frontend is structured so that **Phase 2 (Supabase backend, real-time updates, authentication, and storage)** can be integrated cleanly without redesigning UI components.

---

## 1. Directory Structure

```text
src/
  admin/                  # Owner Demo Dashboard modules
    Analytics/
    CustomerManagement/
    GalleryManagement/
    HaircutManagement/
    Overview/
    StatusManagement/
  components/             # Public customer-facing UI modules
    BottomNavigation/
    Contact/
    CustomerStats/
    Footer/
    Gallery/
    HaircutStyles/
    Hero/
    LiveStatus/
    Navbar/
    UI/
  context/
    SalonContext.tsx      # Shared state provider bridging public UI & admin demo
  data/                   # Local mock data & business config
    customerStats.ts
    galleryData.ts
    haircutData.ts
    salonData.ts
  hooks/                  # Reusable hooks (usePWAInstall, useAnimatedCounter)
  pages/
    AdminDashboard/
    AdminLogin/
    Home/
  services/
    salonService.ts       # Data-access boundary (localStorage in Phase 1)
  types/
    salon.ts              # Shared TypeScript domain interfaces
```

---

## 2. Data-Access Boundary (`src/services/salonService.ts`)

All reads and writes currently flow through `salonService` and `SalonContext`:

- **UI Components** never access `localStorage` directly; they consume `useSalon()`.
- **`SalonContext.tsx`** delegates persistence to `salonService`.
- **`salonService.ts`** implements `getLiveStatus`, `saveLiveStatus`, `getCustomerStats`, `saveCustomerStats`, `getHaircuts`, `saveHaircuts`, `getGallery`, and `saveGallery`.

---

## 3. Where Phase 2 Supabase Integration Will Plug In

When transitioning to Phase 2:

1. **Live Crowd Status (`salon_status` table):**
   - Replace `salonService.getLiveStatus()` / `saveLiveStatus()` with Supabase queries and a Realtime channel subscription inside `SalonContext` so owner updates broadcast to all connected customer devices.
2. **Customer Statistics (`daily_customer_stats` table):**
   - Replace `INITIAL_CUSTOMER_STATS` and `setTodayCount` / `incrementTodayCount` with RPC/table updates and server-aggregated weekly/monthly queries.
3. **Haircut Catalog (`haircuts` table + Storage):**
   - Replace `getHaircuts` / `addHaircut` / `updateHaircut` / `deleteHaircut` with Supabase Postgres CRUD and upload selected images to a public Storage bucket instead of `FileReader` data URLs.
4. **Salon Gallery (`gallery_items` table + Storage):**
   - Upload selected local files to Supabase Storage and store the resulting public CDN URL in `gallery_items`.
5. **Owner Authentication:**
   - Replace `AdminLoginPage` mock login and `salonService.getAdminSession()` with Supabase Auth (`signInWithPassword` / `onAuthStateChange`).
6. **Customer Bookings & Payments:**
   - Add new Phase 2 modules without altering the existing Phase 1 status, catalog, or gallery views.
