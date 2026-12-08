import React from 'react';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG, SiteSettings } from '../data/siteData';
import { KrmLogo } from './KrmLogo';

interface FooterProps {
  theme?: 'dark' | 'light';
  siteConfig?: SiteSettings;
}

const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M13.5 22v-8.2h2.76l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14A22.9 22.9 0 0 0 14.31 4c-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32Z" />
  </svg>
);

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A1.97 1.97 0 0 0 3.28 4.97c0 1.09.88 1.97 1.97 1.97a1.97 1.97 0 0 0 0-3.94ZM20.44 13.42c0-3.47-1.85-5.08-4.33-5.08-1.99 0-2.89 1.1-3.39 1.87V8.5H9.34c.04 1.06 0 11.5 0 11.5h3.38v-6.42c0-.34.03-.69.13-.93.27-.69.89-1.4 1.93-1.4 1.36 0 1.91 1.04 1.91 2.56V20h3.38v-6.58h.37Z" />
  </svg>
);

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.031 2C6.508 2 2.023 6.485 2.023 12.007c0 1.766.461 3.49 1.337 5.01L2 22l5.122-1.343a9.97 9.97 0 0 0 4.906 1.287h.004c5.522 0 10.008-4.485 10.008-10.007A9.968 9.968 0 0 0 19.11 4.86 9.967 9.967 0 0 0 12.031 2Zm0 18.254h-.003a8.29 8.29 0 0 1-4.227-1.157l-.303-.18-3.039.797.811-2.963-.197-.314a8.288 8.288 0 0 1-1.273-4.43c0-4.585 3.731-8.316 8.335-8.316 2.226 0 4.318.868 5.891 2.443a8.278 8.278 0 0 1 2.44 5.892c0 4.586-3.732 8.228-8.435 8.228Zm4.568-6.224c-.25-.125-1.48-.73-1.71-.814-.229-.083-.396-.125-.563.125-.166.25-.645.813-.791.98-.146.166-.292.187-.542.062-.25-.125-1.055-.389-2.01-1.24-.743-.663-1.245-1.482-1.39-1.732-.146-.25-.016-.385.11-.51.112-.112.25-.291.374-.437.125-.146.167-.25.25-.417.084-.166.042-.312-.02-.437-.063-.125-.563-1.355-.771-1.855-.203-.487-.41-.421-.563-.429l-.479-.008c-.167 0-.438.062-.667.312-.229.25-.875.855-.875 2.084 0 1.23.896 2.418 1.021 2.585.125.166 1.763 2.692 4.271 3.774.597.258 1.063.412 1.426.527.599.19 1.144.163 1.575.099.481-.072 1.48-.605 1.688-1.189.208-.583.208-1.083.146-1.188-.063-.104-.23-.166-.48-.292Z" />
  </svg>
);

const ECOSYSTEM_LINKS = [
  { label: 'KRM Technologies (Active)', href: '#services' },
  { label: 'KRM Express — Bus Transport', href: '#ecosystem' },
  { label: 'Custom Web Applications', href: '#services' },
  { label: 'Mobile App Development', href: '#services' },
  { label: 'Business & E-Commerce Sites', href: '#services' },
  { label: 'Cloud Hosting & Support', href: '#services' },
];

const QUICK_NAV = [
  { label: 'Home Overview', href: '#' },
  { label: 'Group Ecosystem', href: '#ecosystem' },
  { label: 'KRM Technologies', href: '#services' },
  { label: 'Featured Portfolio', href: '#portfolio' },
  { label: 'Process & Tech Stack', href: '#process' },
  { label: 'Contact & Inquiries', href: '#contact' },
];

const BOTTOM_STRIP_LINKS = [
  { label: 'Corporate Overview', href: '#ecosystem' },
  { label: 'Technology Solutions', href: '#services' },
  { label: 'KRM Express Venture', href: '#ecosystem' },
  { label: 'Delivered Platforms', href: '#portfolio' },
  { label: 'Engineering Standards', href: '#process' },
];

