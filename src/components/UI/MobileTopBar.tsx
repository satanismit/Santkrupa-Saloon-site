import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { SalonLogo } from './SalonLogo';
import { useSalon } from '../../context/SalonContext';
import { CROWD_STATUS_META } from '../../data/salonData';

interface MobileTopBarProps {
  onOpenAdmin: () => void;
  onStatusTap: () => void;
}

export const MobileTopBar: React.FC<MobileTopBarProps> = ({ onOpenAdmin, onStatusTap }) => {
  const { liveStatus } = useSalon();
  const meta = CROWD_STATUS_META[liveStatus.level];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#8B7355]/25 bg-[#111315]/92 backdrop-blur-xl pt-safe md:hidden">
      <div className="flex h-14 items-center justify-between px-4">
        <SalonLogo size="sm" />

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onStatusTap}
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold text-[#F4EBDD]"
            style={{
              backgroundColor: meta.bgTint,
              borderColor: meta.borderTint,
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: meta.colorHex }}
            />
            <span>{meta.level}</span>
          </button>

          <button
            type="button"
            onClick={onOpenAdmin}
            aria-label="Open Owner Demo Dashboard"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#C6A66B]/40 bg-[#292522] text-[#C6A66B] active:scale-95"
          >
            <ShieldCheck className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
