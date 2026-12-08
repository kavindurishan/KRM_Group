import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  ExternalLink,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  Layers,
  Loader2,
  LogOut,
  Menu,
  RefreshCw,
  Settings,
  ShieldCheck,
  X,
} from 'lucide-react';
import { KrmLogo } from '../components/KrmLogo';
import {
  AdminAuthError,
  AdminOverviewResponse,
  AdminUser,
  fetchAdminMe,
  fetchAdminOverview,
  getAdminToken,
  setAdminToken,
} from '../services/api';
import { AdminLogin } from './AdminLogin';
import { AdminTabId, OverviewTab } from './OverviewTab';
import { InquiriesTab } from './InquiriesTab';
import { ProjectsTab } from './ProjectsTab';
import { VenturesTab } from './VenturesTab';
import { ServicesTab } from './ServicesTab';
import { SettingsTab } from './SettingsTab';
import { AccountTab } from './AccountTab';

interface AdminAppProps {
  onExitToSite: () => void;
}

interface ToastState {
  id: number;
  type: 'success' | 'error';
  message: string;
}

const VALID_TABS: AdminTabId[] = [
  'overview',
  'inquiries',
  'projects',
  'ventures',
  'services',
  'settings',
  'account',
];

function resolveInitialAdminTab(): AdminTabId {
  if (typeof window === 'undefined') return 'overview';

  const parts = window.location.pathname.replace(/^\/+|\/+$/g, '').split('/');
  if (parts[0] === 'admin' && parts[1] && VALID_TABS.includes(parts[1] as AdminTabId)) {
    return parts[1] as AdminTabId;
  }

  try {
    const saved = sessionStorage.getItem('krm_admin_active_tab');
    if (saved && VALID_TABS.includes(saved as AdminTabId)) {
      return saved as AdminTabId;
    }
  } catch {
    // Ignore storage error
  }

  return 'overview';
}

