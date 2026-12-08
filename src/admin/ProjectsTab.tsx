import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  ImagePlus,
  Loader2,
  Pencil,
  Plus,
  Save,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { KrmLogo } from '../components/KrmLogo';
import { ProjectMockPreview } from '../components/ProjectMockPreview';
import {
  ClientBadgePosition,
  isClientBadgeEnabled,
  ProjectItem,
} from '../data/siteData';
import {
  createAdminProject,
  deleteAdminProject,
  fetchAdminProjects,
  reorderAdminProjects,
  updateAdminProject,
} from '../services/api';

interface ProjectsTabProps {
  openNewOnMount?: boolean;
  onConsumedOpenNew?: () => void;
  onNotify: (type: 'success' | 'error', message: string) => void;
  onCountsChanged: () => void;
}

const THEME_PRESETS: {
  name: string;
  from: string;
  via: string;
  to: string;
  accent: string;
}[] = [
  { name: 'KRM Royal Blue', from: '#06214F', via: '#0A47A8', to: '#0070FF', accent: '#38BDF8' },
  { name: 'Midnight Indigo', from: '#091533', via: '#162F6E', to: '#3B82F6', accent: '#818CF8' },
  { name: 'Ocean Teal', from: '#051B3B', via: '#0C3B75', to: '#0284C7', accent: '#2DD4BF' },
  { name: 'Deep Navy Cyan', from: '#031026', via: '#082B5E', to: '#0EA5E9', accent: '#22D3EE' },
];

const EMPTY_PROJECT: ProjectItem = {
  id: '',
  title: '',
  subtitle: '',
  category: 'Client',
  showClientBadge: true,
  clientBadgePosition: 'top-right',
  platform: 'Web App',
  attribution: 'Engineered by KRM Technologies',
  year: String(new Date().getFullYear()),
  description: '',
  highlights: [''],
  techStack: ['React', 'TypeScript', 'Tailwind CSS'],
  liveUrl: '',
  repoUrl: '',
  image: '',
  previewTheme: {
    from: '#06214F',
    via: '#0A47A8',
    to: '#0070FF',
    accent: '#38BDF8',
    mockType: 'dashboard',
  },
};

