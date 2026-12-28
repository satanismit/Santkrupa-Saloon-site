import React, { useState } from 'react';
import { Minus, Plus, Save, UserCheck, UserPlus, Users } from 'lucide-react';
import { useSalon } from '../../context/SalonContext';
import { CROWD_STATUS_META } from '../../data/salonData';

export const CustomerManagement: React.FC = () => {
  const {
    stats,
    liveStatus,
    incrementTodayCount,
    setTodayCount,
    addWalkInCustomer,
    completeCustomerService,
  } = useSalon();
  const [manualInput, setManualInput] = useState(String(stats.todayCount));
  const inSalon = liveStatus.inSalonCount ?? liveStatus.chairsActive;
  const activeMeta = CROWD_STATUS_META[liveStatus.level];

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(manualInput);
    if (!Number.isNaN(parsed)) {
      setTodayCount(parsed);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F4EBDD]">Customer Count Management</h2>
        <p className="mt-1 text-sm text-[#F4EBDD]/75">
          Adjust today&apos;s customer counter and preview how daily totals sync with the public
          analytics section.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Counter Controls */}
        <div className="glass-surface rounded-3xl p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#F4EBDD]/70">
              Today&apos;s Customers
            </span>
            <Users className="h-5 w-5 text-[#C6A66B]" />
          </div>

          <p className="font-display mt-3 text-5xl font-bold text-[#F4EBDD]">{stats.todayCount}</p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => {
                addWalkInCustomer(1);
                setManualInput(String(stats.todayCount + 1));
              }}
              className="gold-gradient-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold transition"
            >
              <UserPlus className="h-4 w-4" />+1 Walk-in (Live Crowd)
            </button>

            <button
              type="button"
              onClick={() => completeCustomerService(1)}
              disabled={inSalon <= 0}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#8B7355]/45 bg-[#111315]/80 px-4 py-2.5 text-sm font-semibold text-[#F4EBDD] transition hover:border-[#C6A66B] disabled:opacity-40"
            >
              <UserCheck className="h-4 w-4 text-[#C6A66B]" />-1 Done
            </button>

            <button
              type="button"
              onClick={() => {
                incrementTodayCount(-1);
                setManualInput(String(Math.max(0, stats.todayCount - 1)));
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#8B7355]/45 bg-[#111315]/80 px-4 py-2.5 text-sm font-semibold text-[#F4EBDD] transition hover:border-[#C6A66B]"
            >
              <Minus className="h-4 w-4 text-[#C6A66B]" />1 Today
            </button>

            <button
              type="button"
              onClick={() => {
                incrementTodayCount(5);
                setManualInput(String(stats.todayCount + 5));
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#C6A66B]/45 bg-[#111315]/80 px-4 py-2.5 text-sm font-bold text-[#C6A66B] transition hover:bg-[#C6A66B] hover:text-[#111315]"
            >
              <Plus className="h-4 w-4" />5 Today
            </button>
          </div>

          <div className="mt-4 rounded-xl border border-[#8B7355]/30 bg-[#111315]/65 px-3.5 py-2.5 text-xs text-[#F4EBDD]/80">
            Active in salon: <strong className="text-[#F4EBDD]">{inSalon}</strong> • Live Status:{' '}
            <strong style={{ color: activeMeta.colorHex }}>{activeMeta.label}</strong>
          </div>

          <form onSubmit={handleManualSubmit} className="mt-6 border-t border-[#8B7355]/25 pt-5">
            <label className="mb-2 block text-xs font-medium text-[#F4EBDD]/75">
              Set Manual Count
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                min={0}
                max={999}
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                className="w-full rounded-xl border border-[#8B7355]/45 bg-[#111315]/80 px-3.5 py-2.5 text-sm text-[#F4EBDD] outline-none focus:border-[#C6A66B]"
              />
              <button
                type="submit"
                className="gold-gradient-btn inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold"
              >
                <Save className="h-3.5 w-3.5" />
                Apply
              </button>
            </div>
          </form>
        </div>

        {/* Historical Sample Records */}
        <div className="glass-surface rounded-3xl p-6 lg:col-span-7">
          <h3 className="font-display text-lg font-bold text-[#F4EBDD]">
            Sample Historical Records
          </h3>
          <p className="mt-1 text-xs text-[#F4EBDD]/70">Demo daily log for owner reference</p>

          <div className="mt-4 space-y-2.5">
            {stats.historicalRecords.map((rec) => {
              const meta = CROWD_STATUS_META[rec.peakStatus];
              return (
                <div
                  key={rec.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#8B7355]/30 bg-[#111315]/70 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#F4EBDD]">
                      {rec.day} <span className="text-xs font-normal text-[#F4EBDD]/65">({rec.date})</span>
                    </p>
                    <p className="text-xs text-[#F4EBDD]/70">Peak: {rec.peakHour}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className="rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                      style={{
                        backgroundColor: meta.bgTint,
                        borderColor: meta.borderTint,
                        color: meta.colorHex,
                      }}
                    >
                      {rec.peakStatus}
                    </span>
                    <span className="font-display text-lg font-bold text-[#C6A66B]">
                      {rec.customers}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
