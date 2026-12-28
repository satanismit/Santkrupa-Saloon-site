import type {
  CrowdLevel,
  CustomerStatsState,
  GalleryItem,
  HaircutStyle,
  LiveStatusState,
} from '../types/salon';
import { CROWD_STATUS_META } from '../data/salonData';
import { INITIAL_CUSTOMER_STATS } from '../data/customerStats';
import { INITIAL_HAIRCUTS } from '../data/haircutData';
import { INITIAL_GALLERY } from '../data/galleryData';

/**
 * LocalStorage keys for Phase 1 frontend persistence.
 * In Phase 2, this service layer will be swapped to call Supabase
 * (e.g. `supabase.from('salon_status')`, `supabase.from('haircuts')`, etc.)
 * without changing any UI components.
 */
const STORAGE_KEYS = {
  STATUS: 'smart_salon_live_status_v1',
  STATS: 'smart_salon_customer_stats_v1',
  HAIRCUTS: 'smart_salon_haircuts_v1',
  GALLERY: 'smart_salon_gallery_v1',
  ADMIN_AUTH: 'smart_salon_demo_admin_v1',
} as const;

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export function formatUpdatedTime(date: Date = new Date()): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function buildStatusFromLevel(level: CrowdLevel, inSalonCount?: number): LiveStatusState {
  const meta = CROWD_STATUS_META[level];
  const count =
    typeof inSalonCount === 'number'
      ? Math.max(0, inSalonCount)
      : meta.defaultChairsActive;
  return {
    level,
    estimatedWait: meta.defaultWait,
    lastUpdated: formatUpdatedTime(),
    chairsActive: Math.min(3, count),
    totalChairs: 3,
    inSalonCount: count,
  };
}

export function computeCrowdLevelFromCount(inSalonCount: number): CrowdLevel {
  if (inSalonCount <= 2) return 'LOW';
  if (inSalonCount <= 5) return 'MEDIUM';
  return 'HOUSEFULL';
}

export const salonService = {
  // --- Live Status ---
  getLiveStatus(): LiveStatusState {
    return safeRead<LiveStatusState>(STORAGE_KEYS.STATUS, buildStatusFromLevel('LOW'));
  },
  saveLiveStatus(status: LiveStatusState): void {
    safeWrite(STORAGE_KEYS.STATUS, status);
  },

  // --- Customer Stats ---
  getCustomerStats(): CustomerStatsState {
    return safeRead<CustomerStatsState>(STORAGE_KEYS.STATS, INITIAL_CUSTOMER_STATS);
  },
  saveCustomerStats(stats: CustomerStatsState): void {
    safeWrite(STORAGE_KEYS.STATS, stats);
  },

  // --- Haircut Catalog ---
  getHaircuts(): HaircutStyle[] {
    return safeRead<HaircutStyle[]>(STORAGE_KEYS.HAIRCUTS, INITIAL_HAIRCUTS);
  },
  saveHaircuts(haircuts: HaircutStyle[]): void {
    safeWrite(STORAGE_KEYS.HAIRCUTS, haircuts);
  },

  // --- Gallery ---
  getGallery(): GalleryItem[] {
    return safeRead<GalleryItem[]>(STORAGE_KEYS.GALLERY, INITIAL_GALLERY);
  },
  saveGallery(items: GalleryItem[]): void {
    safeWrite(STORAGE_KEYS.GALLERY, items);
  },

  // --- Demo Admin Session ---
  getAdminSession(): boolean {
    return safeRead<boolean>(STORAGE_KEYS.ADMIN_AUTH, false);
  },
  setAdminSession(isLoggedIn: boolean): void {
    safeWrite(STORAGE_KEYS.ADMIN_AUTH, isLoggedIn);
  },

  // --- Reset Demo Data ---
  resetAllDemoData(): void {
    try {
      Object.values(STORAGE_KEYS).forEach((k) => window.localStorage.removeItem(k));
    } catch {
      // ignore
    }
  },
};
