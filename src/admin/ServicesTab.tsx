import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Globe,
  Layers,
  Loader2,
  Pencil,
  Plus,
  Save,
  ShieldCheck,
  Smartphone,
  Trash2,
  X,
} from 'lucide-react';
import { ServiceItem } from '../data/siteData';
import {
  createAdminService,
  deleteAdminService,
  fetchAdminServices,
  reorderAdminServices,
  updateAdminService,
} from '../services/api';

interface ServicesTabProps {
  onNotify: (type: 'success' | 'error', message: string) => void;
  onCountsChanged: () => void;
}

const ICON_MAP: Record<ServiceItem['iconName'], React.FC<{ className?: string }>> = {
  Globe,
  Smartphone,
  Layers,
  ShieldCheck,
};

const EMPTY_SERVICE: ServiceItem = {
  id: '',
  iconName: 'Globe',
  title: '',
  description: '',
  deliverables: [],
};

export const ServicesTab: React.FC<ServicesTabProps> = ({ onNotify, onCountsChanged }) => {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingMode, setEditingMode] = useState<'create' | 'edit' | null>(null);
  const [draft, setDraft] = useState<ServiceItem>(EMPTY_SERVICE);
  const [deliverablesText, setDeliverablesText] = useState('');
  const [saving, setSaving] = useState(false);

  const loadServices = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminServices();
      setServices(res.services);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to load services.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const openCreate = () => {
    setDraft({ ...EMPTY_SERVICE });
    setDeliverablesText('');
    setEditingMode('create');
  };

  const openEdit = (service: ServiceItem) => {
    setDraft({ ...service });
    setDeliverablesText((service.deliverables || []).join('\n'));
    setEditingMode('edit');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    const deliverables = deliverablesText
      .split('\n')
      .map((d) => d.trim())
      .filter(Boolean);

    setSaving(true);
    try {
      if (editingMode === 'create') {
        const res = await createAdminService({ ...draft, deliverables });
        setServices((prev) => [...prev, res.service]);
        onCountsChanged();
        onNotify('success', `Service "${res.service.title}" added.`);
      } else if (editingMode === 'edit') {
        const res = await updateAdminService(draft.id, { ...draft, deliverables });
        setServices((prev) => prev.map((s) => (s.id === draft.id ? res.service : s)));
        onNotify('success', `Service "${res.service.title}" updated.`);
      }
      setEditingMode(null);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to save service.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (service: ServiceItem) => {
    if (!window.confirm(`Delete service "${service.title}"?`)) return;
    try {
      await deleteAdminService(service.id);
      setServices((prev) => prev.filter((s) => s.id !== service.id));
      onCountsChanged();
      onNotify('success', `Deleted "${service.title}".`);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to delete service.');
    }
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= services.length) return;
    const next = [...services];
    const [moved] = next.splice(index, 1);
    next.splice(nextIndex, 0, moved);
    setServices(next);

    try {
      const res = await reorderAdminServices(next.map((s) => s.id));
      setServices(res.services);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to reorder services.');
      loadServices();
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm">
        <div>
          <h3 className="font-display text-base font-bold text-[#03153E]">
            KRM Technologies Engineering Services
          </h3>
          <p className="text-xs text-slate-500">
            Manage the service cards &amp; deliverables displayed in the Solutions section
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#04246A] to-[#0A7CFF] hover:brightness-110 shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Service
        </button>
      </div>

      {loading ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 flex items-center justify-center gap-2 text-sm text-slate-500">
          <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
          Loading services...
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-5">
          {services.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName] || Globe;
            return (
              <div
                key={service.id}
                className="rounded-2xl p-6 bg-white border border-slate-200/90 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#041B4D] to-[#0A7CFF] text-white flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold text-[#03153E]">
                    {service.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {service.deliverables.map((d) => (
                      <span
                        key={d}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 text-slate-700 border border-slate-200/70"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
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
                      disabled={idx === services.length - 1}
                      onClick={() => handleMove(idx, 1)}
                      className="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-35 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(service)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-[#03153E] bg-slate-100 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(service)}
                      className="p-1.5 rounded-xl text-rose-600 bg-rose-50 hover:bg-rose-100 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {editingMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
          onClick={() => setEditingMode(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h3 className="font-display text-lg font-extrabold text-[#03153E]">
                {editingMode === 'create' ? 'Add Service Offering' : `Edit ${draft.title}`}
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
              <div className="grid sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Service Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.title}
                    onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    placeholder="e.g. Custom Web Applications"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Icon</label>
                  <select
                    value={draft.iconName}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        iconName: e.target.value as ServiceItem['iconName'],
                      })
                    }
                    className="w-full px-3 py-2.5 rounded-xl text-xs font-medium bg-slate-50 border border-slate-200 text-slate-900"
                  >
                    <option value="Globe">Globe (Web)</option>
                    <option value="Smartphone">Smartphone (Mobile)</option>
                    <option value="Layers">Layers (Business/Platform)</option>
                    <option value="ShieldCheck">Shield (Cloud/Security)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Service Description *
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
                  Deliverables Tags (One item per line)
                </label>
                <textarea
                  rows={3}
                  value={deliverablesText}
                  onChange={(e) => setDeliverablesText(e.target.value)}
                  placeholder="React / Next.js / TypeScript&#10;Real-time Dashboards & Portals&#10;Role-Based Auth & Admin Panels"
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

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
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
