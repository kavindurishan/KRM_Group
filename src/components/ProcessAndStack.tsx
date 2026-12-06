import React from 'react';
import { Code2, Workflow } from 'lucide-react';
import { ENGINEERING_PROCESS, TECH_STACK_CATEGORIES } from '../data/siteData';

export const ProcessAndStack: React.FC = () => {
  return (
    <section id="process" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Part 1: 4-Step Engineering Methodology */}
        <div>
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold">
              <Workflow className="w-3.5 h-3.5" />
              How We Deliver
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#03153E] dark:text-white">
              Precision Engineering,{' '}
              <span className="bg-gradient-to-r from-[#0055D4] to-[#38BDF8] bg-clip-text text-transparent">
                Zero Guesswork.
              </span>
            </h2>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ENGINEERING_PROCESS.map((item, idx) => (
              <div
                key={item.step}
                className="relative rounded-2xl p-6 bg-white dark:bg-[#071229] border border-slate-200/80 dark:border-slate-800/90 hover:border-blue-500/40 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-extrabold bg-gradient-to-r from-[#0055D4] to-[#38BDF8] bg-clip-text text-transparent">
                    {item.step}
                  </span>
                  {idx < ENGINEERING_PROCESS.length - 1 && (
                    <span className="hidden lg:inline-block text-xs font-mono text-slate-300 dark:text-slate-700">
                      ───►
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#03153E] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Modern Technology Stack */}
        <div className="rounded-3xl p-7 sm:p-10 bg-slate-50 dark:bg-[#061024] border border-slate-200/80 dark:border-blue-900/40">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200/80 dark:border-slate-800/80">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold">
                <Code2 className="w-3.5 h-3.5" />
                KRM Technologies Stack
              </span>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#03153E] dark:text-white">
                Battle-Tested Tools for Modern Platforms
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
              We select clean, maintainable, industry-standard frameworks so your platform stays
              fast, secure, and effortless to scale.
            </p>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TECH_STACK_CATEGORIES.map((group) => (
              <div key={group.category} className="space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-sky-400 font-semibold">
                  {group.category}
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white dark:bg-[#091735] text-[#03153E] dark:text-slate-200 border border-slate-200/90 dark:border-slate-800 shadow-2xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
