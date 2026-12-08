import React, { useState } from 'react';
import { KeyRound, Loader2, Mail, Save, ShieldCheck, User } from 'lucide-react';
import { AdminUser, updateAdminAccount } from '../services/api';

interface AccountTabProps {
  admin: AdminUser;
  onAdminUpdated: (admin: AdminUser) => void;
  onNotify: (type: 'success' | 'error', message: string) => void;
}

export const AccountTab: React.FC<AccountTabProps> = ({ admin, onAdminUpdated, onNotify }) => {
  const [name, setName] = useState(admin.name || 'KRM Group Admin');
  const [email, setEmail] = useState(admin.email || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    if (newPassword && newPassword !== confirmPassword) {
      onNotify('error', 'New password and confirmation do not match.');
      return;
    }

    setSaving(true);
    try {
      const res = await updateAdminAccount({
        name: name.trim(),
        email: email.trim(),
        currentPassword,
        ...(newPassword ? { newPassword } : {}),
      });
      onAdminUpdated(res.admin);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      onNotify('success', res.message || 'Admin credentials updated successfully.');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to update credentials.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="flex items-start gap-3.5 pb-4 border-b border-slate-100">
          <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-lg font-extrabold text-[#03153E]">
              Admin Login &amp; Password Security
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Update your admin display name, login email, or change your password. Changing
              credentials automatically invalidates older browser sessions.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Display Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Admin Login Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Current Password <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter your current password to confirm changes"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                New Password (Optional)
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Min. 6 characters"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Confirm New Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#04246A] via-[#0055D4] to-[#0A7CFF] hover:brightness-110 disabled:opacity-60 shadow-md shadow-blue-600/20 transition-all cursor-pointer"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Updating Credentials...
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Security Settings
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
