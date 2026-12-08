import React from 'react';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';
import { KrmLogo } from './KrmLogo';

interface FooterProps {
  theme?: 'dark' | 'light';
}

const NAV_ITEMS = [
  { label: 'Group Ecosystem', href: '#ecosystem' },
  { label: 'Technologies', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process & Stack', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC<FooterProps> = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-white border-t border-slate-200/80 overflow-hidden">
      {/* Subtle Top Blue Accent Hairline & Soft Ambient Glow */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#0A7CFF]/45 to-transparent" />
      <div className="absolute -bottom-28 left-1/2 -translate-x-1/2 w-[720px] h-[220px] rounded-full bg-blue-500/[0.04] blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-9">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-slate-200/75">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#"
              aria-label="KRM Group Home"
              className="inline-block focus:outline-none"
            >
              <KrmLogo variant="group" theme="light" markHeight="h-12 sm:h-14" />
            </a>

            <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
              {SITE_CONFIG.tagline}
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/80 border border-blue-200/70 text-[11px] font-mono font-medium text-[#0055D4]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0A7CFF]" />
              Privately Owned • Sri Lanka
            </div>
          </div>

          {/* Column 2: Group Companies */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#03153E] font-semibold">
              Our Companies
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#services"
                  className="group flex items-center justify-between gap-2 py-0.5 text-slate-600 hover:text-[#0055D4] transition-colors"
                >
                  <span className="font-medium">KRM Technologies</span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Active
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="#ecosystem"
                  className="group flex items-center justify-between gap-2 py-0.5 text-slate-600 hover:text-[#0055D4] transition-colors"
                >
                  <span className="font-medium">KRM Express</span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-amber-50 text-amber-700 border border-amber-200/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    Coming Soon
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#03153E] font-semibold">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-[#0055D4] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#03153E] font-semibold">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex items-center gap-3 hover:text-[#0055D4] transition-colors group"
                >
                  <span className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 group-hover:bg-[#0055D4] group-hover:border-[#0055D4] text-[#0055D4] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <Mail className="w-3.5 h-3.5" />
                  </span>
                  <span className="truncate">{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-[#0055D4] transition-colors group"
                >
                  <span className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 group-hover:bg-[#0055D4] group-hover:border-[#0055D4] text-[#0055D4] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                  <span>{SITE_CONFIG.contact.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 text-[#0055D4] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <span className="text-xs sm:text-sm leading-snug text-slate-600">
                  {SITE_CONFIG.contact.location}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean Bottom Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {currentYear}{' '}
            <strong className="font-semibold text-[#03153E]">KRM Group</strong>. All Rights
            Reserved.
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="#services"
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-50 hover:bg-blue-50/70 border border-slate-200/90 hover:border-blue-300/80 transition-colors"
            >
              <KrmLogo variant="mark" theme="light" markHeight="h-3.5" />
              <span>
                Engineered by{' '}
                <strong className="font-semibold text-[#0055D4]">KRM Technologies</strong>{' '}
                <span className="text-slate-300">·</span> A{' '}
                <strong className="font-semibold text-[#03153E]">KRM Group</strong> Company
              </span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-8 h-8 rounded-full bg-slate-50 hover:bg-[#0055D4] border border-slate-200/90 hover:border-[#0055D4] text-slate-600 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
