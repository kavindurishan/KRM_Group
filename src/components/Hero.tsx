import React from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Code2,
  Layers,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';
import { KrmLogo } from './KrmLogo';

interface HeroProps {
  theme: 'dark' | 'light';
}

export const Hero: React.FC<HeroProps> = ({ theme }) => {
  return (
    <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
      {/* Ambient Background Architecture */}
      <div
        className={`absolute inset-0 pointer-events-none ${
          theme === 'dark' ? 'bg-krm-grid-dark' : 'bg-krm-grid-light'
        }`}
      />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-blue-600/15 dark:bg-blue-600/20 blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-[420px] h-[420px] rounded-full bg-sky-500/10 dark:bg-blue-500/15 blur-[110px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Executive Pitch */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-mono tracking-wider">
              <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse" />
              {SITE_CONFIG.heroBadge}
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#03153E] dark:text-white">
              {SITE_CONFIG.heroHeadline.prefix}{' '}
              <span className="bg-gradient-to-r from-[#0051D5] via-[#0A7CFF] to-[#38BDF8] bg-clip-text text-transparent">
                {SITE_CONFIG.heroHeadline.highlight}
              </span>{' '}
              {SITE_CONFIG.heroHeadline.suffix}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300/90 max-w-2xl leading-relaxed">
              {SITE_CONFIG.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-[#031B4E] via-[#0055D4] to-[#0A7CFF] hover:brightness-110 shadow-xl shadow-blue-600/25 transition-all"
              >
                Explore Our Work
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#ecosystem"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-[#03153E] dark:text-slate-100 bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 shadow-sm transition-all"
              >
                <Building2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Inside KRM Group
              </a>
            </div>

            {/* Trust Pillars */}
            <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Client & Proprietary Products
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Web & Mobile Engineering
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Scalable Group Architecture
              </span>
            </div>
          </div>

          {/* Right Column: KRM Group Flagship Brand Showcase & Command Card */}
          <div className="lg:col-span-5 relative">
            {/* Ambient Brand Glow Behind Card */}
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-blue-600/20 via-sky-500/15 to-transparent blur-2xl pointer-events-none" />

            <div className="relative rounded-3xl p-6 sm:p-7 bg-white/95 dark:bg-[#071229]/95 backdrop-blur-2xl border border-slate-200/90 dark:border-blue-800/60 shadow-2xl shadow-blue-950/15 dark:shadow-black/60">
              {/* Prominent KRM Group Master Brand Stage */}
              <div className="relative rounded-2xl px-6 py-7 sm:py-8 mb-5 bg-gradient-to-b from-slate-50/90 to-blue-50/50 dark:from-[#040D21] dark:to-[#081738] border border-slate-200/90 dark:border-blue-800/50 flex flex-col items-center justify-center text-center overflow-hidden">
                <div className="absolute inset-x-10 -top-10 h-24 rounded-full bg-blue-500/15 dark:bg-blue-500/25 blur-2xl pointer-events-none" />
                <div className="relative mb-3 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Official Parent Brand • Active Ecosystem
                </div>
                <KrmLogo
                  variant="group"
                  theme={theme}
                  markHeight="h-20 sm:h-24 lg:h-28"
                  className="relative drop-shadow-[0_10px_25px_rgba(10,124,255,0.18)]"
                />
              </div>

              {/* Hierarchy Flow */}
              <div className="space-y-3.5">
                {/* Flagship Division Card */}
                <div className="rounded-2xl p-4 bg-gradient-to-br from-[#041840] via-[#06245E] to-[#093B94] text-white border border-blue-400/25 shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Flagship Tech Arm
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-blue-100">
                      CORE ENGINE
                    </span>
                  </div>
                  <div className="py-2 flex items-center justify-between gap-4">
                    <div>
                      <div className="font-display font-bold text-lg tracking-tight">
                        KRM Technologies
                      </div>
                      <p className="text-xs text-blue-100/80 mt-0.5">
                        Client Web Apps, Mobile Platforms & Custom Software
                      </p>
                    </div>
                    <KrmLogo variant="technologies" theme="dark" markHeight="h-12 sm:h-14" />
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-[11px]">
                    <div className="flex items-center gap-1.5 text-blue-100">
                      <Code2 className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                      <span>Web Apps</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-blue-100">
                      <Smartphone className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                      <span>Mobile</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-blue-100">
                      <Layers className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                      <span>SaaS</span>
                    </div>
                  </div>
                </div>

                {/* Future & Parallel Group Pillars */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl p-3.5 bg-slate-50 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold">
                      In-House Studio
                    </div>
                    <div className="font-display font-bold text-sm text-[#03153E] dark:text-white mt-1">
                      KRM Labs
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Proprietary digital products & micro-SaaS tools.
                    </p>
                  </div>

                  <div className="rounded-2xl p-3.5 bg-slate-50 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-indigo-600 dark:text-sky-400 font-semibold">
                      Expanding Horizon
                    </div>
                    <div className="font-display font-bold text-sm text-[#03153E] dark:text-white mt-1">
                      Future Ventures
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Upcoming commercial & tech initiatives under KRM.
                    </p>
                  </div>
                </div>

                {/* Signature Footer Stamp Preview */}
                <div className="rounded-xl px-4 py-2.5 bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-900/50 flex items-center justify-between text-xs">
                  <span className="text-slate-600 dark:text-slate-400 font-mono">
                    Official Build Seal:
                  </span>
                  <span className="font-semibold text-[#03153E] dark:text-blue-300">
                    Developed by KRM Technologies
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Executive Metrics Strip */}
        <div className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {SITE_CONFIG.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl p-5 sm:p-6 bg-white/80 dark:bg-[#071228]/75 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/40 transition-colors"
            >
              <div className="font-display text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-[#03153E] to-[#0A7CFF] dark:from-white dark:to-[#38BDF8] bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="mt-1 font-semibold text-sm text-[#03153E] dark:text-slate-100">
                {stat.label}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
