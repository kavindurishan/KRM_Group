import React from 'react';
import { ArrowUpRight, Check, Compass, Cpu, Network, Rocket } from 'lucide-react';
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
  const flagship = ventures.find((v) => v.isFlagship) ?? ventures[0] ?? KRM_VENTURES[0];
  const futureVentures = ventures.filter((v) => v.id !== flagship.id);

  const icons = [Rocket, Compass, Network];

  return (
    <section
      id="ecosystem"
      className="relative py-24 bg-slate-50/80 dark:bg-[#050D21] border-y border-slate-200/70 dark:border-blue-950/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold">
            <Cpu className="w-3.5 h-3.5" />
            Corporate Structure & Vision
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#03153E] dark:text-white">
            One Parent Group.{' '}
            <span className="bg-gradient-to-r from-[#0055D4] to-[#38BDF8] bg-clip-text text-transparent">
              Built for Multi-Venture Growth.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300/90 leading-relaxed">
            <strong>KRM Group</strong> serves as the strategic parent umbrella uniting our active
            software engineering division—<strong>KRM Technologies</strong>—with our in-house
            product studio and upcoming business ventures.
          </p>
        </div>

        {/* Flagship Spotlight: KRM Technologies */}
        <div className="mt-12 rounded-3xl p-7 sm:p-10 bg-gradient-to-br from-[#031438] via-[#06225B] to-[#08358A] text-white border border-blue-400/25 shadow-2xl shadow-blue-950/20 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-blue-400/15 blur-3xl pointer-events-none" />
          <div className="relative grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-sky-400/15 text-sky-300 border border-sky-400/30">
                  ★ {flagship.status.toUpperCase()}
                </span>
                <span className="text-xs font-mono text-blue-200/80">
                  Subsidiary of KRM Group
                </span>
              </div>

              <div className="pt-2">
                <KrmLogo
                  variant="technologies"
                  theme="dark"
                  markHeight="h-16 sm:h-20 lg:h-24"
                />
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-sm transition-colors"
                >
                  View Delivered Sites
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
                  <span>Client & Proprietary Builds</span>
                  <span className="font-mono text-sky-300">100% KRM Standard</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Expanding & Future Ventures Grid */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {futureVentures.map((venture, idx) => {
            const Icon = icons[idx % icons.length];
            const isExpanding = venture.status === 'Expanding';

            return (
              <div
                key={venture.id}
                className="group rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#08132B] border border-slate-200/80 dark:border-slate-800/90 hover:border-blue-500/50 dark:hover:border-blue-500/50 shadow-sm hover:shadow-xl hover:shadow-blue-950/5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/70 border border-blue-200/70 dark:border-blue-800/60 flex items-center justify-center text-blue-600 dark:text-blue-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-medium ${
                        isExpanding
                          ? 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20'
                          : 'bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {venture.status}
                    </span>
                  </div>

                  <div className="mt-5 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    {venture.badge}
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#03153E] dark:text-white">
                    {venture.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {venture.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
                  {venture.focusAreas.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Visual Parent Seal Bar */}
        <div className="mt-8 rounded-2xl p-5 sm:px-7 bg-white/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/90 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <KrmLogo variant="mark" theme={theme} markHeight="h-8 sm:h-9" />
            <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              Every product and client platform is backed by <strong>KRM Group</strong> governance
              and engineering excellence.
            </span>
          </div>
          <a
            href="#contact"
            className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 hover:underline shrink-0"
          >
            PARTNER WITH KRM GROUP →
          </a>
        </div>
      </div>
    </section>
  );
};
