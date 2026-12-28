import React from 'react';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { SalonLogo } from '../UI/SalonLogo';
import { useSalon } from '../../context/SalonContext';
import { CROWD_STATUS_META } from '../../data/salonData';
import type { MobileTab } from '../../types/salon';

interface DesktopNavbarProps {
  activeTab: MobileTab;
  onNavigate: (tab: MobileTab) => void;
  onOpenAdmin: () => void;
}

const NAV_ITEMS: { id: MobileTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'status', label: 'Live Status' },
  { id: 'styles', label: 'Styles' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export const DesktopNavbar: React.FC<DesktopNavbarProps> = ({
  activeTab,
  onNavigate,
  onOpenAdmin,
}) => {
  const { liveStatus } = useSalon();
  const statusMeta = CROWD_STATUS_META[liveStatus.level];

  return (
    <header className="fixed inset-x-0 top-0 z-40 hidden border-b border-[#8B7355]/25 bg-[#111315]/90 backdrop-blur-xl md:block">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="cursor-pointer text-left focus:outline-none"
        >
          <SalonLogo size="md" showTagline />
        </button>

        <nav aria-label="Primary Navigation" className="flex items-center gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative cursor-pointer rounded-xl px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'text-[#C6A66B]'
                    : 'text-[#F4EBDD]/75 hover:bg-[#292522]/70 hover:text-[#F4EBDD]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-[#C6A66B]" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('status')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition hover:brightness-110"
            style={{
              backgroundColor: statusMeta.bgTint,
              borderColor: statusMeta.borderTint,
              color: '#F4EBDD',
            }}
          >
            <span
              className="h-2 w-2 rounded-full animate-pulse"
              style={{ backgroundColor: statusMeta.colorHex }}
            />
            <span>{statusMeta.label}</span>
          </button>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#C6A66B]/45 bg-[#292522] px-3.5 py-2 text-xs font-semibold text-[#F4EBDD] transition hover:border-[#C6A66B] hover:bg-[#8B7355]/25"
          >
            <ShieldCheck className="h-4 w-4 text-[#C6A66B]" />
            <span>Owner Demo</span>
            <Sparkles className="h-3 w-3 text-[#C6A66B]" />
          </button>
        </div>
      </div>
    </header>
  );
};
