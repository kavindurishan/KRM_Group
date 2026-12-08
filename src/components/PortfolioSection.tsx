import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Layers,
  X,
} from 'lucide-react';
import { PORTFOLIO_PROJECTS, ProjectItem } from '../data/siteData';
import { KrmLogo } from './KrmLogo';
import { ProjectMockPreview } from './ProjectMockPreview';

type FilterTab = 'All' | 'Client' | 'Personal' | 'Web App' | 'Mobile';

interface PortfolioSectionProps {
  projects?: ProjectItem[];
  theme?: 'dark' | 'light';
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  projects = PORTFOLIO_PROJECTS,
  theme = 'dark',
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Client') return project.category === 'Client';
    if (activeFilter === 'Personal') return project.category === 'Personal';
    if (activeFilter === 'Web App')
      return project.platform === 'Web App' || project.platform === 'Corporate Web';
    if (activeFilter === 'Mobile') return project.platform === 'Mobile & Web';
    return true;
  });

  const filters: { id: FilterTab; label: string }[] = [
    { id: 'All', label: `All Platforms (${projects.length})` },
    { id: 'Client', label: 'Client Sites' },
    { id: 'Personal', label: 'In-House & Personal' },
    { id: 'Web App', label: 'Web Apps' },
    { id: 'Mobile', label: 'Mobile' },
  ];

  return (
    <section
      id="portfolio"
      className="relative py-24 bg-slate-50/80 dark:bg-[#050D21] border-y border-slate-200/70 dark:border-blue-950/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold">
              <Layers className="w-3.5 h-3.5" />
              Selected Portfolio & Products
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#03153E] dark:text-white">
              Shipped With the{' '}
              <span className="bg-gradient-to-r from-[#0055D4] to-[#38BDF8] bg-clip-text text-transparent">
                KRM Signature.
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Explore client-commissioned websites, full-stack web applications, and proprietary
              platforms proudly carrying the <strong>KRM Technologies</strong> &{' '}
              <strong>KRM Group</strong> build mark.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filters.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#04246A] to-[#0A7CFF] text-white shadow-md shadow-blue-600/20'
                      : 'bg-white dark:bg-[#08132B] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-blue-500/40'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group rounded-2xl overflow-hidden bg-white dark:bg-[#08132B] border border-slate-200/80 dark:border-slate-800/90 hover:border-blue-500/50 dark:hover:border-blue-500/50 shadow-sm hover:shadow-2xl hover:shadow-blue-950/10 transition-all flex flex-col cursor-pointer"
            >
              <ProjectMockPreview project={project} />

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Signature KRM Attribution Stamp */}
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-blue-50/90 dark:bg-blue-950/50 border border-blue-200/70 dark:border-blue-800/60 text-[11px] font-mono text-blue-700 dark:text-sky-300 font-semibold">
                    <KrmLogo variant="mark" theme={theme} markHeight="h-3" />
                    <span>{project.attribution.replace(/^Developed by\b/i, 'Engineered by')}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-[#03153E] dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300/90 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-[#03153E] dark:text-blue-300">
                    <span>Inspect Architecture & Details</span>
                    <span className="inline-flex items-center gap-1 text-blue-600 dark:text-sky-400 group-hover:translate-x-0.5 transition-transform">
                      Case Study
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#08132B] border border-slate-200 dark:border-blue-900/60 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/70 text-white hover:bg-slate-900 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <ProjectMockPreview project={selectedProject} inModal />

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-blue-600 dark:text-sky-400">
                  <KrmLogo variant="mark" theme={theme} markHeight="h-3.5" />
                  <span className="font-semibold">
                    {selectedProject.attribution.replace(/^Developed by\b/i, 'Engineered by')}
                  </span>
                  <span>•</span>
                  <span>{selectedProject.year}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#03153E] dark:text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {selectedProject.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="rounded-2xl p-5 bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold">
                  Key Engineering Highlights
                </div>
                {selectedProject.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                  Technology Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/70 dark:border-blue-800/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target={selectedProject.liveUrl.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      onClick={() => {
                        if (selectedProject.liveUrl === '#') {
                          setSelectedProject(null);
                        }
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#04246A] to-[#0A7CFF] hover:brightness-110 transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Visit Live Platform
                    </a>
                  )}
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target={selectedProject.repoUrl.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    >
                      <FolderGit2 className="w-4 h-4" />
                      Source / Architecture
                    </a>
                  )}
                </div>

                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="text-xs font-mono font-semibold text-blue-600 dark:text-sky-400 hover:underline"
                >
                  BUILD SOMETHING SIMILAR →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
