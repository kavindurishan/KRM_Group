import React from 'react';
import {
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { KRM_SERVICES, ServiceItem } from '../data/siteData';

const ICON_MAP: Record<ServiceItem['iconName'], React.FC<{ className?: string }>> = {
  Globe,
  Smartphone,
  Layers,
  ShieldCheck,
};

interface ServicesSectionProps {
  services?: ServiceItem[];
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services = KRM_SERVICES,
}) => {
  return (
    <section id="services" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              KRM Technologies • Solutions
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#03153E] dark:text-white">
              End-to-End Web & Mobile{' '}
              <span className="bg-gradient-to-r from-[#0055D4] to-[#38BDF8] bg-clip-text text-transparent">
                Engineering.
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-md">
            Whether you need a high-converting business website, a bespoke client web app, or a
            modern mobile application—we engineer it cleanly from day one.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {services.map((service) => {
            const Icon = ICON_MAP[service.iconName] || Globe;
            return (
              <div
                key={service.id}
                className="group relative rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#071229] border border-slate-200/80 dark:border-slate-800/90 hover:border-blue-500/50 dark:hover:border-blue-500/50 shadow-sm hover:shadow-xl hover:shadow-blue-600/5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#041B4D] to-[#0A7CFF] text-white flex items-center justify-center shadow-md shadow-blue-600/20 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[#03153E] dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap gap-2">
                  {service.deliverables.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
