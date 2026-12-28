import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Armchair, Clock, RefreshCw, Users } from 'lucide-react';
import { useSalon } from '../../context/SalonContext';
import { CROWD_STATUS_META } from '../../data/salonData';
import type { CrowdLevel } from '../../types/salon';

const LEVELS: CrowdLevel[] = ['LOW', 'MEDIUM', 'HOUSEFULL'];

export const LiveStatusSection: React.FC = () => {
  const { liveStatus, stats } = useSalon();
  const activeMeta = CROWD_STATUS_META[liveStatus.level];

  return (
    <section id="status" className="relative py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C6A66B]/40 bg-[#292522] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#C6A66B]">
              <Activity className="h-3.5 w-3.5" />
              Live Salon Status
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#F4EBDD] sm:text-4xl">
              Know the Wait Before You Walk In
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#F4EBDD]/75 sm:text-base">
              Real-time crowd simulation synced with our Owner Demo Dashboard so you can plan your
              visit effortlessly.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-[#8B7355]/40 bg-[#292522] px-3.5 py-2 text-xs font-medium text-[#F4EBDD]">
            <RefreshCw className="h-3.5 w-3.5 text-[#C6A66B]" />
            <span>Last updated: {liveStatus.lastUpdated}</span>
          </div>
        </div>

        {/* Main Active Status Card */}
        <motion.div
          key={liveStatus.level}
          initial={{ opacity: 0.7, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="glass-surface relative overflow-hidden rounded-3xl p-6 sm:p-8"
          style={{
            borderColor: activeMeta.borderTint,
            boxShadow: activeMeta.glowShadow,
          }}
        >
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full blur-3xl opacity-15"
            style={{ backgroundColor: activeMeta.colorHex }}
          />

          <div className="relative grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="relative flex h-4 w-4">
                  <span
                    className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                    style={{ backgroundColor: activeMeta.colorHex }}
                  />
                  <span
                    className="relative inline-flex h-4 w-4 rounded-full"
                    style={{ backgroundColor: activeMeta.colorHex }}
                  />
                </span>
                <span
                  className="font-display text-2xl font-bold tracking-wide sm:text-3xl"
                  style={{ color: activeMeta.colorHex }}
                >
                  {activeMeta.label}
                </span>
                <span className="rounded-full border border-[#8B7355]/45 bg-[#111315]/70 px-3 py-0.5 text-xs font-semibold text-[#F4EBDD]">
                  {activeMeta.badgeText}
                </span>
              </div>

              <p className="mt-3 text-base font-medium text-[#F4EBDD] sm:text-lg">
                {activeMeta.message}
              </p>

              {/* Animated Progress Meter */}
              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#F4EBDD]/75">
                  <span>Salon Floor Occupancy</span>
                  <span className="font-bold text-[#C6A66B]">{activeMeta.meterPercent}%</span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full bg-[#111315] p-0.5 border border-[#8B7355]/30">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${activeMeta.meterPercent}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: activeMeta.colorHex }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-[11px] font-medium text-[#F4EBDD]/65">
                  <span>LOW</span>
                  <span>MEDIUM</span>
                  <span>HOUSEFULL</span>
                </div>
              </div>
            </div>

            {/* Right Metrics Grid */}
            <div className="grid grid-cols-3 gap-3 lg:col-span-5">
              <div className="rounded-2xl border border-[#8B7355]/35 bg-[#111315]/70 p-4 text-center sm:text-left">
                <Clock className="mx-auto mb-2 h-5 w-5 text-[#C6A66B] sm:mx-0" />
                <p className="text-[11px] uppercase tracking-wider text-[#F4EBDD]/65">Est. Wait</p>
                <p className="font-display mt-1 text-base font-bold text-[#F4EBDD] sm:text-lg">
                  {liveStatus.estimatedWait}
                </p>
              </div>

              <div className="rounded-2xl border border-[#8B7355]/35 bg-[#111315]/70 p-4 text-center sm:text-left">
                <Armchair className="mx-auto mb-2 h-5 w-5 text-[#C6A66B] sm:mx-0" />
                <p className="text-[11px] uppercase tracking-wider text-[#F4EBDD]/65">Cutting Chairs</p>
                <p className="font-display mt-1 text-base font-bold text-[#F4EBDD] sm:text-lg">
                  {Math.min(liveStatus.chairsActive, 3)} / 3
                </p>
                <p className="mt-0.5 text-[10px] text-[#C6A66B]">+1 Wash &amp; Face Chair</p>
              </div>

              <div className="rounded-2xl border border-[#8B7355]/35 bg-[#111315]/70 p-4 text-center sm:text-left">
                <Users className="mx-auto mb-2 h-5 w-5 text-[#C6A66B] sm:mx-0" />
                <p className="text-[11px] uppercase tracking-wider text-[#F4EBDD]/65">Served Today</p>
                <p className="font-display mt-1 text-base font-bold text-[#F4EBDD] sm:text-lg">
                  {stats.todayCount}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Three-Level Reference Cards */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {LEVELS.map((lvl) => {
            const meta = CROWD_STATUS_META[lvl];
            const isCurrent = liveStatus.level === lvl;
            return (
              <div
                key={lvl}
                className={`rounded-2xl border p-5 transition-all ${
                  isCurrent
                    ? 'bg-[#292522] text-[#F4EBDD] shadow-lg'
                    : 'border-[#8B7355]/25 bg-[#292522]/55 text-[#F4EBDD] opacity-75'
                }`}
                style={
                  isCurrent
                    ? { borderColor: meta.borderTint, boxShadow: meta.glowShadow }
                    : undefined
                }
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: meta.colorHex }}
                    />
                    <span className="font-display text-sm font-bold tracking-wide text-[#F4EBDD]">
                      {meta.label}
                    </span>
                  </div>
                  {isCurrent && (
                    <span className="rounded-full bg-[#C6A66B] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#111315]">
                      Active
                    </span>
                  )}
                </div>
                <p className="mt-2.5 text-sm text-[#F4EBDD]/75">{meta.message}</p>
                <p className="mt-3 text-xs font-semibold text-[#F4EBDD]">
                  Typical wait: <span className="text-[#C6A66B]">{meta.defaultWait}</span>
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
