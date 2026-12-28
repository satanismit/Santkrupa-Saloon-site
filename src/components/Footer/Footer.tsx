import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { SalonLogo } from '../UI/SalonLogo';
import { SALON_CONFIG } from '../../data/salonData';
import type { MobileTab } from '../../types/salon';

interface FooterProps {
  onNavigate: (tab: MobileTab) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAdmin }) => {
  return (
    <footer className="border-t border-[#8B7355]/25 bg-[#111315] pb-24 pt-12 text-[#F4EBDD] md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <SalonLogo size="md" showTagline />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#F4EBDD]/75">
              {SALON_CONFIG.tagline}. Frontend Phase 1 Demo — all live status, catalog, and
              statistics run locally in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#F4EBDD]/85">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer hover:text-[#C6A66B]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('status')}
              className="cursor-pointer hover:text-[#C6A66B]"
            >
              Live Status
            </button>
            <button
              type="button"
              onClick={() => onNavigate('styles')}
              className="cursor-pointer hover:text-[#C6A66B]"
            >
              Haircuts
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="cursor-pointer hover:text-[#C6A66B]"
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="cursor-pointer hover:text-[#C6A66B]"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#C6A66B]/45 bg-[#292522] px-3 py-1.5 font-semibold text-[#C6A66B] transition hover:bg-[#C6A66B] hover:text-[#111315]"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Owner Demo
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[#8B7355]/20 pt-6 text-[11px] text-[#F4EBDD]/60 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {SALON_CONFIG.brandName}. All rights reserved.</p>
          <p>Phase 1 Frontend Prototype • Prepared for Future Supabase Integration</p>
        </div>
      </div>
    </footer>
  );
};
