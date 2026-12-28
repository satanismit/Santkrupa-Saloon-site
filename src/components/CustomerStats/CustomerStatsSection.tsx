import React, { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, Calendar, Sparkles, TrendingDown, TrendingUp, Users } from 'lucide-react';
import { useSalon } from '../../context/SalonContext';
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';

export const CustomerStatsSection: React.FC = () => {
  const { stats } = useSalon();

  const weeklyTotal = useMemo(
    () => stats.weeklyData.reduce((sum, d) => sum + d.customers, 0),
    [stats.weeklyData]
  );

  const busiestDay = useMemo(
    () =>
      stats.weeklyData.reduce((max, d) => (d.customers > max.customers ? d : max), stats.weeklyData[0]),
    [stats.weeklyData]
  );

  const leastBusyDay = useMemo(
    () =>
      stats.weeklyData.reduce((min, d) => (d.customers < min.customers ? d : min), stats.weeklyData[0]),
    [stats.weeklyData]
  );

  const animToday = useAnimatedCounter(stats.todayCount);
  const animYesterday = useAnimatedCounter(stats.yesterdayCount);
  const animWeekly = useAnimatedCounter(weeklyTotal);
  const animMonthly = useAnimatedCounter(stats.monthlyCount);

  return (
    <section id="stats" className="relative py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C6A66B]/40 bg-[#292522] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#C6A66B]">
              <BarChart3 className="h-3.5 w-3.5" />
              Salon Traffic Insights
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-[#F4EBDD] sm:text-4xl">
              Daily &amp; Weekly Customer Statistics
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#F4EBDD]/75 sm:text-base">
              See which days are calmest for a relaxed visit. Figures below are{' '}
              <span className="font-semibold text-[#C6A66B]">sample demo data</span> synced with the
              Owner Demo Dashboard.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-[#8B7355]/40 bg-[#292522] px-3.5 py-2 text-xs font-medium text-[#F4EBDD]">
            <Sparkles className="h-3.5 w-3.5 text-[#C6A66B]" />
            <span>Predictive Peak Forecast — Planned for Phase 2</span>
          </div>
        </div>

        {/* 4 Summary Metric Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="glass-surface rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#F4EBDD]/75">Today&apos;s Customers</span>
              <Users className="h-4 w-4 text-[#C6A66B]" />
            </div>
            <p className="font-display mt-2 text-3xl font-bold text-[#F4EBDD]">{animToday}</p>
            <span className="mt-1 inline-block text-[11px] font-semibold text-[#C6A66B]">
              Live demo counter
            </span>
          </div>

          <div className="glass-surface rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#F4EBDD]/75">Yesterday</span>
              <Calendar className="h-4 w-4 text-[#C6A66B]" />
            </div>
            <p className="font-display mt-2 text-3xl font-bold text-[#F4EBDD]">{animYesterday}</p>
            <span className="mt-1 inline-block text-[11px] text-[#F4EBDD]/70">Completed visits</span>
          </div>

          <div className="glass-surface rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#F4EBDD]/75">Weekly Total</span>
              <TrendingUp className="h-4 w-4 text-[#C6A66B]" />
            </div>
            <p className="font-display mt-2 text-3xl font-bold text-[#F4EBDD]">{animWeekly}</p>
            <span className="mt-1 inline-block text-[11px] text-[#F4EBDD]/70">Mon – Sun sample</span>
          </div>

          <div className="glass-surface rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#F4EBDD]/75">Monthly Total</span>
              <BarChart3 className="h-4 w-4 text-[#C6A66B]" />
            </div>
            <p className="font-display mt-2 text-3xl font-bold text-[#F4EBDD]">{animMonthly}</p>
            <span className="mt-1 inline-block text-[11px] text-[#F4EBDD]/70">
              30-day demo volume
            </span>
          </div>
        </div>

        {/* Chart + Highlights */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="glass-panel rounded-3xl p-5 sm:p-6 lg:col-span-8">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-[#F4EBDD]">
                  Weekly Customer Volume
                </h3>
                <p className="text-xs text-[#F4EBDD]/70">Sample weekly distribution (Demo Data)</p>
              </div>
              <span className="rounded-full bg-[#C6A66B] px-3 py-1 text-xs font-bold text-[#111315]">
                Demo Data
              </span>
            </div>

            <div className="h-64 w-full sm:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={stats.weeklyData}
                  margin={{ top: 10, right: 8, left: -18, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,115,85,0.22)" vertical={false} />
                  <XAxis
                    dataKey="shortDay"
                    stroke="#F4EBDD"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#F4EBDD"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(198,166,107,0.12)' }}
                    contentStyle={{
                      backgroundColor: '#111315',
                      border: '1px solid #C6A66B',
                      borderRadius: '14px',
                      color: '#F4EBDD',
                      fontSize: '12px',
                    }}
                    formatter={(value) => [`${value} customers`, 'Visits']}
                  />
                  <Bar dataKey="customers" radius={[10, 10, 0, 0]}>
                    {stats.weeklyData.map((entry) => (
                      <Cell
                        key={entry.day}
                        fill={
                          entry.day === busiestDay.day
                            ? '#C6A66B'
                            : entry.day === leastBusyDay.day
                            ? '#8B7355'
                            : '#F4EBDD'
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Busiest / Least Busy Insights */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="glass-surface flex-1 rounded-3xl p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C6A66B] text-[#111315]">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#F4EBDD]/70">Busiest Day</p>
                  <p className="font-display text-xl font-bold text-[#F4EBDD]">{busiestDay.day}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-[#F4EBDD]/80">
                Peak traffic averages{' '}
                <span className="font-bold text-[#C6A66B]">{busiestDay.customers} customers</span>.
                Check Live Status before heading in on weekends.
              </p>
            </div>

            <div className="glass-surface flex-1 rounded-3xl p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8B7355]/50 bg-[#111315] text-[#C6A66B]">
                  <TrendingDown className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#F4EBDD]/70">Least Busy Day</p>
                  <p className="font-display text-xl font-bold text-[#F4EBDD]">{leastBusyDay.day}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-[#F4EBDD]/80">
                Quietest day with around{' '}
                <span className="font-bold text-[#C6A66B]">
                  {leastBusyDay.customers} customers
                </span>{' '}
                — ideal for zero-wait walk-ins.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
