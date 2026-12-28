import React, { useMemo } from 'react';
import { Activity, BarChart3, Image, Scissors, UserCheck, UserPlus, Users } from 'lucide-react';
import { useSalon } from '../../context/SalonContext';
import { CROWD_STATUS_META } from '../../data/salonData';

interface AdminOverviewProps {
  onQuickNavigate: (section: 'status' | 'customers' | 'haircuts' | 'gallery' | 'analytics') => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({ onQuickNavigate }) => {
  const { liveStatus, stats, haircuts, gallery, addWalkInCustomer, completeCustomerService } = useSalon();
  const statusMeta = CROWD_STATUS_META[liveStatus.level];
  const inSalon = liveStatus.inSalonCount ?? liveStatus.chairsActive;

  const weeklyTotal = useMemo(
    () => stats.weeklyData.reduce((acc, d) => acc + d.customers, 0),
    [stats.weeklyData]
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F4EBDD]">Salon Overview</h2>
        <p className="mt-1 text-sm text-[#F4EBDD]/75">
          Quick snapshot of your local demo state. Any changes here reflect immediately on the
          customer website.
        </p>
      </div>

      {/* Top KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <button
          type="button"
          onClick={() => onQuickNavigate('status')}
          className="glass-surface cursor-pointer rounded-2xl p-5 text-left transition hover:border-[#C6A66B]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#F4EBDD]/75">Current Crowd Status</span>
            <Activity className="h-4 w-4 text-[#C6A66B]" />
          </div>
          <div className="mt-3 flex items-center gap-2.5">
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: statusMeta.colorHex }}
            />
            <span
              className="font-display text-xl font-bold"
              style={{ color: statusMeta.colorHex }}
            >
              {statusMeta.label}
            </span>
          </div>
          <p className="mt-1.5 text-xs text-[#F4EBDD]/70">Wait: {liveStatus.estimatedWait}</p>
        </button>

        <button
          type="button"
          onClick={() => onQuickNavigate('customers')}
          className="glass-surface cursor-pointer rounded-2xl p-5 text-left transition hover:border-[#C6A66B]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#F4EBDD]/75">Today&apos;s Customers</span>
            <Users className="h-4 w-4 text-[#C6A66B]" />
          </div>
          <p className="font-display mt-2 text-3xl font-bold text-[#F4EBDD]">{stats.todayCount}</p>
          <p className="mt-1 text-xs text-[#F4EBDD]/70">Yesterday: {stats.yesterdayCount}</p>
        </button>

        <button
          type="button"
          onClick={() => onQuickNavigate('analytics')}
          className="glass-surface cursor-pointer rounded-2xl p-5 text-left transition hover:border-[#C6A66B]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#F4EBDD]/75">Weekly Customers</span>
            <BarChart3 className="h-4 w-4 text-[#C6A66B]" />
          </div>
          <p className="font-display mt-2 text-3xl font-bold text-[#F4EBDD]">{weeklyTotal}</p>
          <p className="mt-1 text-xs text-[#F4EBDD]/70">Monthly: {stats.monthlyCount}</p>
        </button>

        <div className="glass-surface rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#F4EBDD]/75">Catalog &amp; Gallery</span>
            <Scissors className="h-4 w-4 text-[#C6A66B]" />
          </div>
          <p className="font-display mt-2 text-3xl font-bold text-[#F4EBDD]">
            {haircuts.length} / {gallery.length}
          </p>
          <div className="mt-1.5 flex gap-3 text-xs font-semibold text-[#C6A66B]">
            <button
              type="button"
              onClick={() => onQuickNavigate('haircuts')}
              className="cursor-pointer hover:underline"
            >
              Manage Styles
            </button>
            <button
              type="button"
              onClick={() => onQuickNavigate('gallery')}
              className="cursor-pointer hover:underline"
            >
              Manage Gallery
            </button>
          </div>
        </div>
      </div>

      {/* Quick Walk-in Crowd Bar */}
      <div className="glass-surface flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C6A66B]">
            Quick Walk-In Crowd Control
          </p>
          <p className="mt-1 text-sm text-[#F4EBDD]">
            Currently <strong className="text-[#C6A66B]">{inSalon} customers</strong> in salon •
            Public status: <strong style={{ color: statusMeta.colorHex }}>{statusMeta.label}</strong>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => addWalkInCustomer(1)}
            className="gold-gradient-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold"
          >
            <UserPlus className="h-4 w-4" />
            +1 Add Customer
          </button>
          <button
            type="button"
            onClick={() => completeCustomerService(1)}
            disabled={inSalon <= 0}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#8B7355]/45 bg-[#111315]/80 px-4 py-2.5 text-xs font-semibold text-[#F4EBDD] disabled:opacity-40"
          >
            <UserCheck className="h-4 w-4 text-[#C6A66B]" />
            -1 Customer Done
          </button>
        </div>
      </div>

      {/* Quick Action Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="glass-surface rounded-3xl p-6">
          <h3 className="font-display text-lg font-bold text-[#F4EBDD]">Phase 1 Demo Architecture</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#F4EBDD]/75">
            All updates made here are stored in React state and{' '}
            <code className="rounded bg-[#111315] px-1.5 py-0.5 text-xs text-[#C6A66B]">
              localStorage
            </code>
            . In Phase 2, these controls will connect directly to Supabase Realtime &amp; Storage.
          </p>
        </div>

        <div className="glass-surface flex items-center justify-between rounded-3xl p-6">
          <div>
            <h3 className="font-display text-lg font-bold text-[#F4EBDD]">Quick Media Count</h3>
            <p className="mt-1 text-sm text-[#F4EBDD]/75">
              {haircuts.length} active haircut styles &amp; {gallery.length} portfolio photos.
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C6A66B]/40 bg-[#111315] text-[#C6A66B]">
            <Image className="h-6 w-6" />
          </div>
        </div>
      </div>
    </div>
  );
};
