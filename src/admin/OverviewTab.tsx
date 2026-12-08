import React from 'react';
import {
  ArrowRight,
  Building2,
  Database,
  ExternalLink,
  FolderKanban,
  Inbox,
  Layers,
  Plus,
  Settings,
  Sparkles,
} from 'lucide-react';
import { AdminOverviewResponse } from '../services/api';

export type AdminTabId =
  | 'overview'
  | 'inquiries'
  | 'projects'
  | 'ventures'
  | 'services'
  | 'settings'
  | 'account';

interface OverviewTabProps {
  overview: AdminOverviewResponse | null;
  loading: boolean;
  onSelectTab: (tab: AdminTabId) => void;
  onQuickNewProject: () => void;
}

function formatShortDate(iso?: string): string {
  if (!iso) return 'Just now';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  overview,
  loading,
  onSelectTab,
  onQuickNewProject,
}) => {
  const counts = overview?.counts ?? {
    projects: 0,
    ventures: 0,
    services: 0,
    inquiriesTotal: 0,
    inquiriesNew: 0,
    inquiriesInProgress: 0,
    inquiriesReplied: 0,
  };

  return (
    <div className="space-y-7">
      {/* Welcome Banner */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#031438] via-[#06225B] to-[#0A47A8] text-white border border-blue-400/25 shadow-xl shadow-blue-950/15 relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-sky-400/15 blur-3xl pointer-events-none" />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono bg-white/10 text-sky-200 border border-white/15">
              <Database className="w-3.5 h-3.5 text-emerald-300" />
              {overview?.database === 'local-file-storage'
                ? 'Local File Storage Active (No External DB Needed)'
                : `MongoDB Connected • ${overview?.database || 'krm_group'}`}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
              KRM Group Control Panel
            </h2>
            <p className="text-xs sm:text-sm text-blue-100/85 max-w-xl">
              Add or update portfolio projects, inspect client briefs, manage KRM Group ventures,
              and update live contact details from one place.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onQuickNewProject}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#03153E] font-semibold text-xs sm:text-sm hover:bg-blue-50 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add New Project
            </button>
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
            >
              View Live Site
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onSelectTab('inquiries')}
          className="text-left rounded-2xl p-5 bg-white border border-slate-200/90 hover:border-blue-500/50 shadow-sm hover:shadow-md transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Inbox className="w-5 h-5" />
            </div>
            {counts.inquiriesNew > 0 && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-rose-500 text-white">
                {counts.inquiriesNew} NEW
              </span>
            )}
          </div>
          <div className="mt-4 font-display text-3xl font-extrabold text-[#03153E]">
            {loading ? '—' : counts.inquiriesTotal}
          </div>
          <div className="mt-0.5 text-xs font-semibold text-slate-700">Client Inquiries</div>
          <div className="mt-1 text-[11px] text-slate-500">
            {counts.inquiriesNew} unread • {counts.inquiriesInProgress} in progress
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('projects')}
          className="text-left rounded-2xl p-5 bg-white border border-slate-200/90 hover:border-blue-500/50 shadow-sm hover:shadow-md transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <FolderKanban className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-mono text-blue-600 font-semibold">Manage →</span>
          </div>
          <div className="mt-4 font-display text-3xl font-extrabold text-[#03153E]">
            {loading ? '—' : counts.projects}
          </div>
          <div className="mt-0.5 text-xs font-semibold text-slate-700">Portfolio Projects</div>
          <div className="mt-1 text-[11px] text-slate-500">
            Client platforms &amp; in-house apps
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('ventures')}
          className="text-left rounded-2xl p-5 bg-white border border-slate-200/90 hover:border-blue-500/50 shadow-sm hover:shadow-md transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-mono text-blue-600 font-semibold">Manage →</span>
          </div>
          <div className="mt-4 font-display text-3xl font-extrabold text-[#03153E]">
            {loading ? '—' : counts.ventures}
          </div>
          <div className="mt-0.5 text-xs font-semibold text-slate-700">KRM Group Ventures</div>
          <div className="mt-1 text-[11px] text-slate-500">
            Active &amp; upcoming divisions
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('services')}
          className="text-left rounded-2xl p-5 bg-white border border-slate-200/90 hover:border-blue-500/50 shadow-sm hover:shadow-md transition-all cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-mono text-blue-600 font-semibold">Manage →</span>
          </div>
          <div className="mt-4 font-display text-3xl font-extrabold text-[#03153E]">
            {loading ? '—' : counts.services}
          </div>
          <div className="mt-0.5 text-xs font-semibold text-slate-700">Engineering Services</div>
          <div className="mt-1 text-[11px] text-slate-500">
            Solutions under KRM Technologies
          </div>
        </button>
      </div>

      {/* Bottom Split: Recent Inquiries + Quick Shortcuts */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display text-base font-bold text-[#03153E]">
                Recent Client Inquiries
              </h3>
              <p className="text-xs text-slate-500">
                Latest project briefs submitted from the KRM Group website
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab('inquiries')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
            >
              View All
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {!overview?.recentInquiries?.length ? (
            <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-xs text-slate-500">
              No client inquiries received yet. When visitors submit the Contact form, their
              messages appear right here.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {overview.recentInquiries.map((inq) => (
                <div
                  key={inq.id}
                  onClick={() => onSelectTab('inquiries')}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50/80 px-2 -mx-2 rounded-xl cursor-pointer transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-[#03153E] truncate">
                        {inq.name}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase font-semibold ${
                          inq.status === 'new'
                            ? 'bg-rose-500/10 text-rose-600 border border-rose-500/20'
                            : inq.status === 'in-progress'
                              ? 'bg-amber-500/10 text-amber-700 border border-amber-500/20'
                              : inq.status === 'replied'
                                ? 'bg-emerald-500/10 text-emerald-700 border border-emerald-500/20'
                                : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {inq.status}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 truncate mt-0.5">
                      {inq.projectType} • {inq.email}
                    </div>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 shrink-0">
                    {formatShortDate(inq.createdAt)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Quick Shortcuts
          </div>

          <button
            type="button"
            onClick={onQuickNewProject}
            className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200/80 hover:border-blue-300 text-left transition-colors cursor-pointer"
          >
            <div>
              <div className="text-xs font-bold text-[#03153E]">Publish a Portfolio Project</div>
              <div className="text-[11px] text-slate-500">Add screenshot, live link &amp; stack</div>
            </div>
            <Plus className="w-4 h-4 text-blue-600 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('settings')}
            className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200/80 hover:border-blue-300 text-left transition-colors cursor-pointer"
          >
            <div>
              <div className="text-xs font-bold text-[#03153E]">Update Contact &amp; Hero Info</div>
              <div className="text-[11px] text-slate-500">Phone, WhatsApp, email &amp; headlines</div>
            </div>
            <Settings className="w-4 h-4 text-blue-600 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('ventures')}
            className="w-full flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200/80 hover:border-blue-300 text-left transition-colors cursor-pointer"
          >
            <div>
              <div className="text-xs font-bold text-[#03153E]">Manage KRM Ventures</div>
              <div className="text-[11px] text-slate-500">KRM Technologies, KRM Express &amp; more</div>
            </div>
            <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};
