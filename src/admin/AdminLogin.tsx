import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { KrmLogo } from '../components/KrmLogo';
import { adminLogin, AdminUser } from '../services/api';

interface AdminLoginProps {
  onLoginSuccess: (admin: AdminUser) => void;
  onExitToSite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onExitToSite }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setError('');
    setLoading(true);
    try {
      const res = await adminLogin(email.trim(), password);
      onLoginSuccess(res.admin);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#040B1A] text-white flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="absolute inset-0 bg-krm-grid-dark pointer-events-none" />
      <div className="absolute -top-36 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-blue-600/20 blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-32 right-0 w-[420px] h-[360px] rounded-full bg-sky-500/10 blur-[120px] pointer-events-none" />

      <div className="relative w-full max-w-md">
        <button
          type="button"
          onClick={onExitToSite}
          className="mb-6 inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-sky-300 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to KRM Group Website
        </button>

        <div className="rounded-3xl p-7 sm:p-9 bg-[#08132B]/95 backdrop-blur-2xl border border-blue-800/50 shadow-2xl shadow-black/60">
          {/* Brand Header */}
          <div className="flex flex-col items-center text-center">
            <div className="px-5 py-4 rounded-2xl bg-[#040C1E] border border-blue-900/60 mb-4">
              <KrmLogo variant="group" theme="dark" markHeight="h-12" />
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-blue-500/15 text-sky-300 border border-blue-400/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              Executive Control Center
            </span>
            <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-white">
              Admin Sign In
            </h1>
            <p className="mt-1 text-xs text-slate-400">
              Sign in to manage KRM Group projects, ventures, inquiries &amp; site settings.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {error && (
              <div className="rounded-xl p-3.5 bg-rose-500/10 border border-rose-500/30 flex items-start gap-2.5 text-xs text-rose-300">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="krmgroup.sl@gmail.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm bg-[#040B1A] border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-11 py-3 rounded-xl text-sm bg-[#040B1A] border border-slate-800 text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#04246A] via-[#0055D4] to-[#0A7CFF] hover:brightness-110 disabled:opacity-60 shadow-lg shadow-blue-600/25 transition-all cursor-pointer disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                'Sign In to Control Panel'
              )}
            </button>
          </form>
        </div>

        <p className="mt-5 text-center text-[11px] font-mono text-slate-500">
          Protected KRM Group Administration • Unauthorized access prohibited
        </p>
      </div>
    </div>
  );
};
