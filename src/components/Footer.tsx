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
              {SITE_CONFIG.tagline} Home to <strong>KRM Technologies</strong>—delivering custom web
              applications, mobile apps, and scalable software platforms.
            </p>
            <div className="pt-1 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200">Email:</span>{' '}
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-blue-600">
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200">WhatsApp:</span>{' '}
                <a
                  href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600"
                >
                  {SITE_CONFIG.contact.phone}
                </a>
              </div>
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-200">Address:</span>{' '}
                {SITE_CONFIG.contact.location}
              </div>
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
                  KRM Group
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

          {/* Active Capabilities */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
              KRM Technologies Focus
            </div>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-center justify-between">
                <span>Custom Web Applications</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-sky-400">
                  WEB
                </span>
              </li>
              <li className="flex items-center justify-between">
                <span>Mobile App Development</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-sky-400">
                  MOBILE
                </span>
              </li>
              <li className="flex items-center justify-between">
                <span>Business & E-Commerce Sites</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-sky-400">
                  CLIENT
                </span>
              </li>
              <li className="flex items-center justify-between">
                <span>SaaS & Cloud Engineering</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-sky-400">
                  FULL-STACK
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Official Stamp */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div>© {currentYear} KRM Group. All Rights Reserved.</div>
          <a
            href="#"
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/40 transition-colors"
          >
            <KrmLogo variant="mark" theme={theme} markHeight="h-3.5" />
            <span>
              Engineered by{' '}
              <strong className="font-semibold text-[#03153E] dark:text-sky-400">
                KRM Technologies
              </strong>{' '}
              <span className="text-slate-400 dark:text-slate-500">·</span> A{' '}
              <strong className="font-semibold text-[#03153E] dark:text-slate-200">
                KRM Group
              </strong>{' '}
              Company
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};