export const AdminApp: React.FC<AdminAppProps> = ({ onExitToSite }) => {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [checkingAuth, setCheckingAuth] = useState<boolean>(() => Boolean(getAdminToken()));
  const [activeTab, setActiveTabState] = useState<AdminTabId>(resolveInitialAdminTab);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [overview, setOverview] = useState<AdminOverviewResponse | null>(null);
  const [loadingOverview, setLoadingOverview] = useState(false);
  const [openNewProjectOnMount, setOpenNewProjectOnMount] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const setActiveTab = useCallback((nextTab: AdminTabId) => {
    setActiveTabState((prevTab) => {
      try {
        sessionStorage.setItem('krm_admin_active_tab', nextTab);
        if (prevTab !== nextTab) {
          sessionStorage.removeItem('krm_admin_scroll_y');
        }
      } catch {
        // Ignore storage error
      }
      const targetUrl = nextTab === 'overview' ? '/admin' : `/admin/${nextTab}`;
      if (typeof window !== 'undefined' && window.location.pathname !== targetUrl) {
        window.history.replaceState(null, '', targetUrl);
      }
      if (typeof window !== 'undefined' && prevTab !== nextTab) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
      return nextTab;
    });
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem('krm_admin_active_tab', activeTab);
    } catch {
      // Ignore
    }
    const targetUrl = activeTab === 'overview' ? '/admin' : `/admin/${activeTab}`;
    if (window.location.pathname !== targetUrl) {
      window.history.replaceState(null, '', targetUrl);
    }
  }, [activeTab]);

  useEffect(() => {
    if (!admin) return;

    let savedY = 0;
    try {
      savedY = Number(sessionStorage.getItem('krm_admin_scroll_y') || '0');
    } catch {
      savedY = 0;
    }

    let restored = savedY <= 0;
    const tryRestoreScroll = () => {
      if (restored) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll >= savedY - 40) {
        window.scrollTo({ top: savedY, behavior: 'instant' as ScrollBehavior });
        restored = true;
      }
    };

    tryRestoreScroll();
    const observer = new ResizeObserver(() => tryRestoreScroll());
    observer.observe(document.body);
    const stopRestoreTimer = setTimeout(() => {
      restored = true;
      observer.disconnect();
    }, 2000);

    const handleScroll = () => {
      if (!restored) return;
      try {
        sessionStorage.setItem('krm_admin_scroll_y', String(Math.round(window.scrollY)));
      } catch {
        // Ignore
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      clearTimeout(stopRestoreTimer);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [admin]);

  const notify = useCallback((type: 'success' | 'error', message: string) => {
    const id = Date.now();
    setToast({ id, type, message });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 4200);
  }, []);

  const handleSignOut = useCallback(() => {
    setAdminToken(null);
    setAdmin(null);
    setOverview(null);
  }, []);

  const loadOverview = useCallback(async () => {
    if (!getAdminToken()) return;
    setLoadingOverview(true);
    try {
      const data = await fetchAdminOverview();
      setOverview(data);
    } catch (err) {
      if (err instanceof AdminAuthError) {
        handleSignOut();
      } else {
        notify('error', err instanceof Error ? err.message : 'Failed to refresh dashboard.');
      }
    } finally {
      setLoadingOverview(false);
    }
  }, [handleSignOut, notify]);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'KRM Group — Admin Control Panel';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      setCheckingAuth(false);
      return;
    }

    let cancelled = false;
    fetchAdminMe()
      .then((res) => {
        if (!cancelled) {
          setAdmin(res.admin);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setAdminToken(null);
          setAdmin(null);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setCheckingAuth(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (admin) {
      loadOverview();
    }
  }, [admin, loadOverview]);

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#040B1A] text-white flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-7 h-7 animate-spin text-sky-400" />
        <span className="text-xs font-mono text-slate-400">
          Verifying KRM Admin session...
        </span>
      </div>
    );
  }

  if (!admin) {
    return (
      <AdminLogin
        onLoginSuccess={(loggedInAdmin) => {
          setAdmin(loggedInAdmin);
          notify('success', `Welcome back, ${loggedInAdmin.name}!`);
        }}
        onExitToSite={onExitToSite}
      />
    );
  }

  const unreadCount = overview?.counts.inquiriesNew ?? 0;

  const navItems: {
    id: AdminTabId;
    label: string;
    icon: React.FC<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'inquiries', label: 'Client Inquiries', icon: Inbox, badge: unreadCount },
    { id: 'projects', label: 'Portfolio Projects', icon: FolderKanban },
    { id: 'ventures', label: 'KRM Group Ventures', icon: Building2 },
    { id: 'services', label: 'Tech Services', icon: Layers },
    { id: 'settings', label: 'Site & Contact Info', icon: Settings },
    { id: 'account', label: 'Account Security', icon: ShieldCheck },
  ];

  const currentTabMeta = navItems.find((item) => item.id === activeTab) || navItems[0];

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full justify-between">
      <div>
        {/* Brand Lockup */}
        <div className="px-5 py-5 border-b border-slate-800/80 flex items-center justify-between">
          <div>
            <KrmLogo variant="group" theme="dark" markHeight="h-9" />
            <div className="mt-2 text-[10px] font-mono uppercase tracking-widest text-sky-400 font-semibold">
              Admin Control Center
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#0055D4] to-[#0A7CFF] text-white shadow-md shadow-blue-600/20'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                      active ? 'bg-white text-[#03153E]' : 'bg-rose-500 text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile & Logout */}
      <div className="p-4 border-t border-slate-800/80 space-y-3">
        <div className="px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10">
          <div className="text-xs font-bold text-white truncate">{admin.name}</div>
          <div className="text-[11px] font-mono text-slate-400 truncate">{admin.email}</div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onExitToSite}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Live Site
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 bg-[#050D21] text-white border-r border-slate-800 sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-slate-950/70 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="w-72 h-full bg-[#050D21] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/90 px-4 sm:px-7 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-display text-lg sm:text-xl font-extrabold text-[#03153E]">
                {currentTabMeta.label}
              </h1>
              <p className="text-[11px] font-mono text-slate-400 hidden sm:block">
                KRM Group of Companies • Live MongoDB Administration
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={loadOverview}
              title="Refresh counts"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loadingOverview ? 'animate-spin' : ''}`} />
            </button>

            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#03153E] bg-slate-100 hover:bg-blue-50 hover:text-blue-700 border border-slate-200 transition-colors"
            >
              <span>Open Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>

        {/* Floating Toast Notification */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 max-w-sm animate-bounce-in">
            <div
              className={`rounded-2xl px-4 py-3 shadow-xl border flex items-center gap-2.5 text-xs font-semibold ${
                toast.type === 'success'
                  ? 'bg-[#03153E] text-white border-blue-500/40'
                  : 'bg-rose-950 text-rose-100 border-rose-500/40'
              }`}
            >
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              )}
              <span>{toast.message}</span>
            </div>
          </div>
        )}

        {/* Active Tab Workspace */}
        <main className="p-4 sm:p-7 flex-1">
          {activeTab === 'overview' && (
            <OverviewTab
              overview={overview}
              loading={loadingOverview}
              onSelectTab={setActiveTab}
              onQuickNewProject={() => {
                setOpenNewProjectOnMount(true);
                setActiveTab('projects');
              }}
            />
          )}

          {activeTab === 'inquiries' && (
            <InquiriesTab onNotify={notify} onCountsChanged={loadOverview} />
          )}

          {activeTab === 'projects' && (
            <ProjectsTab
              openNewOnMount={openNewProjectOnMount}
              onConsumedOpenNew={() => setOpenNewProjectOnMount(false)}
              onNotify={notify}
              onCountsChanged={loadOverview}
            />
          )}

          {activeTab === 'ventures' && (
            <VenturesTab onNotify={notify} onCountsChanged={loadOverview} />
          )}

          {activeTab === 'services' && (
            <ServicesTab onNotify={notify} onCountsChanged={loadOverview} />
          )}

          {activeTab === 'settings' && <SettingsTab onNotify={notify} />}

          {activeTab === 'account' && (
            <AccountTab
              admin={admin}
              onAdminUpdated={(updated) => setAdmin(updated)}
              onNotify={notify}
            />
          )}
        </main>
      </div>
    </div>
  );
};
