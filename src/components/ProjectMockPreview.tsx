import React from 'react';
import { isClientBadgeEnabled, ProjectItem } from '../data/siteData';

interface ProjectMockPreviewProps {
  project: ProjectItem;
  inModal?: boolean;
}

const FROSTED_BADGE_CLASS =
  'px-3 py-1 rounded-full text-[10px] font-mono font-medium bg-white/15 text-white backdrop-blur-md border border-white/20';

/**
 * Renders either the user's real screenshot (if project.image is set)
 * or a high-detail interactive-looking UI preview inside a sleek device frame.
 */
export const ProjectMockPreview: React.FC<ProjectMockPreviewProps> = ({
  project,
  inModal = false,
}) => {
  const showClient = isClientBadgeEnabled(project);

  if (project.image) {
    const preferredPos = project.clientBadgePosition || 'top-right';
    const pos = inModal && preferredPos === 'top-right' ? 'top-left' : preferredPos;
    const posClass = pos === 'top-left' ? 'top-3 left-3' : 'top-3 right-3';

    return (
      <div className="relative h-56 w-full overflow-hidden bg-slate-950">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
        {showClient && (
          <span className={`absolute ${posClass} z-10 ${FROSTED_BADGE_CLASS}`}>
            Client Platform
          </span>
        )}
      </div>
    );
  }

  const { from, via, to, mockType } = project.previewTheme;

  return (
    <div
      className="relative h-56 w-full overflow-hidden p-4 flex items-end justify-center select-none"
      style={{
        background: `linear-gradient(135deg, ${from} 0%, ${via} 55%, ${to} 100%)`,
      }}
    >
      {/* Subtle radial sheen */}
      <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-white/15 blur-2xl pointer-events-none" />

      {mockType === 'mobile' ? (
        /* Dual Mobile + Synced Card Mockup */
        <div className="relative w-full h-full flex items-center justify-center gap-3 pt-2 group-hover:scale-[1.03] transition-transform duration-500">
          <div className="w-32 h-44 rounded-2xl bg-[#040D21]/95 border border-white/20 p-2.5 shadow-2xl flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="w-8 h-1.5 rounded-full bg-white/25" />
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <div className="space-y-1.5 my-auto">
              <div className="h-7 rounded-lg bg-blue-500/25 border border-blue-400/30 p-1.5 flex items-center gap-1.5">
                <div className="w-3 h-3 rounded bg-sky-400" />
                <div className="w-12 h-1.5 rounded bg-white/70" />
              </div>
              <div className="h-7 rounded-lg bg-white/5 border border-white/10 p-1.5 flex items-center gap-1.5">
                <div className="w-3 h-3 rounded bg-indigo-400/70" />
                <div className="w-14 h-1.5 rounded bg-white/50" />
              </div>
              <div className="h-7 rounded-lg bg-white/5 border border-white/10 p-1.5 flex items-center gap-1.5">
                <div className="w-3 h-3 rounded bg-sky-400/60" />
                <div className="w-10 h-1.5 rounded bg-white/40" />
              </div>
            </div>
            <div className="h-5 rounded-md bg-gradient-to-r from-blue-600 to-sky-400 flex items-center justify-center">
              <div className="w-12 h-1.5 rounded bg-white" />
            </div>
          </div>

          <div className="hidden sm:flex flex-col gap-2 w-36">
            <div className="rounded-xl bg-[#040D21]/85 border border-white/15 p-2.5 backdrop-blur-md">
              <div className="text-[9px] font-mono text-sky-300">LIVE SYNC</div>
              <div className="mt-1 h-2 w-20 rounded bg-white/80" />
              <div className="mt-2 flex items-end gap-1 h-8">
                <div className="w-3 h-4 bg-blue-500/50 rounded-t" />
                <div className="w-3 h-6 bg-blue-400/70 rounded-t" />
                <div className="w-3 h-5 bg-sky-400/80 rounded-t" />
                <div className="w-3 h-8 bg-sky-300 rounded-t" />
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Sleek Browser Window Application Mockup */
        <div className="w-full h-44 rounded-t-xl bg-[#040D21]/95 border-t border-x border-white/20 shadow-2xl p-3 flex flex-col gap-2.5 translate-y-4 group-hover:translate-y-2 transition-transform duration-500">
          {/* Browser Chrome */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-400/80" />
              <span className="w-2 h-2 rounded-full bg-amber-400/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
            </div>
            <div className="px-3 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] font-mono text-blue-200/80 truncate max-w-[170px]">
              {project.title.toLowerCase().replace(/\s+/g, '')}.app
            </div>
            <div className="w-8 h-1.5 rounded bg-sky-400/50" />
          </div>

          {/* Dynamic Interior Layout */}
          {mockType === 'commerce' ? (
            <div className="grid grid-cols-12 gap-2 flex-1">
              <div className="col-span-7 rounded-lg bg-gradient-to-br from-blue-600/30 to-sky-400/10 border border-blue-400/25 p-2.5 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="w-14 h-1.5 rounded bg-sky-300" />
                  <div className="w-28 h-2.5 rounded bg-white/90" />
                  <div className="w-20 h-2 rounded bg-white/50" />
                </div>
                <div className="w-16 h-4 rounded bg-sky-400" />
              </div>
              <div className="col-span-5 grid grid-rows-2 gap-2">
                <div className="rounded-lg bg-white/5 border border-white/10 p-2 flex flex-col justify-between">
                  <div className="w-10 h-1.5 rounded bg-white/60" />
                  <div className="w-14 h-2 rounded bg-sky-300" />
                </div>
                <div className="rounded-lg bg-white/5 border border-white/10 p-2 flex flex-col justify-between">
                  <div className="w-12 h-1.5 rounded bg-white/60" />
                  <div className="w-10 h-2 rounded bg-emerald-300" />
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-12 gap-2 flex-1">
              {/* Sidebar */}
              <div className="col-span-3 rounded-lg bg-white/[0.04] border border-white/10 p-2 space-y-1.5">
                <div className="w-full h-2 rounded bg-sky-400/80" />
                <div className="w-4/5 h-1.5 rounded bg-white/30" />
                <div className="w-3/4 h-1.5 rounded bg-white/25" />
                <div className="w-4/5 h-1.5 rounded bg-white/20" />
              </div>
              {/* Main Dashboard Canvas */}
              <div className="col-span-9 flex flex-col gap-2">
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg bg-blue-500/20 border border-blue-400/30 p-2">
                    <div className="w-8 h-1 rounded bg-sky-300" />
                    <div className="mt-1.5 w-12 h-2.5 rounded bg-white/90" />
                  </div>
                  <div className="rounded-lg bg-white/5 border border-white/10 p-2">
                    <div className="w-8 h-1 rounded bg-white/40" />
                    <div className="mt-1.5 w-10 h-2.5 rounded bg-white/80" />
                  </div>
                  <div className="rounded-lg bg-white/5 border border-white/10 p-2">
                    <div className="w-8 h-1 rounded bg-emerald-300/70" />
                    <div className="mt-1.5 w-11 h-2.5 rounded bg-emerald-300" />
                  </div>
                </div>
                <div className="flex-1 rounded-lg bg-white/[0.04] border border-white/10 p-2 flex items-end gap-1.5">
                  {[40, 65, 50, 85, 60, 95, 75, 100].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-gradient-to-t from-blue-600/60 to-sky-300/90"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Client Platform Badge (Only shown for Client projects; Personal projects stay clean) */}
      {showClient && (
        <span className={`absolute top-3 left-3 z-10 ${FROSTED_BADGE_CLASS}`}>
          Client Platform
        </span>
      )}

      {/* Top-Right Platform Pill (Hidden inside modal so it doesn't overlap close button) */}
      {!inModal && (
        <span className={`absolute top-3 right-3 ${FROSTED_BADGE_CLASS}`}>
          {project.platform}
        </span>
      )}
    </div>
  );
};
