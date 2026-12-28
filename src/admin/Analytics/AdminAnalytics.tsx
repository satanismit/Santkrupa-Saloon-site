import React, { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, TrendingDown, TrendingUp } from 'lucide-react';
import { useSalon } from '../../context/SalonContext';

export const AdminAnalytics: React.FC = () => {
  const { stats } = useSalon();

  const weeklyTotal = useMemo(
    () => stats.weeklyData.reduce((sum, d) => sum + d.customers, 0),
    [stats.weeklyData]
  );

  const busiest = useMemo(
    () =>
      stats.weeklyData.reduce((max, d) => (d.customers > max.customers ? d : max), stats.weeklyData[0]),
    [stats.weeklyData]
  );

  const quietest = useMemo(
    () =>
      stats.weeklyData.reduce((min, d) => (d.customers < min.customers ? d : min), stats.weeklyData[0]),
    [stats.weeklyData]
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F4EBDD]">Salon Analytics</h2>
        <p className="mt-1 text-sm text-[#F4EBDD]/75">
          Weekly and monthly sample performance metrics for owner review.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="glass-surface rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#F4EBDD]/75">
            <span>Weekly Volume</span>
            <BarChart3 className="h-4 w-4 text-[#C6A66B]" />
          </div>
          <p className="font-display mt-2 text-3xl font-bold text-[#F4EBDD]">{weeklyTotal}</p>
          <p className="mt-1 text-xs font-medium text-[#C6A66B]">Monthly total: {stats.monthlyCount}</p>
        </div>

        <div className="glass-surface rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#F4EBDD]/75">
            <span>Busiest Day</span>
            <TrendingUp className="h-4 w-4 text-[#C6A66B]" />
          </div>
          <p className="font-display mt-2 text-2xl font-bold text-[#F4EBDD]">{busiest.day}</p>
          <p className="mt-1 text-xs text-[#F4EBDD]/70">{busiest.customers} customers</p>
        </div>

        <div className="glass-surface rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#F4EBDD]/75">
            <span>Least Busy Day</span>
            <TrendingDown className="h-4 w-4 text-[#C6A66B]" />
          </div>
          <p className="font-display mt-2 text-2xl font-bold text-[#F4EBDD]">{quietest.day}</p>
          <p className="mt-1 text-xs text-[#F4EBDD]/70">{quietest.customers} customers</p>
        </div>
      </div>

      <div className="glass-panel rounded-3xl p-6 text-[#F4EBDD]">
        <h3 className="font-display mb-4 text-lg font-bold text-[#F4EBDD]">
          Weekly Customer Distribution (Demo Data)
        </h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.weeklyData} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,115,85,0.22)" vertical={false} />
              <XAxis dataKey="shortDay" stroke="#F4EBDD" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#F4EBDD" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                cursor={{ fill: 'rgba(198,166,107,0.12)' }}
                contentStyle={{
                  backgroundColor: '#111315',
                  border: '1px solid #C6A66B',
                  borderRadius: '14px',
                  color: '#F4EBDD',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="customers" fill="#C6A66B" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
