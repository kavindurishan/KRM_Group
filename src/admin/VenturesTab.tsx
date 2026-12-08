import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Building2,
  Check,
  Loader2,
  Pencil,
  Plus,
  Save,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { VentureItem } from '../data/siteData';
import {
  createAdminVenture,
  deleteAdminVenture,
  fetchAdminVentures,
  reorderAdminVentures,
  updateAdminVenture,
} from '../services/api';

interface VenturesTabProps {
  onNotify: (type: 'success' | 'error', message: string) => void;
  onCountsChanged: () => void;
}

const EMPTY_VENTURE: VentureItem = {
  id: '',
  name: '',
  badge: '',
  status: 'Coming Soon',
  tagline: '',
  description: '',
  focusAreas: [],
  logoVariant: undefined,
  isFlagship: false,
};

export const VenturesTab: React.FC<VenturesTabProps> = ({ onNotify, onCountsChanged }) => {
  const [ventures, setVentures] = useState<VentureItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingMode, setEditingMode] = useState<'create' | 'edit' | null>(null);
  const [draft, setDraft] = useState<VentureItem>(EMPTY_VENTURE);
  const [focusText, setFocusText] = useState('');
  const [saving, setSaving] = useState(false);

  const loadVentures = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const res = await fetchAdminVentures();
      setVentures(res.ventures);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to load ventures.');
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    loadVentures();
  }, []);

  const openCreate = () => {
    setDraft({ ...EMPTY_VENTURE });
    setFocusText('');
    setEditingMode('create');
  };

  const openEdit = (venture: VentureItem) => {
    setDraft({ ...venture });
    setFocusText((venture.focusAreas || []).join('\n'));
    setEditingMode('edit');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    const focusAreas = focusText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: Partial<VentureItem> = {
      ...draft,
      focusAreas,
    };

    setSaving(true);
    try {
      if (editingMode === 'create') {
        await createAdminVenture(payload);
        onCountsChanged();
        onNotify('success', `Venture "${draft.name}" added under KRM Group.`);
      } else if (editingMode === 'edit') {
        await updateAdminVenture(draft.id, payload);
        onNotify('success', `Venture "${draft.name}" updated.`);
      }
      setEditingMode(null);
      await loadVentures(true);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to save venture.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (venture: VentureItem) => {
    if (!window.confirm(`Delete venture "${venture.name}"?`)) return;
    try {
      await deleteAdminVenture(venture.id);
      setVentures((prev) => prev.filter((v) => v.id !== venture.id));
      onCountsChanged();
      onNotify('success', `Deleted "${venture.name}".`);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to delete venture.');
    }
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= ventures.length) return;
    const next = [...ventures];
    const [moved] = next.splice(index, 1);
    next.splice(nextIndex, 0, moved);
    setVentures(next);

    try {
      const res = await reorderAdminVentures(next.map((v) => v.id));
      setVentures(res.ventures);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to reorder ventures.');
      loadVentures(true);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm">
        <div>
          <h3 className="font-display text-base font-bold text-[#03153E]">
            KRM Group Divisions &amp; Ventures
          </h3>
          <p className="text-xs text-slate-500">
            Manage active subsidiaries (like KRM Technologies) and upcoming KRM Group ventures
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#04246A] to-[#0A7CFF] hover:brightness-110 shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Venture
        </button>
      </div>

      {loading ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 flex items-center justify-center gap-2 text-sm text-slate-500">
          <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
          Loading KRM Group ventures...
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {ventures.map((venture, idx) => (
            <div
              key={venture.id}
              className="rounded-2xl p-6 bg-white border border-slate-200/90 shadow-sm flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {venture.isFlagship && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-600 text-white">
                        <Star className="w-3 h-3" />
                        PRIMARY FLAGSHIP
                      </span>
                    )}
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold border ${
                        venture.status === 'Active Flagship' || venture.status === 'Expanding'
                          ? 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30'
                          : 'bg-amber-500/10 text-amber-700 border-amber-500/30'
                      }`}
                    >
                      {venture.status}
                    </span>
                  </div>

                  <span className="text-[11px] font-mono text-slate-400">{venture.badge}</span>
                </div>

                <div>
                  <h4 className="font-display text-xl font-extrabold text-[#03153E] flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-blue-600 shrink-0" />
                    {venture.name}
                  </h4>
                  <p className="text-xs font-semibold text-blue-600 mt-0.5">{venture.tagline}</p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{venture.description}</p>

                <ul className="space-y-1.5 pt-1">
                  {venture.focusAreas.map((area) => (
                    <li key={area} className="flex items-center gap-2 text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMove(idx, -1)}
                    className="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === ventures.length - 1}
                    onClick={() => handleMove(idx, 1)}
                    className="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(venture)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-[#03153E] bg-slate-100 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(venture)}
                    className="p-1.5 rounded-xl text-rose-600 bg-rose-50 hover:bg-rose-100 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {editingMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
          onClick={() => setEditingMode(null)}
        >
          <div
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h3 className="font-display text-lg font-extrabold text-[#03153E]">
                {editingMode === 'create' ? 'Add KRM Group Venture' : `Edit ${draft.name}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingMode(null)}
                className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Venture / Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.name}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                    placeholder="e.g. KRM Logistics"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Division Badge *
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.badge}
                    onChange={(e) => setDraft({ ...draft, badge: e.target.value })}
                    placeholder="e.g. Passenger & Bus Transport Division"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                  <select
                    value={draft.status}
                    onChange={(e) =>
                      setDraft({ ...draft, status: e.target.value as VentureItem['status'] })
                    }
                    className="w-full px-3 py-2.5 rounded-xl text-xs font-medium bg-slate-50 border border-slate-200 text-slate-900"
                  >
                    <option value="Active Flagship">Active Flagship</option>
                    <option value="Coming Soon">Coming Soon</option>
                    <option value="Expanding">Expanding</option>
                    <option value="Future Roadmap">Future Roadmap</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Official Logo Lockup
                  </label>
                  <select
                    value={draft.logoVariant || 'none'}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        logoVariant:
                          e.target.value === 'none'
                            ? undefined
                            : (e.target.value as 'technologies' | 'express'),
                      })
                    }
                    className="w-full px-3 py-2.5 rounded-xl text-xs font-medium bg-slate-50 border border-slate-200 text-slate-900"
                  >
                    <option value="none">Display Company Name Title</option>
                    <option value="technologies">KRM Technologies Vector Logo</option>
                    <option value="express">KRM Express Official Logo</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tagline / Headline *
                </label>
                <input
                  type="text"
                  required
                  value={draft.tagline}
                  onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
                  placeholder="e.g. Modern Passenger & Intercity Bus Transport System"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={draft.description}
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Core Focus Areas (One item per line)
                </label>
                <textarea
                  rows={4}
                  value={focusText}
                  onChange={(e) => setFocusText(e.target.value)}
                  placeholder="Safe & Comfortable Passenger Bus Fleet&#10;Punctual Intercity & Route Scheduling"
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <label className="flex items-center gap-2.5 p-3 rounded-xl bg-blue-50/70 border border-blue-200/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(draft.isFlagship)}
                  onChange={(e) => setDraft({ ...draft, isFlagship: e.target.checked })}
                  className="rounded text-blue-600"
                />
                <span className="text-xs font-medium text-[#03153E]">
                  Feature as Primary Flagship Card (Dark Hero Spotlight Card)
                </span>
              </label>

              <div className="pt-2 flex justify-end gap-2.5">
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#04246A] to-[#0A7CFF] hover:brightness-110 cursor-pointer"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Save Venture
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
