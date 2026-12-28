import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  CrowdLevel,
  CustomerStatsState,
  GalleryItem,
  HaircutStyle,
  LiveStatusState,
} from '../types/salon';
import {
  buildStatusFromLevel,
  computeCrowdLevelFromCount,
  formatUpdatedTime,
  salonService,
} from '../services/salonService';
import { INITIAL_CUSTOMER_STATS } from '../data/customerStats';
import { INITIAL_HAIRCUTS } from '../data/haircutData';
import { INITIAL_GALLERY } from '../data/galleryData';

interface SalonContextValue {
  liveStatus: LiveStatusState;
  setCrowdLevel: (level: CrowdLevel) => void;
  addWalkInCustomer: (count?: number) => void;
  completeCustomerService: (count?: number) => void;
  stats: CustomerStatsState;
  incrementTodayCount: (delta?: number) => void;
  setTodayCount: (count: number) => void;
  haircuts: HaircutStyle[];
  addHaircut: (style: Omit<HaircutStyle, 'id'>) => void;
  updateHaircut: (id: string, patch: Partial<HaircutStyle>) => void;
  deleteHaircut: (id: string) => void;
  gallery: GalleryItem[];
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  deleteGalleryItem: (id: string) => void;
  isAdminAuthenticated: boolean;
  loginDemoAdmin: () => void;
  logoutDemoAdmin: () => void;
  resetDemoData: () => void;
}

const SalonContext = createContext<SalonContextValue | null>(null);

export const SalonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [liveStatus, setLiveStatus] = useState<LiveStatusState>(() => salonService.getLiveStatus());
  const [stats, setStats] = useState<CustomerStatsState>(() => salonService.getCustomerStats());
  const [haircuts, setHaircuts] = useState<HaircutStyle[]>(() => salonService.getHaircuts());
  const [gallery, setGallery] = useState<GalleryItem[]>(() => salonService.getGallery());
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() =>
    salonService.getAdminSession()
  );

  useEffect(() => {
    salonService.saveLiveStatus(liveStatus);
  }, [liveStatus]);

  useEffect(() => {
    salonService.saveCustomerStats(stats);
  }, [stats]);

  useEffect(() => {
    salonService.saveHaircuts(haircuts);
  }, [haircuts]);

  useEffect(() => {
    salonService.saveGallery(gallery);
  }, [gallery]);

  const setCrowdLevel = useCallback((level: CrowdLevel) => {
    setLiveStatus({
      ...buildStatusFromLevel(level),
      lastUpdated: formatUpdatedTime(),
    });
  }, []);

  const setTodayCount = useCallback((count: number) => {
    const safeCount = Math.max(0, Math.min(999, Math.floor(count)));
    setStats((prev) => {
      const diff = safeCount - prev.todayCount;
      return {
        ...prev,
        todayCount: safeCount,
        monthlyCount: Math.max(0, prev.monthlyCount + diff),
      };
    });
  }, []);

  const incrementTodayCount = useCallback((delta = 1) => {
    setStats((prev) => {
      const nextToday = Math.max(0, Math.min(999, prev.todayCount + delta));
      const actualDiff = nextToday - prev.todayCount;
      return {
        ...prev,
        todayCount: nextToday,
        monthlyCount: Math.max(0, prev.monthlyCount + actualDiff),
      };
    });
  }, []);

  const addWalkInCustomer = useCallback(
    (count = 1) => {
      const step = Math.max(1, count);
      setLiveStatus((prev) => {
        const currentInSalon = prev.inSalonCount ?? prev.chairsActive;
        const nextInSalon = Math.min(20, currentInSalon + step);
        const nextLevel = computeCrowdLevelFromCount(nextInSalon);
        return buildStatusFromLevel(nextLevel, nextInSalon);
      });
      incrementTodayCount(step);
    },
    [incrementTodayCount]
  );

  const completeCustomerService = useCallback((count = 1) => {
    const step = Math.max(1, count);
    setLiveStatus((prev) => {
      const currentInSalon = prev.inSalonCount ?? prev.chairsActive;
      const nextInSalon = Math.max(0, currentInSalon - step);
      const nextLevel = computeCrowdLevelFromCount(nextInSalon);
      return buildStatusFromLevel(nextLevel, nextInSalon);
    });
  }, []);

  const addHaircut = useCallback((style: Omit<HaircutStyle, 'id'>) => {
    const id = `cut-${Date.now()}`;
    setHaircuts((prev) => [{ ...style, id }, ...prev]);
  }, []);

  const updateHaircut = useCallback((id: string, patch: Partial<HaircutStyle>) => {
    setHaircuts((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }, []);

  const deleteHaircut = useCallback((id: string) => {
    setHaircuts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addGalleryItem = useCallback((item: Omit<GalleryItem, 'id'>) => {
    const id = `gal-${Date.now()}`;
    setGallery((prev) => [{ ...item, id }, ...prev]);
  }, []);

  const deleteGalleryItem = useCallback((id: string) => {
    setGallery((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const loginDemoAdmin = useCallback(() => {
    setIsAdminAuthenticated(true);
    salonService.setAdminSession(true);
  }, []);

  const logoutDemoAdmin = useCallback(() => {
    setIsAdminAuthenticated(false);
    salonService.setAdminSession(false);
  }, []);

  const resetDemoData = useCallback(() => {
    salonService.resetAllDemoData();
    setLiveStatus(buildStatusFromLevel('LOW'));
    setStats(INITIAL_CUSTOMER_STATS);
    setHaircuts(INITIAL_HAIRCUTS);
    setGallery(INITIAL_GALLERY);
  }, []);

  return (
    <SalonContext.Provider
      value={{
        liveStatus,
        setCrowdLevel,
        addWalkInCustomer,
        completeCustomerService,
        stats,
        incrementTodayCount,
        setTodayCount,
        haircuts,
        addHaircut,
        updateHaircut,
        deleteHaircut,
        gallery,
        addGalleryItem,
        deleteGalleryItem,
        isAdminAuthenticated,
        loginDemoAdmin,
        logoutDemoAdmin,
        resetDemoData,
      }}
    >
      {children}
    </SalonContext.Provider>
  );
};

export function useSalon(): SalonContextValue {
  const ctx = useContext(SalonContext);
  if (!ctx) {
    throw new Error('useSalon must be used within a SalonProvider');
  }
  return ctx;
}
