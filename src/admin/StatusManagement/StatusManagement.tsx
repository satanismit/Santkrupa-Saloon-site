import React from 'react';
import { Activity, CheckCircle2, Clock, UserCheck, UserPlus, Users } from 'lucide-react';
import { useSalon } from '../../context/SalonContext';
import { CROWD_STATUS_META } from '../../data/salonData';
import type { CrowdLevel } from '../../types/salon';

const LEVELS: CrowdLevel[] = ['LOW', 'MEDIUM', 'HOUSEFULL'];

export const StatusManagement: React.FC = () => {
  const {
    liveStatus,
    setCrowdLevel,
    addWalkInCustomer,
    completeCustomerService,
    stats,
  } = useSalon();
  const inSalon = liveStatus.inSalonCount ?? liveStatus.chairsActive;
  const activeMeta = CROWD_STATUS_META[liveStatus.level];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F4EBDD]">Live Crowd Status Control</h2>
        <p className="mt-1 text-sm text-[#F4EBDD]/75">
          Add walk-in customers to automatically update the live crowd level (0–2 = LOW, 3–5 =
          MEDIUM, 6+ = HOUSEFULL), or manually override below.
        </p>
      </div>

      {/* Live Walk-In Queue Controls */}
      <div className="glass-surface rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C6A66B]">
              Live In-Salon Queue (Auto-Crowd)
            </p>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-display text-4xl font-bold text-[#F4EBDD]">{inSalon}</span>
              <span className="text-sm text-[#F4EBDD]/75">
                customers in salon • Status:{' '}
                <strong style={{ color: activeMeta.colorHex }}>{activeMeta.label}</strong>
              </span>
            </div>
            <p className="mt-1 text-xs text-[#F4EBDD]/70">
              Total served today: <strong className="text-[#C6A66B]">{stats.todayCount}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => addWalkInCustomer(1)}
              className="gold-gradient-btn inline-flex cursor-pointer items-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold transition active:scale-[0.98]"
            >
              <UserPlus className="h-4 w-4" />
              <span>+1 Walk-in Customer</span>
            </button>

            <button
              type="button"
              onClick={() => addWalkInCustomer(3)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl border border-[#C6A66B]/45 bg-[#111315]/80 px-4 py-3 text-xs font-bold text-[#C6A66B] transition hover:bg-[#C6A66B] hover:text-[#111315]"
            >
              <Users className="h-4 w-4" />
              <span>+3 Group</span>
            </button>

            <button
              type="button"
              onClick={() => completeCustomerService(1)}
              disabled={inSalon <= 0}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl border border-[#8B7355]/45 bg-[#111315]/80 px-4 py-3 text-xs font-semibold text-[#F4EBDD] transition hover:border-[#C6A66B] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <UserCheck className="h-4 w-4 text-[#C6A66B]" />
              <span>-1 Finished</span>
            </button>
          </div>
        </div>
      </div>

      {/* Manual Override Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {LEVELS.map((lvl) => {
          const meta = CROWD_STATUS_META[lvl];
          const isSelected = liveStatus.level === lvl;
          return (
            <button
              key={lvl}
              type="button"
              onClick={() => setCrowdLevel(lvl)}
              className={`glass-surface relative flex cursor-pointer flex-col justify-between rounded-3xl p-6 text-left transition-all active:scale-[0.98] ${
                isSelected ? 'ring-2 ring-[#C6A66B]' : 'opacity-80 hover:opacity-100'
              }`}
              style={
                isSelected
                  ? { borderColor: meta.borderTint, boxShadow: meta.glowShadow }
                  : undefined
              }
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex h-4 w-4 rounded-full"
                    style={{ backgroundColor: meta.colorHex }}
                  />
                  {isSelected && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#C6A66B] px-2.5 py-0.5 text-xs font-bold text-[#111315]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Active
                    </span>
                  )}
                </div>

                <h3
                  className="font-display mt-4 text-xl font-bold"
                  style={{ color: meta.colorHex }}
                >
                  {meta.label}
                </h3>
                <p className="mt-2 text-sm text-[#F4EBDD]/75">{meta.message}</p>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-[#8B7355]/25 pt-4 text-xs font-medium text-[#F4EBDD]">
                <Clock className="h-3.5 w-3.5 text-[#C6A66B]" />
                <span>Est. Wait: {meta.defaultWait}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="glass-surface flex items-center gap-3 rounded-2xl p-4 text-xs text-[#F4EBDD]/80">
        <Activity className="h-4 w-4 shrink-0 text-[#C6A66B]" />
        <span>
          Last updated at <strong className="text-[#F4EBDD]">{liveStatus.lastUpdated}</strong>. Note:
          This is a local browser simulation (single-device demo).
        </span>
      </div>
    </div>
  );
};
