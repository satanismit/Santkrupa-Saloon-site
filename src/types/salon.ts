export type CrowdLevel = 'LOW' | 'MEDIUM' | 'HOUSEFULL';

export interface LiveStatusState {
  level: CrowdLevel;
  estimatedWait: string;
  lastUpdated: string;
  chairsActive: number;
  totalChairs: number;
  /** Number of customers currently in chairs + waiting queue */
  inSalonCount?: number;
}

export type HaircutCategory =
  | 'Low Fade'
  | 'Mid Fade'
  | 'High Fade'
  | 'Taper Fade'
  | 'Textured Crop'
  | 'Pompadour'
  | 'Undercut'
  | 'Crew Cut'
  | 'Buzz Cut'
  | 'Classic Haircuts'
  | 'Modern Hairstyles';

export interface HaircutStyle {
  id: string;
  name: string;
  category: HaircutCategory;
  shortDescription: string;
  fullDescription: string;
  image: string;
  additionalImages: string[];
  maintenance: 'Low' | 'Medium' | 'High';
  faceShapes: string[];
  estimatedTime: string;
  featured?: boolean;
}

export type GalleryCategory =
  | 'All'
  | 'Haircuts'
  | 'Beard'
  | 'Styling'
  | 'Salon Interior';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  caption: string;
  aspect?: 'portrait' | 'landscape' | 'square';
}

export interface DailyStatPoint {
  day: string;
  shortDay: string;
  customers: number;
}

export interface HistoricalRecord {
  id: string;
  date: string;
  day: string;
  customers: number;
  peakHour: string;
  peakStatus: CrowdLevel;
}

export interface CustomerStatsState {
  todayCount: number;
  yesterdayCount: number;
  weeklyData: DailyStatPoint[];
  monthlyCount: number;
  historicalRecords: HistoricalRecord[];
}

export interface SalonConfig {
  brandName: string;
  shortName: string;
  tagline: string;
  addressLine1: string;
  addressLine2: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  openingHours: {
    days: string;
    hours: string;
  }[];
  googleMapsUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
}

export type MobileTab = 'home' | 'status' | 'styles' | 'gallery' | 'contact';
