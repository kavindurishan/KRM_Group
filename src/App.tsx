import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GroupEcosystem } from './components/GroupEcosystem';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessAndStack } from './components/ProcessAndStack';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { KRM_VENTURES, PORTFOLIO_PROJECTS, ProjectItem, VentureItem } from './data/siteData';
import { fetchSiteContent } from './services/api';

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('krm-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  const [projects, setProjects] = useState<ProjectItem[]>(PORTFOLIO_PROJECTS);
  const [ventures, setVentures] = useState<VentureItem[]>(KRM_VENTURES);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('krm-theme', theme);
  }, [theme]);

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

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="min-h-screen bg-white dark:bg-[#030917] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero theme={theme} />
        <GroupEcosystem theme={theme} ventures={ventures} />
        <ServicesSection />
        <PortfolioSection projects={projects} theme={theme} />
        <ProcessAndStack />
        <ContactSection />
      </main>
      <Footer theme={theme} />
    </div>
  );
};

export default App;
