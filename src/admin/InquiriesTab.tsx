import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Inbox,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Save,
  Search,
  Trash2,
} from 'lucide-react';
import { InquiryItem, InquiryStatus } from '../data/siteData';
import {
  deleteAdminInquiry,
  fetchAdminInquiries,
  updateAdminInquiry,
} from '../services/api';

interface InquiriesTabProps {
  onNotify: (type: 'success' | 'error', message: string) => void;
  onCountsChanged: () => void;
}

const STATUS_OPTIONS: { id: InquiryStatus; label: string; badgeClass: string }[] = [
  {
    id: 'new',
    label: 'New',
    badgeClass: 'bg-rose-500/10 text-rose-700 border-rose-500/30',
  },
  {
    id: 'in-progress',
    label: 'In Progress',
    badgeClass: 'bg-amber-500/10 text-amber-700 border-amber-500/30',
  },
  {
    id: 'replied',
    label: 'Replied',
    badgeClass: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30',
  },
  {
    id: 'archived',
    label: 'Archived',
    badgeClass: 'bg-slate-200/70 text-slate-600 border-slate-300',
  },
];

export const InquiriesTab: React.FC<InquiriesTabProps> = ({ onNotify, onCountsChanged }) => {
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>('all');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const loadInquiries = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminInquiries();
      setInquiries(res.inquiries);
      if (res.inquiries.length > 0 && !selectedId) {
        setSelectedId(res.inquiries[0].id);
        setNoteDraft(res.inquiries[0].adminNote || '');
      }
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to load inquiries.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInquiries();
  }, []);

  const filtered = inquiries.filter((item) => {
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.projectType.toLowerCase().includes(q) ||
      item.message.toLowerCase().includes(q)
    );
  });

  const selected = inquiries.find((i) => i.id === selectedId) || filtered[0] || null;

  useEffect(() => {
    if (selected) {
      setNoteDraft(selected.adminNote || '');
    }
  }, [selected?.id]);

  const handleStatusChange = async (inquiry: InquiryItem, nextStatus: InquiryStatus) => {
    try {
      const res = await updateAdminInquiry(inquiry.id, { status: nextStatus });
      setInquiries((prev) => prev.map((item) => (item.id === inquiry.id ? res.inquiry : item)));
      onCountsChanged();
      onNotify('success', `Marked inquiry as "${nextStatus}".`);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to update status.');
    }
  };

  const handleSaveNote = async () => {
    if (!selected || savingNote) return;
    setSavingNote(true);
    try {
      const res = await updateAdminInquiry(selected.id, { adminNote: noteDraft });
      setInquiries((prev) => prev.map((item) => (item.id === selected.id ? res.inquiry : item)));
      onNotify('success', 'Admin note saved.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to save note.');
    } finally {
      setSavingNote(false);
    }
  };

  const handleDelete = async (inquiry: InquiryItem) => {
    if (!window.confirm(`Delete inquiry from "${inquiry.name}"? This cannot be undone.`)) return;
    try {
      const currentIdx = filtered.findIndex((item) => item.id === inquiry.id);
      await deleteAdminInquiry(inquiry.id);
      const remainingFiltered = filtered.filter((item) => item.id !== inquiry.id);
      setInquiries((prev) => prev.filter((item) => item.id !== inquiry.id));
      if (selected?.id === inquiry.id) {
        const nextNeighbor =
          remainingFiltered[currentIdx] || remainingFiltered[currentIdx - 1] || null;
        setSelectedId(nextNeighbor ? nextNeighbor.id : null);
      }
      onCountsChanged();
      onNotify('success', 'Inquiry deleted.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to delete inquiry.');
    }
  };

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="space-y-5">
      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: `All (${inquiries.length})` },
              {
                id: 'new',
                label: `New (${inquiries.filter((i) => i.status === 'new').length})`,
              },
              {
                id: 'in-progress',
                label: `In Progress (${inquiries.filter((i) => i.status === 'in-progress').length})`,
              },
              {
                id: 'replied',
                label: `Replied (${inquiries.filter((i) => i.status === 'replied').length})`,
              },
              {
                id: 'archived',
                label: `Archived (${inquiries.filter((i) => i.status === 'archived').length})`,
              },
            ] as const
          ).map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#03153E] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search client, email, brief..."
            className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {loading ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 flex items-center justify-center gap-2 text-sm text-slate-500">
          <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
          Loading client inquiries...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center space-y-2">
          <Inbox className="w-8 h-8 text-slate-300 mx-auto" />
          <div className="font-display font-bold text-slate-700">No inquiries found</div>
          <p className="text-xs text-slate-500">
            Client messages submitted through your website contact form will appear here.
          </p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Left List */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200/90 divide-y divide-slate-100 overflow-hidden shadow-sm">
            {filtered.map((item) => {
              const isSelected = selected?.id === item.id;
              const statusMeta =
                STATUS_OPTIONS.find((s) => s.id === item.status) || STATUS_OPTIONS[0];

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left p-4 transition-colors cursor-pointer ${
                    isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-bold text-sm text-[#03153E] truncate">{item.name}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase font-semibold border shrink-0 ${statusMeta.badgeClass}`}
                    >
                      {statusMeta.label}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-blue-600 mt-0.5 truncate">
                    {item.projectType}
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1.5 leading-relaxed">
                    {item.message}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span className="truncate">{item.email}</span>
                    <span className="shrink-0 ml-2">
                      {new Date(item.createdAt).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                      })}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Detail Inspector */}
          {selected && (
            <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-blue-600 font-semibold">
                    {selected.projectType}
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-[#03153E] mt-0.5">
                    {selected.name}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span>{selected.email}</span>
                    {selected.phone && <span>• {selected.phone}</span>}
                    <span>
                      • Received{' '}
                      {new Date(selected.createdAt).toLocaleString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(selected)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>

              {/* Status Pipeline Pills */}
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2">
                  Inquiry Status
                </div>
                <div className="flex flex-wrap gap-2">
                  {STATUS_OPTIONS.map((opt) => {
                    const active = selected.status === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleStatusChange(selected, opt.id)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#03153E] text-white border-[#03153E] shadow-xs'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-400'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Full Project Brief */}
              <div className="rounded-2xl p-4 bg-slate-50 border border-slate-200/80">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2">
                  Submitted Project Brief
                </div>
                <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                  {selected.message}
                </p>
              </div>

              {/* Direct Reply Actions */}
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(
                    `Re: ${selected.projectType} — KRM Group`
                  )}&body=${encodeURIComponent(
                    `Hello ${selected.name},\n\nThank you for reaching out to KRM Group regarding "${selected.projectType}".\n\n`
                  )}`}
                  onClick={() => {
                    if (selected.status === 'new') {
                      handleStatusChange(selected, 'replied');
                    }
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#04246A] to-[#0A7CFF] hover:brightness-110 transition-all"
                >
                  <Mail className="w-4 h-4" />
                  Reply via Email
                </a>

                <button
                  type="button"
                  onClick={() => handleCopyEmail(selected.email)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copied Email
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Email
                    </>
                  )}
                </button>

                {selected.phone && (
                  <a
                    href={`https://wa.me/${selected.phone.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    WhatsApp Client
                  </a>
                )}
              </div>

              {/* Internal Admin Notes */}
              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#03153E]">
                  <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                  Private Internal Note (Only visible to Admin)
                </label>
                <textarea
                  rows={3}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Add follow-up notes, quotation details, or call summary..."
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-blue-500 resize-none"
                />
                <button
                  type="button"
                  onClick={handleSaveNote}
                  disabled={savingNote}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#03153E] bg-slate-100 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer"
                >
                  {savingNote ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Save className="w-3.5 h-3.5 text-blue-600" />
                  )}
                  Save Internal Note
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
