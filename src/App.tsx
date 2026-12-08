import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GroupEcosystem } from './components/GroupEcosystem';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessAndStack } from './components/ProcessAndStack';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { KrmIntroSplash } from './components/KrmIntroSplash';
import { AdminApp } from './admin/AdminApp';
import {
  KRM_SERVICES,
  KRM_VENTURES,
  PORTFOLIO_PROJECTS,
  ProjectItem,
  ServiceItem,
  SITE_CONFIG,
  SiteSettings,
  VentureItem,
} from './data/siteData';
import { fetchSiteContent } from './services/api';

function isAdminPath(pathname: string): boolean {
  return pathname === '/admin' || pathname.startsWith('/admin/');
}

export const App: React.FC = () => {
  const [adminRoute, setAdminRoute] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isAdminPath(window.location.pathname) : false
  );
  const [projects, setProjects] = useState<ProjectItem[]>(PORTFOLIO_PROJECTS);
  const [ventures, setVentures] = useState<VentureItem[]>(KRM_VENTURES);
  const [services, setServices] = useState<ServiceItem[]>(KRM_SERVICES);
  const [siteConfig, setSiteConfig] = useState<SiteSettings>(SITE_CONFIG);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    localStorage.removeItem('krm-theme');

    const handlePopState = () => {
      setAdminRoute(isAdminPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (adminRoute) return;

    let cancelled = false;

    fetchSiteContent()
      .then((data) => {
        if (cancelled) return;
        if (Array.isArray(data.projects)) {
          setProjects(data.projects);
        }
        if (Array.isArray(data.ventures) && data.ventures.length > 0) {
          setVentures(data.ventures);
        }
        if (Array.isArray(data.services) && data.services.length > 0) {
          setServices(data.services);
        }
        if (data.settings) {
          setSiteConfig({
            ...SITE_CONFIG,
            ...data.settings,
            heroHeadline: {
              ...SITE_CONFIG.heroHeadline,
              ...(data.settings.heroHeadline || {}),
            },
            contact: {
              ...SITE_CONFIG.contact,
              ...(data.settings.contact || {}),
            },
            socials: {
              ...SITE_CONFIG.socials,
              ...(data.settings.socials || {}),
            },
            stats:
              Array.isArray(data.settings.stats) && data.settings.stats.length > 0
                ? data.settings.stats
                : SITE_CONFIG.stats,
          });
        }
      })
      .catch(() => {
        // Gracefully retain static fallback data when offline or before backend starts
      });

    return () => {
      cancelled = true;
    };
  }, [adminRoute]);

  if (adminRoute) {
    return (
      <AdminApp
        onExitToSite={() => {
          window.history.pushState({}, '', '/');
          setAdminRoute(false);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <KrmIntroSplash />
      <Navbar />
      <main>
        <Hero theme="light" siteConfig={siteConfig} />
        <GroupEcosystem theme="light" ventures={ventures} />
        <ServicesSection services={services} />
        <PortfolioSection projects={projects} theme="light" />
        <ProcessAndStack />
        <ContactSection siteConfig={siteConfig} />
      </main>
      <Footer theme="light" siteConfig={siteConfig} />
    </div>
  );
};

export default App;
