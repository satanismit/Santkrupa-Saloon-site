import React, { useState } from 'react';
import {
  Activity,
  ArrowLeft,
  BarChart3,
  Image,
  LayoutDashboard,
  LogOut,
  RotateCcw,
  Scissors,
  Users,
} from 'lucide-react';
import { SalonLogo } from '../../components/UI/SalonLogo';
import { useSalon } from '../../context/SalonContext';
import { AdminOverview } from '../../admin/Overview/AdminOverview';
import { StatusManagement } from '../../admin/StatusManagement/StatusManagement';
import { CustomerManagement } from '../../admin/CustomerManagement/CustomerManagement';
import { HaircutManagement } from '../../admin/HaircutManagement/HaircutManagement';
import { GalleryManagement } from '../../admin/GalleryManagement/GalleryManagement';
import { AdminAnalytics } from '../../admin/Analytics/AdminAnalytics';

type AdminSection = 'overview' | 'status' | 'customers' | 'haircuts' | 'gallery' | 'analytics';

interface AdminDashboardPageProps {
  onBackToSite: () => void;
  onLogout: () => void;
}

const NAV_ITEMS: {
  id: AdminSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'status', label: 'Live Status', icon: Activity },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'haircuts', label: 'Haircuts', icon: Scissors },
  { id: 'gallery', label: 'Gallery', icon: Image },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  onBackToSite,
  onLogout,
}) => {
  const [section, setSection] = useState<AdminSection>('overview');
  const { resetDemoData } = useSalon();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#111315] via-[#171615] to-[#111315] text-[#F4EBDD]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#8B7355]/25 bg-[#111315]/95 backdrop-blur-xl pt-safe">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <SalonLogo size="sm" />
            <span className="hidden rounded-full border border-[#C6A66B]/45 bg-[#292522] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#C6A66B] sm:inline-block">
              Owner Demo
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToSite}
              className="gold-gradient-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Customer Site</span>
            </button>

            <button
              type="button"
              onClick={resetDemoData}
              title="Reset demo data"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#8B7355]/45 bg-[#292522] px-3 py-2 text-xs font-medium text-[#F4EBDD] transition hover:border-[#C6A66B]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#C6A66B]" />
              <span className="hidden sm:inline">Reset Demo</span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              title="Exit Admin Demo"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#8B7355]/45 bg-[#292522] px-3 py-2 text-xs font-medium text-[#F4EBDD] transition hover:border-red-400/50 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Exit</span>
            </button>
          </div>
        </div>

        {/* Mobile Horizontal Section Switcher */}
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-t border-[#8B7355]/20 px-4 py-2 lg:hidden">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'gold-gradient-btn'
                    : 'bg-[#292522] text-[#F4EBDD]/80'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="glass-surface sticky top-24 space-y-1.5 rounded-3xl p-4">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? 'gold-gradient-btn shadow-[0_8px_20px_rgba(198,166,107,0.2)]'
                      : 'text-[#F4EBDD]/75 hover:bg-[#111315]/60 hover:text-[#F4EBDD]'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${active ? 'text-[#111315]' : 'text-[#C6A66B]'}`} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-9">
          {section === 'overview' && <AdminOverview onQuickNavigate={setSection} />}
          {section === 'status' && <StatusManagement />}
          {section === 'customers' && <CustomerManagement />}
          {section === 'haircuts' && <HaircutManagement />}
          {section === 'gallery' && <GalleryManagement />}
          {section === 'analytics' && <AdminAnalytics />}
        </main>
      </div>
    </div>
  );
};
