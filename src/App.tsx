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
import { KRM_VENTURES, PORTFOLIO_PROJECTS, ProjectItem, VentureItem } from './data/siteData';
import { fetchSiteContent } from './services/api';

export const App: React.FC = () => {
  const [projects, setProjects] = useState<ProjectItem[]>(PORTFOLIO_PROJECTS);
  const [ventures, setVentures] = useState<VentureItem[]>(KRM_VENTURES);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    localStorage.removeItem('krm-theme');
  }, []);

  useEffect(() => {
    let cancelled = false;

    fetchSiteContent()
      .then((data) => {
        if (cancelled) return;
        if (Array.isArray(data.projects) && data.projects.length > 0) {
          setProjects(data.projects);
        }
        if (Array.isArray(data.ventures) && data.ventures.length > 0) {
          setVentures(data.ventures);
        }
      })
      .catch(() => {
        // Gracefully retain static fallback data when offline or before backend starts
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <KrmIntroSplash />
      <Navbar />
      <main>
        <Hero theme="light" />
        <GroupEcosystem theme="light" ventures={ventures} />
        <ServicesSection />
        <PortfolioSection projects={projects} theme="light" />
        <ProcessAndStack />
        <ContactSection />
      </main>
      <Footer theme="light" />
    </div>
  );
};

export default App;
