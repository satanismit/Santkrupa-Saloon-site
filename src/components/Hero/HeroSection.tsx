import React from 'react';
import { motion } from 'framer-motion';
import { Activity, ArrowRight, Clock, Scissors, Sparkles } from 'lucide-react';
import { BarberScene3D } from './BarberScene3D';
import { useSalon } from '../../context/SalonContext';
import { CROWD_STATUS_META } from '../../data/salonData';

interface HeroSectionProps {
  onCheckStatus: () => void;
  onExploreStyles: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onCheckStatus,
  onExploreStyles,
}) => {
  const { liveStatus } = useSalon();
  const statusMeta = CROWD_STATUS_META[liveStatus.level];

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-20 pb-12 md:pt-28 md:pb-20"
    >
      {/* Restrained Champagne Gold & Antique Bronze ambient glows */}
      <div className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-[#C6A66B]/12 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#8B7355]/15 blur-[130px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Copy, Live Badge, CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-6"
        >
          {/* Live Status Pill */}
          <button
            type="button"
            onClick={onCheckStatus}
            className="mb-5 inline-flex cursor-pointer items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition hover:brightness-110"
            style={{
              backgroundColor: statusMeta.bgTint,
              borderColor: statusMeta.borderTint,
              boxShadow: statusMeta.glowShadow,
            }}
          >
            <span
              className="h-2.5 w-2.5 rounded-full animate-pulse"
              style={{ backgroundColor: statusMeta.colorHex }}
            />
            <span className="tracking-wide text-[#F4EBDD]">LIVE: {statusMeta.label}</span>
            <span className="text-[#C6A66B]">• {liveStatus.estimatedWait}</span>
          </button>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#F4EBDD] sm:text-5xl lg:text-6xl">
            Your Style.{' '}
            <span className="bg-gradient-to-r from-[#C6A66B] to-[#F4EBDD] bg-clip-text text-transparent">
              Your Identity.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F4EBDD]/80 sm:text-lg">
            Premium grooming, fresh styles, and a better salon experience. Check our live crowd
            status before you visit.
          </p>

          {/* Mobile-only compact live status card right inside Hero */}
          <div
            onClick={onCheckStatus}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onCheckStatus()}
            className="glass-surface mt-5 flex items-center justify-between rounded-2xl p-3.5 md:hidden"
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ backgroundColor: statusMeta.bgTint }}
              >
                <Activity className="h-5 w-5" style={{ color: statusMeta.colorHex }} />
              </div>
              <div>
                <p className="text-xs font-bold tracking-wide text-[#F4EBDD]">{statusMeta.label}</p>
                <p className="text-[11px] text-[#F4EBDD]/75">{statusMeta.message}</p>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C6A66B]">
                <Clock className="h-3.5 w-3.5" />
                {liveStatus.estimatedWait}
              </span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onCheckStatus}
              className="gold-gradient-btn inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-bold shadow-[0_10px_28px_rgba(198,166,107,0.22)] transition active:scale-[0.98]"
            >
              <Activity className="h-4 w-4" />
              <span>Check Live Status</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onExploreStyles}
              className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-[#8B7355]/55 bg-[#292522]/85 px-6 py-3.5 text-sm font-semibold text-[#F4EBDD] transition hover:border-[#C6A66B] hover:bg-[#292522] active:scale-[0.98]"
            >
              <Scissors className="h-4 w-4 text-[#C6A66B]" />
              <span>Explore Haircuts</span>
            </button>
          </div>

          {/* Trust / Quick Metrics */}
          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#8B7355]/30 pt-6 sm:max-w-md">
            <div>
              <p className="font-display text-xl font-bold text-[#F4EBDD]">3 + 1</p>
              <p className="text-xs text-[#F4EBDD]/70">3 Cut + 1 Wash/Face</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-[#C6A66B]">11+ Cuts</p>
              <p className="text-xs text-[#F4EBDD]/70">Signature Styles</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-[#F4EBDD] flex items-center gap-1">
                4.9 <Sparkles className="h-3.5 w-3.5 text-[#C6A66B]" />
              </p>
              <p className="text-xs text-[#F4EBDD]/70">Varachha, Surat</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: 3D Barber Studio */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="h-[320px] sm:h-[400px] lg:col-span-6 lg:h-[480px]"
        >
          <BarberScene3D />
        </motion.div>
      </div>
    </section>
  );
};
