import React from 'react';
import { SITE_CONFIG } from '../data/siteData';
import { KrmLogo } from './KrmLogo';

interface FooterProps {
  theme: 'dark' | 'light';
}

export const Footer: React.FC<FooterProps> = ({ theme }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-[#030917] border-t border-slate-200/80 dark:border-slate-900 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-slate-200/70 dark:border-slate-800/80">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <KrmLogo variant="group" theme={theme} markHeight="h-14 sm:h-16 lg:h-20" />
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              {SITE_CONFIG.tagline} Home to <strong>KRM Technologies</strong> and upcoming digital
              ventures engineered for lasting impact.
            </p>
            <div className="pt-1 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400">
              <span>Flagship Division:</span>
              <strong className="text-[#03153E] dark:text-sky-400">KRM Technologies</strong>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
              Navigation
            </div>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <a href="#ecosystem" className="hover:text-blue-600 dark:hover:text-sky-400">
                  Group Ecosystem
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-blue-600 dark:hover:text-sky-400">
                  KRM Technologies
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-blue-600 dark:hover:text-sky-400">
                  Featured Portfolio
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-blue-600 dark:hover:text-sky-400">
                  Process & Tech Stack
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-blue-600 dark:hover:text-sky-400">
                  Start a Project
                </a>
              </li>
            </ul>
          </div>

          {/* Ecosystem Divisions */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
              KRM Group Divisions
            </div>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-center justify-between">
                <span>KRM Technologies</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-sky-400">
                  ACTIVE
                </span>
              </li>
              <li className="flex items-center justify-between">
                <span>KRM Labs (Product Studio)</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                  IN-HOUSE
                </span>
              </li>
              <li className="flex items-center justify-between">
                <span>KRM Digital & Brand Studio</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                  ROADMAP
                </span>
              </li>
              <li className="flex items-center justify-between">
                <span>KRM Next Ventures</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                  VISION
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Official Stamp */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div>© {currentYear} KRM Group. All rights reserved.</div>
          <div className="font-mono">
            Designed & Engineered by{' '}
            <span className="font-semibold text-[#03153E] dark:text-sky-400">
              KRM Technologies
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
