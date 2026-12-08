import React, { useEffect, useState } from 'react';
import { Globe, Loader2, Phone, Save, Sparkles } from 'lucide-react';
import { SITE_CONFIG, SiteSettings } from '../data/siteData';
import { fetchAdminSettings, updateAdminSettings } from '../services/api';

interface SettingsTabProps {
  onNotify: (type: 'success' | 'error', message: string) => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({ onNotify }) => {
  const [settings, setSettings] = useState<SiteSettings>(SITE_CONFIG);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchAdminSettings()
      .then((res) => {
        if (cancelled) return;
        setSettings({
          ...SITE_CONFIG,
          ...res.settings,
          heroHeadline: { ...SITE_CONFIG.heroHeadline, ...(res.settings.heroHeadline || {}) },
          contact: { ...SITE_CONFIG.contact, ...(res.settings.contact || {}) },
          socials: { ...SITE_CONFIG.socials, ...(res.settings.socials || {}) },
          stats:
            Array.isArray(res.settings.stats) && res.settings.stats.length > 0
              ? res.settings.stats
              : SITE_CONFIG.stats,
        });
      })
      .catch((err) => {
        if (!cancelled) {
          onNotify('error', err instanceof Error ? err.message : 'Failed to load site settings.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    setSaving(true);
    try {
      const res = await updateAdminSettings(settings);
      setSettings(res.settings);
      onNotify('success', 'Website contact, hero & social settings updated live!');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to save settings.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl bg-white border border-slate-200 p-12 flex items-center justify-center gap-2 text-sm text-slate-500">
        <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
        Loading site configuration...
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-5xl">
      {/* Card 1: Contact & Head Office Details */}
      <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-sm space-y-5">
        <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Phone className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-display text-base font-extrabold text-[#03153E]">
              Corporate Contact Desk &amp; WhatsApp
            </h3>
            <p className="text-xs text-slate-500">
              Updates the Contact section, WhatsApp direct buttons, and Footer contact cards
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Official Email Address
            </label>
            <input
              type="email"
              required
              value={settings.contact.email}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, email: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Display Hotline / Phone Number
            </label>
            <input
              type="text"
              required
              value={settings.contact.phone}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, phone: e.target.value },
                })
              }
              placeholder="077 827 7802"
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              WhatsApp Number (Country code without +, e.g. 94778277802)
            </label>
            <input
              type="text"
              required
              value={settings.contact.whatsapp}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, whatsapp: e.target.value },
                })
              }
              placeholder="94778277802"
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Availability Status Pill
            </label>
            <input
              type="text"
              value={settings.contact.availability}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, availability: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Head Office Address
          </label>
          <input
            type="text"
            value={settings.contact.location}
            onChange={(e) =>
              setSettings({
                ...settings,
                contact: { ...settings.contact, location: e.target.value },
              })
            }
            className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Card 2: Hero Section Headlines & Executive Stats */}
      <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-sm space-y-5">
        <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-display text-base font-extrabold text-[#03153E]">
              Hero Section &amp; Executive Metrics
            </h3>
            <p className="text-xs text-slate-500">
              Customize the main homepage headline, executive summary, and 4 highlight stats
            </p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Hero Top Badge</label>
          <input
            type="text"
            value={settings.heroBadge}
            onChange={(e) => setSettings({ ...settings, heroBadge: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl text-xs font-mono bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="grid sm:grid-cols-3 gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Headline Start
            </label>
            <input
              type="text"
              value={settings.heroHeadline.prefix}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  heroHeadline: { ...settings.heroHeadline, prefix: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-blue-600 mb-1">
              Blue Gradient Highlight
            </label>
            <input
              type="text"
              value={settings.heroHeadline.highlight}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  heroHeadline: { ...settings.heroHeadline, highlight: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-blue-50/50 border border-blue-200 text-slate-900 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Headline End</label>
            <input
              type="text"
              value={settings.heroHeadline.suffix}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  heroHeadline: { ...settings.heroHeadline, suffix: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Hero Executive Description
          </label>
          <textarea
            rows={3}
            value={settings.heroDescription}
            onChange={(e) => setSettings({ ...settings, heroDescription: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 resize-none"
          />
        </div>

        <div>
          <div className="text-xs font-semibold text-slate-700 mb-2">
            Executive Metrics Strip (4 Cards)
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {settings.stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
              >
                <input
                  type="text"
                  value={stat.value}
                  onChange={(e) => {
                    const next = [...settings.stats];
                    next[idx] = { ...next[idx], value: e.target.value };
                    setSettings({ ...settings, stats: next });
                  }}
                  placeholder="Value (e.g. 100%)"
                  className="w-full px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-200 text-[#03153E]"
                />
                <input
                  type="text"
                  value={stat.label}
                  onChange={(e) => {
                    const next = [...settings.stats];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setSettings({ ...settings, stats: next });
                  }}
                  placeholder="Label"
                  className="w-full px-2.5 py-1.5 rounded-lg text-xs bg-white border border-slate-200 text-slate-800"
                />
                <input
                  type="text"
                  value={stat.detail}
                  onChange={(e) => {
                    const next = [...settings.stats];
                    next[idx] = { ...next[idx], detail: e.target.value };
                    setSettings({ ...settings, stats: next });
                  }}
                  placeholder="Sub-detail"
                  className="w-full px-2.5 py-1.5 rounded-lg text-[11px] bg-white border border-slate-200 text-slate-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Card 3: Social Links */}
      <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-sm space-y-5">
        <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
          <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-display text-base font-extrabold text-[#03153E]">
              Official Social Media Links
            </h3>
            <p className="text-xs text-slate-500">Displayed in the website footer</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Facebook URL</label>
            <input
              type="text"
              value={settings.socials.facebook}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socials: { ...settings.socials, facebook: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">LinkedIn URL</label>
            <input
              type="text"
              value={settings.socials.linkedin}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socials: { ...settings.socials, linkedin: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">GitHub URL</label>
            <input
              type="text"
              value={settings.socials.github}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socials: { ...settings.socials, github: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Instagram URL</label>
            <input
              type="text"
              value={settings.socials.instagram}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socials: { ...settings.socials, instagram: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-900"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#04246A] via-[#0055D4] to-[#0A7CFF] hover:brightness-110 disabled:opacity-60 shadow-lg shadow-blue-600/20 cursor-pointer"
        >
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Saving Settings...
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Save All Website Settings
            </>
          )}
        </button>
      </div>
    </form>
  );
};