async function compressImageFile(file: File, maxWidth = 1280, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Browser canvas unavailable.'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/webp', quality);
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const ProjectsTab: React.FC<ProjectsTabProps> = ({
  openNewOnMount,
  onConsumedOpenNew,
  onNotify,
  onCountsChanged,
}) => {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Client' | 'Personal'>('All');

  // Editor modal state
  const [editingMode, setEditingMode] = useState<'create' | 'edit' | null>(null);
  const [draft, setDraft] = useState<ProjectItem>(EMPTY_PROJECT);
  const [highlightsText, setHighlightsText] = useState('');
  const [techInput, setTechInput] = useState('');
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminProjects();
      setProjects(res.projects);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to load projects.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    if (openNewOnMount) {
      openCreateModal();
      onConsumedOpenNew?.();
    }
  }, [openNewOnMount]);

  const openCreateModal = () => {
    setDraft({ ...EMPTY_PROJECT });
    setHighlightsText('');
    setTechInput('React, TypeScript, Tailwind CSS, Node.js');
    setEditingMode('create');
  };

  const openEditModal = (project: ProjectItem) => {
    const normalizedAttr = project.attribution.replace(
      /^Developed by\b/i,
      'Engineered by'
    ) as ProjectItem['attribution'];
    setDraft({
      ...project,
      attribution: normalizedAttr,
      showClientBadge: isClientBadgeEnabled(project),
      clientBadgePosition:
        project.clientBadgePosition === 'top-left' ? 'top-left' : 'top-right',
      liveUrl: project.liveUrl === '#' ? '' : project.liveUrl || '',
      repoUrl: project.repoUrl === '#' ? '' : project.repoUrl || '',
      image: project.image || '',
    });
    setHighlightsText((project.highlights || []).join('\n'));
    setTechInput((project.techStack || []).join(', '));
    setEditingMode('edit');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onNotify('error', 'Please select a PNG, JPG, or WebP image file.');
      return;
    }

    try {
      const compressed = await compressImageFile(file);
      setDraft((prev) => ({ ...prev, image: compressed }));
      onNotify('success', 'Project screenshot loaded and optimized.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Could not process image.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    const highlights = highlightsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const techStack = techInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload: Partial<ProjectItem> = {
      ...draft,
      highlights,
      techStack,
      liveUrl: draft.liveUrl?.trim() || '',
      repoUrl: draft.repoUrl?.trim() || '',
      image: draft.image?.trim() || '',
    };

    setSaving(true);
    try {
      if (editingMode === 'create') {
        const res = await createAdminProject(payload);
        setProjects((prev) => [...prev, res.project]);
        onCountsChanged();
        onNotify('success', `Project "${res.project.title}" published.`);
      } else if (editingMode === 'edit') {
        const res = await updateAdminProject(draft.id, payload);
        setProjects((prev) => prev.map((p) => (p.id === draft.id ? res.project : p)));
        onNotify('success', `Project "${res.project.title}" updated.`);
      }
      setEditingMode(null);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project: ProjectItem) => {
    if (!window.confirm(`Delete project "${project.title}" from your portfolio?`)) return;
    try {
      await deleteAdminProject(project.id);
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
      onCountsChanged();
      onNotify('success', `Deleted "${project.title}".`);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to delete project.');
    }
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= projects.length) return;

    const next = [...projects];
    const [moved] = next.splice(index, 1);
    next.splice(nextIndex, 0, moved);
    setProjects(next);

    try {
      const res = await reorderAdminProjects(next.map((p) => p.id));
      setProjects(res.projects);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to save project order.');
      loadProjects();
    }
  };

  const filtered = projects.filter((p) => {
    if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.techStack.some((t) => t.toLowerCase().includes(q))
    );
  });

  const livePreviewDraft: ProjectItem = {
    ...draft,
    title: draft.title || 'Project Preview Title',
    subtitle: draft.subtitle || 'Project Subtitle',
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          {(['All', 'Client', 'Personal'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-[#03153E] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat === 'All'
                ? `All Projects (${projects.length})`
                : cat === 'Client'
                  ? 'Client Platforms'
                  : 'In-House / Personal'}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects or stack..."
              className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#04246A] to-[#0A7CFF] hover:brightness-110 shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Project
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      {loading ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 flex items-center justify-center gap-2 text-sm text-slate-500">
          <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
          Loading portfolio projects...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center space-y-3">
          <div className="font-display font-bold text-slate-700">No projects found</div>
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#03153E] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Your First Project
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((project) => {
            const fullIndex = projects.findIndex((p) => p.id === project.id);
            const canReorder = !search.trim() && categoryFilter === 'All';

            return (
              <div
                key={project.id}
                className="group rounded-2xl overflow-hidden bg-white border border-slate-200/90 shadow-sm flex flex-col"
              >
                <ProjectMockPreview project={project} />

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-blue-600">
                      <span>{project.attribution.replace(/^Developed by\b/i, 'Engineered by')}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-[#03153E]">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{project.subtitle}</p>
                    <p className="mt-2.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1">
                        {canReorder && (
                          <>
                            <button
                              type="button"
                              disabled={fullIndex <= 0}
                              onClick={() => handleMove(fullIndex, -1)}
                              title="Move earlier"
                              className="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={fullIndex >= projects.length - 1}
                              onClick={() => handleMove(fullIndex, 1)}
                              title="Move later"
                              className="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                        {project.liveUrl && project.liveUrl !== '#' && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            title="Open live site"
                            className="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditModal(project)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold text-[#03153E] bg-slate-100 hover:bg-blue-50 hover:text-blue-700 transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(project)}
                          className="p-1.5 rounded-xl text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors cursor-pointer"
                          title="Delete project"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create / Edit Modal */}
      {editingMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
          onClick={() => setEditingMode(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-md border-b border-slate-200">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#03153E]">
                  {editingMode === 'create' ? 'Add New Portfolio Project' : `Edit: ${draft.title}`}
                </h3>
                <p className="text-xs text-slate-500">
                  Changes sync directly to your live KRM Group website
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingMode(null)}
                className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 grid lg:grid-cols-12 gap-6">
              {/* Left Form Fields */}
              <div className="lg:col-span-7 space-y-4">
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Project Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={draft.title}
                      onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                      placeholder="e.g. ApexFlow Enterprise Portal"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Year</label>
                    <input
                      type="text"
                      value={draft.year}
                      onChange={(e) => setDraft({ ...draft, year: e.target.value })}
                      placeholder="2026"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Subtitle / Short Tagline *
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.subtitle}
                    onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                    placeholder="e.g. Client Business Operations & Booking Web Platform"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Category
                    </label>
                    <select
                      value={draft.category}
                      onChange={(e) => {
                        const nextCat = e.target.value as 'Client' | 'Personal';
                        setDraft({
                          ...draft,
                          category: nextCat,
                          showClientBadge: nextCat === 'Client',
                        });
                      }}
                      className="w-full px-3 py-2.5 rounded-xl text-xs font-medium bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
                    >
                      <option value="Client">Client Site / Platform</option>
                      <option value="Personal">Normal (In-House / Other)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Platform
                    </label>
                    <select
                      value={draft.platform}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          platform: e.target.value as ProjectItem['platform'],
                        })
                      }
                      className="w-full px-3 py-2.5 rounded-xl text-xs font-medium bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
                    >
                      <option value="Web App">Web App</option>
                      <option value="Corporate Web">Corporate Web</option>
                      <option value="Mobile & Web">Mobile &amp; Web</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      KRM Attribution
                    </label>
                    <select
                      value={draft.attribution}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          attribution: e.target.value as ProjectItem['attribution'],
                        })
                      }
                      className="w-full px-3 py-2.5 rounded-xl text-xs font-medium bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
                    >
                      <option value="Engineered by KRM Technologies">KRM Technologies</option>
                      <option value="Engineered by KRM Group">KRM Group</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Project Overview Description *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={draft.description}
                    onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                    placeholder="Describe what the platform does and the business value delivered..."
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Key Engineering Highlights (One highlight per line)
                  </label>
                  <textarea
                    rows={3}
                    value={highlightsText}
                    onChange={(e) => setHighlightsText(e.target.value)}
                    placeholder={
                      '98+ Lighthouse performance score\nCustom role-based admin dashboard\nMobile-first responsive customer portal'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Technology Stack (Comma separated)
                  </label>
                  <input
                    type="text"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    placeholder="React, TypeScript, Node.js, Tailwind CSS, MongoDB"
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Live Website URL (Optional)
                    </label>
                    <input
                      type="text"
                      value={draft.liveUrl || ''}
                      onChange={(e) => setDraft({ ...draft, liveUrl: e.target.value })}
                      placeholder="https://client-site.com"
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      GitHub / Architecture URL (Optional)
                    </label>
                    <input
                      type="text"
                      value={draft.repoUrl || ''}
                      onChange={(e) => setDraft({ ...draft, repoUrl: e.target.value })}
                      placeholder="https://github.com/..."
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: Live Visual Card Preview & Screenshot Upload */}
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xs">
                  <div className="px-3.5 py-2 bg-slate-100 border-b border-slate-200 text-[11px] font-mono uppercase tracking-wider text-slate-600 font-semibold">
                    Live Card Preview
                  </div>
                  <ProjectMockPreview project={livePreviewDraft} />
                  <div className="p-4 border-t border-slate-100">
                    <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-blue-50/90 border border-blue-200/70 text-[10px] font-mono text-blue-700 font-semibold">
                      <KrmLogo variant="mark" theme="light" markHeight="h-2.5" />
                      <span>{livePreviewDraft.attribution}</span>
                    </span>
                    <div className="mt-1.5 font-display text-sm font-bold text-[#03153E] truncate">
                      {livePreviewDraft.title}
                    </div>
                  </div>
                </div>

                {/* Client Platform Badge Option */}
                <div className="rounded-2xl p-4 bg-slate-50 border border-slate-200 space-y-3">
                  <label className="flex items-start gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={Boolean(draft.showClientBadge)}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setDraft({
                          ...draft,
                          showClientBadge: checked,
                          category: checked ? 'Client' : 'Personal',
                        });
                      }}
                      className="mt-0.5 rounded text-blue-600"
                    />
                    <div>
                      <div className="text-xs font-bold text-[#03153E]">
                        Client Platform Badge
                      </div>
                      <div className="text-[11px] text-slate-500 leading-snug mt-0.5">
                        {draft.showClientBadge
                          ? 'Shows the frosted "Client Platform" glass pill on this card.'
                          : 'Personal / In-House project — no Client Platform badge shown.'}
                      </div>
                    </div>
                  </label>

                  {draft.showClientBadge && draft.image && (
                    <div className="pt-1">
                      <div className="text-[11px] font-medium text-slate-600 mb-1.5">
                        Badge Corner
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {(
                          [
                            { id: 'top-right', label: 'Top Right' },
                            { id: 'top-left', label: 'Top Left' },
                          ] as { id: ClientBadgePosition; label: string }[]
                        ).map((opt) => {
                          const active =
                            (draft.clientBadgePosition || 'top-right') === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                setDraft({ ...draft, clientBadgePosition: opt.id })
                              }
                              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#03153E] text-white border-[#03153E]'
                                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-400'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Screenshot Upload or URL */}
                <div className="rounded-2xl p-4 bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#03153E]">
                      Project Screenshot (Optional)
                    </span>
                    {draft.image && (
                      <button
                        type="button"
                        onClick={() => setDraft({ ...draft, image: '' })}
                        className="text-[11px] font-semibold text-rose-600 hover:underline cursor-pointer"
                      >
                        Remove Screenshot
                      </button>
                    )}
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors cursor-pointer"
                  >
                    <ImagePlus className="w-4 h-4" />
                    Upload Screenshot From Computer
                  </button>

                  <input
                    type="text"
                    value={draft.image?.startsWith('data:') ? '' : draft.image || ''}
                    onChange={(e) => setDraft({ ...draft, image: e.target.value })}
                    placeholder="Or paste image URL (e.g. https://... or /projects/shot.png)"
                    className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-slate-200 text-slate-800 focus:outline-none focus:border-blue-500"
                  />
                  {draft.image?.startsWith('data:') && (
                    <div className="text-[11px] text-emerald-700 font-medium">
                      ✓ Uploaded screenshot ready (optimized WebP)
                    </div>
                  )}
                </div>

                {/* Interactive Mockup Theme Controls (When no image) */}
                {!draft.image && (
                  <div className="rounded-2xl p-4 bg-slate-50 border border-slate-200 space-y-3">
                    <div className="text-xs font-bold text-[#03153E]">
                      Auto-Mockup Layout &amp; Gradient
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-600 mb-1">Mockup Style</label>
                      <select
                        value={draft.previewTheme.mockType}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            previewTheme: {
                              ...draft.previewTheme,
                              mockType: e.target.value as ProjectItem['previewTheme']['mockType'],
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-slate-200 text-slate-800"
                      >
                        <option value="dashboard">Executive Dashboard UI</option>
                        <option value="commerce">E-Commerce / Brand Showcase</option>
                        <option value="mobile">Mobile App + Cloud Sync</option>
                        <option value="analytics">Analytics &amp; Charts</option>
                        <option value="portal">Community / Booking Portal</option>
                        <option value="automation">Developer / Automation Suite</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-600 mb-1.5">
                        Color Theme Presets
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {THEME_PRESETS.map((preset) => (
                          <button
                            key={preset.name}
                            type="button"
                            onClick={() =>
                              setDraft({
                                ...draft,
                                previewTheme: {
                                  ...draft.previewTheme,
                                  from: preset.from,
                                  via: preset.via,
                                  to: preset.to,
                                  accent: preset.accent,
                                },
                              })
                            }
                            className="flex items-center gap-2 p-2 rounded-xl bg-white border border-slate-200 hover:border-blue-400 text-left text-[11px] font-medium text-slate-700 cursor-pointer"
                          >
                            <span
                              className="w-4 h-4 rounded-full shrink-0"
                              style={{
                                background: `linear-gradient(135deg, ${preset.from}, ${preset.to})`,
                              }}
                            />
                            <span className="truncate">{preset.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-2 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setEditingMode(null)}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#04246A] to-[#0A7CFF] hover:brightness-110 disabled:opacity-60 shadow-md shadow-blue-600/20 cursor-pointer"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        {editingMode === 'create' ? 'Publish Project' : 'Save Changes'}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