export const Footer: React.FC<FooterProps> = ({ siteConfig = SITE_CONFIG }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#070B13] text-slate-400 pt-16 pb-10 overflow-hidden border-t border-slate-800/70">
      {/* Soft Diffused Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-[440px] h-[280px] rounded-full bg-[#0A7CFF]/[0.07] blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/4 w-[460px] h-[220px] rounded-full bg-blue-500/[0.05] blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 5-Column Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.45fr_1.15fr_1fr_1.05fr_1.5fr] gap-10 lg:gap-7">
          {/* Column 1: Brand Lockup, Description & Official Badge */}
          <div className="space-y-4">
            <a href="#" aria-label="KRM Group Home" className="inline-block focus:outline-none">
              <KrmLogo variant="group" theme="dark" markHeight="h-11 sm:h-12" />
            </a>

            <div className="space-y-2 pt-0.5">
              <div className="w-36 h-[1.5px] bg-gradient-to-r from-[#0A7CFF] via-[#38BDF8]/60 to-transparent" />
              <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#38BDF8] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                Privately Held Group
              </div>
            </div>

            <p className="text-xs leading-[1.7] text-slate-400 pr-2">
              Privately owned parent holding group in Sri Lanka. Uniting active digital engineering
              through KRM Technologies with our upcoming KRM Express passenger bus transport
              venture.
            </p>

            <div className="pt-1 space-y-2">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0A7CFF]/[0.07] border border-[#0A7CFF]/25">
                <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider leading-tight text-[#38BDF8]">
                  <div>Privately Owned Group</div>
                  <div className="text-sky-200/90">KRM Group of Companies</div>
                </div>
              </div>
              <div className="text-[11px] text-slate-500 font-mono">
                Sri Lanka • Active &amp; Upcoming Ventures
              </div>
            </div>
          </div>

          {/* Column 2: Group Ecosystem & Divisions */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-display font-bold uppercase tracking-[0.14em] text-[#38BDF8]">
              Group Ecosystem
            </h4>
            <ul className="space-y-3 text-xs text-slate-400">
              {ECOSYSTEM_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-display font-bold uppercase tracking-[0.14em] text-[#38BDF8]">
              Quick Navigation
            </h4>
            <ul className="space-y-3 text-xs text-slate-400">
              {QUICK_NAV.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect With Us */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-display font-bold uppercase tracking-[0.14em] text-[#38BDF8]">
              Connect With Us
            </h4>
            <p className="text-xs leading-[1.7] text-slate-400">
              Follow KRM Group on official channels for company updates, delivered platforms, and
              upcoming KRM Express launch announcements.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KRM Group Facebook"
                className="w-9 h-9 rounded-xl bg-[#0F1626] border border-slate-800 hover:border-[#38BDF8]/50 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KRM Group WhatsApp"
                className="w-9 h-9 rounded-xl bg-[#0F1626] border border-slate-800 hover:border-[#25D366]/50 text-slate-300 hover:text-[#25D366] flex items-center justify-center transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KRM Group LinkedIn"
                className="w-9 h-9 rounded-xl bg-[#0F1626] border border-slate-800 hover:border-[#38BDF8]/50 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 5: Corporate Contact Desk (4 Stacked Pill Cards) */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-display font-bold uppercase tracking-[0.14em] text-[#38BDF8]">
              Corporate Contact Desk
            </h4>
            <p className="text-xs leading-[1.7] text-slate-400">
              Assisting business partnerships, client software projects &amp; KRM Group venture
              inquiries.
            </p>

            <div className="space-y-2.5 pt-0.5">
              {/* Card 1: General Hotline */}
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#0D1322] border border-slate-800/90 hover:border-slate-700 transition-colors group"
              >
                <span className="w-8 h-8 rounded-full border border-slate-600/80 group-hover:border-[#38BDF8] text-white flex items-center justify-center shrink-0 transition-colors">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400">
                    General Hotline
                  </div>
                  <div className="text-xs font-mono font-bold text-[#38BDF8] tracking-wide">
                    {siteConfig.contact.phone}
                  </div>
                </div>
              </a>

              {/* Card 2: WhatsApp Direct Desk */}
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#0D1322] border border-slate-800/90 hover:border-[#25D366]/40 transition-colors group"
              >
                <span className="w-8 h-8 rounded-full bg-[#25D366]/15 border border-[#25D366]/60 text-[#25D366] flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400">
                    WhatsApp Direct Desk
                  </div>
                  <div className="text-xs font-mono font-bold text-[#34D399] tracking-wide">
                    +{siteConfig.contact.whatsapp}
                  </div>
                </div>
              </a>

              {/* Card 3: Corporate Email */}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#0D1322] border border-slate-800/90 hover:border-slate-700 transition-colors group"
              >
                <span className="w-8 h-8 rounded-full border border-slate-600/80 group-hover:border-[#38BDF8] text-white flex items-center justify-center shrink-0 transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400">
                    Corporate Email
                  </div>
                  <div className="text-xs font-mono text-slate-200 truncate">
                    {siteConfig.contact.email}
                  </div>
                </div>
              </a>

              {/* Card 4: Head Office */}
              <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#0D1322] border border-slate-800/90">
                <span className="w-8 h-8 rounded-full border border-slate-600/80 text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400">
                    Head Office
                  </div>
                  <div className="text-[11px] text-slate-200 leading-snug">
                    {siteConfig.contact.location}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Horizontal Links Strip */}
        <div className="mt-12 py-4 border-y border-slate-800/80 flex flex-wrap items-center gap-x-7 gap-y-2 text-xs font-medium text-slate-300">
          {BOTTOM_STRIP_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hover:text-[#38BDF8] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Bottom Copyright & Clean Inline KRM Signature */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>© {currentYear} KRM Group of Companies. All Rights Reserved.</div>

          <a
            href="#services"
            className="inline-flex items-center gap-2.5 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <KrmLogo variant="mark" theme="dark" markHeight="h-3.5" />
            <span>
              Engineered by{' '}
              <strong className="font-semibold text-[#38BDF8]">KRM Technologies</strong>{' '}
              <span className="text-slate-600">·</span> A{' '}
              <strong className="font-semibold text-white">KRM Group</strong> Company
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};
