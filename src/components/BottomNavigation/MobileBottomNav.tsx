import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Home, Image, MapPin, Scissors } from 'lucide-react';
import type { MobileTab } from '../../types/salon';

interface MobileBottomNavProps {
  activeTab: MobileTab;
  onSelectTab: (tab: MobileTab) => void;
}

const TABS: { id: MobileTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'status', label: 'Live Status', icon: Activity },
  { id: 'styles', label: 'Styles', icon: Scissors },
  { id: 'gallery', label: 'Gallery', icon: Image },
  { id: 'contact', label: 'Contact', icon: MapPin },
];

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#8B7355]/30 bg-[#111315]/95 backdrop-blur-2xl pb-safe md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 px-1 pt-1.5">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className="relative flex flex-col items-center justify-center gap-1 rounded-2xl py-1.5 text-[11px] font-medium transition-colors focus:outline-none active:scale-95"
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-bottom-nav-pill"
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  className="absolute inset-x-2 top-0.5 h-0.5 rounded-full bg-[#C6A66B] shadow-[0_0_10px_#C6A66B]"
                />
              )}
              <Icon
                className={`h-5 w-5 transition-colors ${
                  isActive ? 'text-[#C6A66B]' : 'text-[#F4EBDD]/65'
                }`}
              />
              <span className={isActive ? 'font-semibold text-[#C6A66B]' : 'text-[#F4EBDD]/65'}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
