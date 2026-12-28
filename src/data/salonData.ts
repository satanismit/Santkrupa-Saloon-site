import type { CrowdLevel, SalonConfig } from '../types/salon';

/**
 * Central business configuration for SMART SALON.
 * Replace these placeholder values when onboarding a specific salon location,
 * or hydrate from Supabase in Phase 2.
 */
export const SALON_CONFIG: SalonConfig = {
  brandName: 'SANTKRUPA FAMILY SALON',
  shortName: 'SANTKRUPA',
  tagline: 'Precision Grooming, Haircuts & Facial Care',
  addressLine1: 'Kiran Chowk Rd, Mahalaxmi Society',
  addressLine2: 'Varachha, Surat, Gujarat 395011',
  phoneDisplay: '+91 63524 35702',
  phoneHref: 'tel:+916352435702',
  whatsappNumber: '916352435702',
  email: 'contact@santkrupasalon.in',
  openingHours: [
    { days: 'Mon – Fri', hours: '9:30 AM – 9:00 PM' },
    { days: 'Saturday', hours: '8:30 AM – 10:00 PM' },
    { days: 'Sunday', hours: '9:30 AM – 8:30 PM' },
  ],
  googleMapsUrl: 'https://maps.app.goo.gl/2VAhAga6XLCXWCiD8',
  instagramHandle: '@santkrupa.familysalon',
  instagramUrl: 'https://instagram.com/',
  facebookUrl: 'https://facebook.com/',
  youtubeUrl: 'https://youtube.com/',
};

export interface CrowdStatusMeta {
  level: CrowdLevel;
  label: string;
  badgeText: string;
  message: string;
  defaultWait: string;
  meterPercent: number;
  defaultChairsActive: number;
  colorHex: string;
  bgTint: string;
  borderTint: string;
  glowShadow: string;
}

export const CROWD_STATUS_META: Record<CrowdLevel, CrowdStatusMeta> = {
  LOW: {
    level: 'LOW',
    label: 'LOW CROWD',
    badgeText: 'Walk-in Ready',
    message: 'Great time to visit! Less waiting expected.',
    defaultWait: '0 – 10 mins',
    meterPercent: 28,
    defaultChairsActive: 1,
    colorHex: '#4ADE80',
    bgTint: 'rgba(41, 37, 34, 0.85)',
    borderTint: 'rgba(198, 166, 107, 0.45)',
    glowShadow: '0 10px 30px rgba(0, 0, 0, 0.38)',
  },
  MEDIUM: {
    level: 'MEDIUM',
    label: 'MODERATE CROWD',
    badgeText: 'Steady Flow',
    message: 'Some customers are waiting. Visit accordingly.',
    defaultWait: '15 – 25 mins',
    meterPercent: 64,
    defaultChairsActive: 2,
    colorHex: '#C6A66B',
    bgTint: 'rgba(41, 37, 34, 0.88)',
    borderTint: 'rgba(198, 166, 107, 0.65)',
    glowShadow: '0 10px 30px rgba(198, 166, 107, 0.16)',
  },
  HOUSEFULL: {
    level: 'HOUSEFULL',
    label: 'HOUSEFULL',
    badgeText: 'Peak Capacity',
    message: 'The salon is currently very busy. Consider visiting later.',
    defaultWait: '35 – 50+ mins',
    meterPercent: 95,
    defaultChairsActive: 3,
    colorHex: '#F87171',
    bgTint: 'rgba(41, 37, 34, 0.9)',
    borderTint: 'rgba(248, 113, 113, 0.5)',
    glowShadow: '0 10px 30px rgba(0, 0, 0, 0.45)',
  },
};
