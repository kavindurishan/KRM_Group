import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { KrmLogo } from './KrmLogo';

const NAV_LINKS = [
  { id: 'ecosystem', label: 'Group Ecosystem', href: '#ecosystem' },
  { id: 'services', label: 'Technologies', href: '#services' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'process', label: 'Process & Stack', href: '#process' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const updateNavState = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20);

      // Highlight Contact when scrolled to the bottom of the page
      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveSection('contact');
        return;
      }

      const probeY = scrollY + 140;
      let current = '';

      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top + scrollY;
          if (probeY >= top) {
            current = item.id;
          }
        }
      }

      setActiveSection(current);
    };

    updateNavState();
    window.addEventListener('scroll', updateNavState, { passive: true });
    window.addEventListener('resize', updateNavState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateNavState);
      window.removeEventListener('resize', updateNavState);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-2.5 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-lg shadow-slate-900/5'
          : 'py-4 sm:py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Prominent Brand Lockup */}
        <a
          href="#"
          onClick={() => setActiveSection('')}
          className="flex items-center gap-4 group focus:outline-none"
          aria-label="KRM Group Home"
        >
          <KrmLogo
            variant="group"
            theme="light"
            markHeight={
              scrolled
                ? 'h-10 sm:h-12 transition-all duration-300'
                : 'h-12 sm:h-14 lg:h-16 transition-all duration-300'
            }
          />
          <div className="hidden xl:flex items-center border-l border-slate-300 pl-4 py-1">
            <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 font-semibold">
              Group of Companies
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveSection(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 py-2 rounded-lg text-sm transition-all duration-200 ${
                  isActive
                    ? 'font-semibold text-[#0055D4] bg-blue-50/90'
                    : 'font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-100/80'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-3 right-3 bottom-0.5 h-[2.5px] rounded-full bg-gradient-to-r from-[#031B4E] via-[#0055D4] to-[#0A7CFF] transition-all duration-300 ${
                    isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            onClick={() => setActiveSection('contact')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#04246A] via-[#0055D4] to-[#0A7CFF] hover:brightness-110 shadow-md shadow-blue-600/25 transition-all"
          >
            Start a Project
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Open navigation menu"
            className="p-2 rounded-lg border border-slate-200 bg-slate-100 text-slate-800"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-3 mx-4 rounded-2xl p-4 bg-white/95 backdrop-blur-xl border border-slate-200 shadow-2xl">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileOpen(false);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm transition-colors ${
                    isActive
                      ? 'font-semibold text-[#0055D4] bg-blue-50 border border-blue-200/80'
                      : 'font-medium text-slate-800 hover:bg-blue-50/70'
                  }`}
                >
                  <span
                    className={`w-1 h-4 rounded-full transition-colors ${
                      isActive ? 'bg-[#0A7CFF]' : 'bg-transparent'
                    }`}
                  />
                  <span>{item.label}</span>
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => {
                setActiveSection('contact');
                setMobileOpen(false);
              }}
              className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#04246A] to-[#0A7CFF]"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
