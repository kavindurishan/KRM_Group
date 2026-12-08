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

function sanitizeVentures(items: VentureItem[]): VentureItem[] {
  const cleaned = items.map((v) => ({
    ...v,
    description: v.description.replace(
      'architect, design, and ship production-grade web applications, corporate sites, and cross-platform mobile apps',
      'architect, build, and ship production-grade web applications, corporate sites, and mobile applications'
    ),
    focusAreas: v.focusAreas
      .filter((area) => !/ui\/ux|mvp|saas/i.test(area))
      .map((area) =>
        /ios|android/i.test(area)
          ? 'Mobile Application Development'
          : area.replace(/Service Governance/gi, 'Service Standards')
      ),
  }));

  for (const staticVenture of KRM_VENTURES) {
    if (!cleaned.some((v) => v.id === staticVenture.id)) {
      cleaned.push(staticVenture);
    }
  }

  return cleaned;
}

function sanitizeProjects(items: ProjectItem[]): ProjectItem[] {
  return items.map((p) => ({
    ...p,
    subtitle: p.subtitle.replace(/\bSaaS\s+/gi, ''),
    description: p.description.replace(/UI token generation/gi, 'schema validation'),
    highlights: p.highlights.map((h) =>
      h
        .replace(/mobile UI/gi, 'mobile application')
        .replace(/ready for public SaaS expansion/gi, 'built for team-wide scalability')
    ),
  }));
}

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
          setProjects(sanitizeProjects(data.projects));
        }
        if (Array.isArray(data.ventures) && data.ventures.length > 0) {
          setVentures(sanitizeVentures(data.ventures));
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
