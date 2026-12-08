import React from 'react';
import { ArrowRight, ArrowUpRight, Building2, Check, Clock } from 'lucide-react';
import { KRM_VENTURES, VentureItem } from '../data/siteData';
import { KrmLogo } from './KrmLogo';

interface GroupEcosystemProps {
  theme: 'dark' | 'light';
  ventures?: VentureItem[];
}

export const GroupEcosystem: React.FC<GroupEcosystemProps> = ({
  theme,
  ventures = KRM_VENTURES,
}) => {
  const flagship =
    ventures.find((v) => v.isFlagship) ??
    ventures.find((v) => v.id === 'krm-technologies') ??
    ventures[0] ??
    KRM_VENTURES[0];
  const upcomingVentures = ventures.filter((v) => v.id !== flagship.id);

  return (
    <section
      id="ecosystem"
      className="relative py-24 bg-slate-50/80 dark:bg-[#050D21] border-y border-slate-200/70 dark:border-blue-950/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold">
            <Building2 className="w-3.5 h-3.5" />
            KRM Group of Companies • Subsidiary Portfolio
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#03153E] dark:text-white">
            Companies & Ventures Under{' '}
            <span className="bg-gradient-to-r from-[#0055D4] to-[#38BDF8] bg-clip-text text-transparent">
              KRM Group.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300/90 leading-relaxed">
            <strong>KRM Group</strong> unites specialized divisions across technology and passenger
            transport—combining active operations with upcoming ventures built under one corporate
            standard.
          </p>
        </div>

        {/* Active Division 1: KRM Technologies */}
        <div className="mt-12 rounded-3xl p-7 sm:p-10 bg-gradient-to-br from-[#031438] via-[#06225B] to-[#08358A] text-white border border-blue-400/25 shadow-2xl shadow-blue-950/20 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-blue-400/15 blur-3xl pointer-events-none" />
          <div className="relative grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
                  ★ {flagship.status.toUpperCase()}
                </span>
                <span className="text-xs font-mono text-blue-200/85">
                  Subsidiary of KRM Group • {flagship.badge}
                </span>
              </div>

              <div className="pt-2">
                {flagship.logoVariant === 'technologies' || flagship.id === 'krm-technologies' ? (
                  <KrmLogo
                    variant="technologies"
                    theme="dark"
                    markHeight="h-16 sm:h-20 lg:h-24"
                  />
                ) : flagship.logoVariant === 'express' ? (
                  <KrmLogo
                    variant="express"
                    theme="dark"
                    markHeight="h-16 sm:h-20 lg:h-24"
                  />
                ) : (
                  <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
                    {flagship.name}
                  </h3>
                )}
              </div>

              <p className="text-lg sm:text-xl font-display font-semibold text-blue-50">
                {flagship.tagline}
              </p>
              <p className="text-sm sm:text-base text-blue-100/85 leading-relaxed max-w-2xl">
                {flagship.description}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#03153E] font-semibold text-sm hover:bg-blue-50 transition-colors"
                >
                  Explore Capabilities
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#031B4E] via-[#0055D4] to-[#0A7CFF] hover:brightness-110 shadow-xl shadow-blue-600/25 transition-all"
                >
                  View Delivered Sites
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl p-6 bg-[#020B1F]/65 backdrop-blur-md border border-white/10 space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-sky-300 font-semibold">
                  Core Engineering Mandates
                </div>
                <ul className="space-y-3">
                  {flagship.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-3 text-sm text-slate-100">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-blue-500/25 border border-blue-400/40 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-sky-300" />
                      </span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-blue-200/80">
                  <span>Operational Status</span>
                  <span className="font-mono text-emerald-300">Active & Delivering</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Ventures Under KRM Group */}
        {upcomingVentures.map((venture) => {
          const isExpress =
            venture.logoVariant === 'express' || venture.id === 'krm-express';
          const isTech = venture.logoVariant === 'technologies';
          const isActiveVenture =
            venture.status === 'Active Flagship' || venture.status === 'Expanding';

          return (
            <div
              key={venture.id}
              className="mt-8 rounded-3xl p-7 sm:p-10 bg-white border border-slate-200/90 shadow-xl shadow-blue-950/5 relative overflow-hidden"
            >
              <div className="absolute -right-24 -bottom-24 w-80 h-80 rounded-full bg-blue-500/8 blur-3xl pointer-events-none" />
              <div className="relative grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold border ${
                        isActiveVenture
                          ? 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30'
                          : 'bg-amber-500/10 text-amber-700 border-amber-500/30'
                      }`}
                    >
                      <Clock
                        className={`w-3.5 h-3.5 ${
                          isActiveVenture ? 'text-emerald-600' : 'text-amber-600'
                        }`}
                      />
                      {venture.status === 'Coming Soon'
                        ? 'UPCOMING VENTURE • COMING SOON'
                        : venture.status.toUpperCase()}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      Subsidiary of KRM Group • {venture.badge}
                    </span>
                  </div>

                  {isExpress || isTech ? (
                    <div className="pt-1">
                      <div className="inline-flex items-center rounded-2xl px-5 py-4 bg-gradient-to-b from-slate-50/80 to-blue-50/40 border border-slate-200/80">
                        <KrmLogo
                          variant={isExpress ? 'express' : 'technologies'}
                          theme="light"
                          markHeight="h-16 sm:h-20 lg:h-24"
                        />
                      </div>
                    </div>
                  ) : (
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#03153E]">
                      {venture.name}
                    </h3>
                  )}

                  <p className="text-lg sm:text-xl font-display font-bold text-[#03153E]">
                    {venture.tagline}
                  </p>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                    {venture.description}
                  </p>

                  <div className="pt-1 flex flex-wrap items-center gap-4">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200/80">
                      <span
                        className={`w-2 h-2 rounded-full animate-pulse ${
                          isActiveVenture ? 'bg-emerald-500' : 'bg-amber-500'
                        }`}
                      />
                      {isActiveVenture
                        ? 'Active Division Under KRM Group'
                        : 'Not Yet Started • In Pre-Launch Preparation'}
                    </span>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0055D4] hover:text-[#031B4E] transition-colors"
                    >
                      Inquire About {venture.name}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl p-6 bg-slate-50/90 border border-slate-200/90 space-y-4">
                    <div className="text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
                      {isExpress ? 'Planned Transport Vision' : 'Strategic Focus Areas'}
                    </div>
                    <ul className="space-y-3">
                      {venture.focusAreas.map((area) => (
                        <li key={area} className="flex items-start gap-3 text-sm text-slate-700">
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-blue-600/10 border border-blue-500/25 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-blue-600" />
                          </span>
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                      <span>Launch Phase</span>
                      <span className="font-mono font-semibold text-amber-700">
                        Launching Under KRM Group
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Visual Parent Seal Bar */}
        <div className="mt-8 rounded-2xl p-5 sm:px-7 bg-white/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/90 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <KrmLogo variant="mark" theme={theme} markHeight="h-8 sm:h-9" />
            <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              Every active division and upcoming venture is privately owned and led under the{' '}
              <strong>KRM Group of Companies</strong> quality standard.
            </span>
          </div>
          <a
            href="#contact"
            className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 hover:underline shrink-0"
          >
            CONNECT WITH KRM GROUP →
          </a>
        </div>
      </div>
    </section>
  );
};
