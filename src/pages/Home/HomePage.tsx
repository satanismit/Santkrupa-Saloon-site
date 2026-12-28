import React, { useCallback, useEffect, useState } from 'react';
import { DesktopNavbar } from '../../components/Navbar/DesktopNavbar';
import { MobileTopBar } from '../../components/UI/MobileTopBar';
import { MobileBottomNav } from '../../components/BottomNavigation/MobileBottomNav';
import { HeroSection } from '../../components/Hero/HeroSection';
import { LiveStatusSection } from '../../components/LiveStatus/LiveStatusSection';
import { HaircutStylesSection } from '../../components/HaircutStyles/HaircutStylesSection';
import { GallerySection } from '../../components/Gallery/GallerySection';
import { CustomerStatsSection } from '../../components/CustomerStats/CustomerStatsSection';
import { ContactSection } from '../../components/Contact/ContactSection';
import { Footer } from '../../components/Footer/Footer';
import { PWAInstallBanner } from '../../components/UI/PWAInstallBanner';
import type { MobileTab } from '../../types/salon';

interface HomePageProps {
  onOpenAdmin: () => void;
}

const SECTION_IDS: MobileTab[] = ['home', 'status', 'styles', 'gallery', 'contact'];

export const HomePage: React.FC<HomePageProps> = ({ onOpenAdmin }) => {
  const [activeTab, setActiveTab] = useState<MobileTab>('home');

  const scrollToSection = useCallback((tab: MobileTab) => {
    setActiveTab(tab);
    const el = document.getElementById(tab);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as MobileTab;
          if (SECTION_IDS.includes(id)) {
            setActiveTab(id);
          }
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#111315] via-[#171615] to-[#111315] text-[#F4EBDD]">
      <DesktopNavbar
        activeTab={activeTab}
        onNavigate={scrollToSection}
        onOpenAdmin={onOpenAdmin}
      />
      <MobileTopBar
        onOpenAdmin={onOpenAdmin}
        onStatusTap={() => scrollToSection('status')}
      />

      <main>
        <HeroSection
          onCheckStatus={() => scrollToSection('status')}
          onExploreStyles={() => scrollToSection('styles')}
        />
        <LiveStatusSection />
        <HaircutStylesSection />
        <GallerySection />
        <CustomerStatsSection />
        <ContactSection />
      </main>

      <Footer onNavigate={scrollToSection} onOpenAdmin={onOpenAdmin} />
      <PWAInstallBanner />
      <MobileBottomNav activeTab={activeTab} onSelectTab={scrollToSection} />
    </div>
  );
};
