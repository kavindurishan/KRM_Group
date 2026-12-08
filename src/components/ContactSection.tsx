import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG, SiteSettings } from '../data/siteData';
import { submitProjectInquiry } from '../services/api';

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.031 2C6.508 2 2.023 6.485 2.023 12.007c0 1.766.461 3.49 1.337 5.01L2 22l5.122-1.343a9.97 9.97 0 0 0 4.906 1.287h.004c5.522 0 10.008-4.485 10.008-10.007A9.968 9.968 0 0 0 19.11 4.86 9.967 9.967 0 0 0 12.031 2Zm0 18.254h-.003a8.29 8.29 0 0 1-4.227-1.157l-.303-.18-3.039.797.811-2.963-.197-.314a8.288 8.288 0 0 1-1.273-4.43c0-4.585 3.731-8.316 8.335-8.316 2.226 0 4.318.868 5.891 2.443a8.278 8.278 0 0 1 2.44 5.892c0 4.586-3.732 8.228-8.435 8.228Zm4.568-6.224c-.25-.125-1.48-.73-1.71-.814-.229-.083-.396-.125-.563.125-.166.25-.645.813-.791.98-.146.166-.292.187-.542.062-.25-.125-1.055-.389-2.01-1.24-.743-.663-1.245-1.482-1.39-1.732-.146-.25-.016-.385.11-.51.112-.112.25-.291.374-.437.125-.146.167-.25.25-.417.084-.166.042-.312-.02-.437-.063-.125-.563-1.355-.771-1.855-.203-.487-.41-.421-.563-.429l-.479-.008c-.167 0-.438.062-.667.312-.229.25-.875.855-.875 2.084 0 1.23.896 2.418 1.021 2.585.125.166 1.763 2.692 4.271 3.774.597.258 1.063.412 1.426.527.599.19 1.144.163 1.575.099.481-.072 1.48-.605 1.688-1.189.208-.583.208-1.083.146-1.188-.063-.104-.23-.166-.48-.292Z" />
  </svg>
);

const PROJECT_TYPES = [
  'KRM Group Corporate Inquiry',
  'Client Web Application',
  'Mobile Application',
  'Business / E-Commerce Website',
  'KRM Express (Upcoming Transport)',
];

interface ContactSectionProps {
  siteConfig?: SiteSettings;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  siteConfig = SITE_CONFIG,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'success' | 'error';
    message?: string;
  }>({ status: 'idle' });

  const buildFormattedMessage = () =>
    `Hello KRM Group / KRM Technologies,\n\nName: ${name || 'Prospective Client'}\nEmail: ${
      email || 'Not specified'
    }\nInquiry Type: ${projectType}\n\nProject Brief:\n${message}`;

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setSubmitState({ status: 'idle' });

    try {
      const result = await submitProjectInquiry({
        name: name.trim(),
        email: email.trim(),
        projectType,
        message: message.trim(),
      });

      setSubmitState({
        status: 'success',
        message:
          result.message ||
          'Your project brief has been saved and delivered to KRM Group. We will get back to you shortly.',
      });
      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      setSubmitState({
        status: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'Could not save your inquiry right now. You can also reach us directly via Email or WhatsApp.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleMailtoFallback = () => {
    const subject = encodeURIComponent(`[KRM Inquiry] ${projectType} — ${name}`);
    const body = encodeURIComponent(buildFormattedMessage());
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleWhatsAppLaunch = () => {
    const text = encodeURIComponent(buildFormattedMessage());
    window.open(`https://wa.me/${siteConfig.contact.whatsapp}?text=${text}`, '_blank');
  };

  return (
    <section
      id="contact"
      className="relative py-24 bg-slate-50/80 dark:bg-[#050D21] border-t border-slate-200/70 dark:border-blue-950/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Executive Contact */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Let&apos;s Build Together
            </span>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#03153E] dark:text-white">
              Ready to Launch Your Next{' '}
              <span className="bg-gradient-to-r from-[#0055D4] to-[#38BDF8] bg-clip-text text-transparent">
                Digital Platform?
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300/90 leading-relaxed">
              Have a client project, custom web or mobile application, or strategic venture in mind?
              Reach out directly to <strong>KRM Technologies</strong> &{' '}
              <strong>KRM Group</strong>.
            </p>

            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {siteConfig.contact.availability}
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-3 pt-2">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-[#08132B] border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    Direct Email
                  </div>
                  <div className="text-sm font-semibold text-[#03153E] dark:text-white">
                    {siteConfig.contact.email}
                  </div>
                </div>
              </a>

              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-[#08132B] border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    Phone / WhatsApp
                  </div>
                  <div className="text-sm font-semibold text-[#03153E] dark:text-white">
                    {siteConfig.contact.phone}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-[#08132B] border border-slate-200/80 dark:border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    Office Address
                  </div>
                  <div className="text-sm font-semibold text-[#03153E] dark:text-white">
                    {siteConfig.contact.location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Project Brief Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleFormSubmit}
              className="rounded-3xl p-6 sm:p-9 bg-white dark:bg-[#08132B] border border-slate-200/90 dark:border-blue-900/50 shadow-xl shadow-blue-950/5 space-y-6"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-[#03153E] dark:text-white">
                  Start a Project Brief
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Submit your project brief directly to KRM Group or message us instantly via WhatsApp.
                </p>
              </div>

              {/* Project Type Selector Pills */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2.5">
                  What can we build for you?
                </label>
                <div className="flex flex-wrap gap-2">
                  {PROJECT_TYPES.map((type) => {
                    const selected = projectType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setProjectType(type)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                          selected
                            ? 'bg-gradient-to-r from-[#04246A] to-[#0A7CFF] text-white shadow-sm'
                            : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-blue-500/40'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="client-name"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Your Name / Organization
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Kasun Perera"
                    className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="client-email"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="client-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="project-brief"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Project Goals, Timeline & Requirements
                </label>
                <textarea
                  id="project-brief"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about the web app, mobile app, or website you want to build..."
                  className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              {submitState.status === 'success' && (
                <div className="rounded-xl p-3.5 bg-emerald-500/10 border border-emerald-500/25 flex items-start gap-2.5 text-xs sm:text-sm text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{submitState.message}</span>
                </div>
              )}

              {submitState.status === 'error' && (
                <div className="rounded-xl p-3.5 bg-rose-500/10 border border-rose-500/25 space-y-2 text-xs sm:text-sm text-rose-700 dark:text-rose-300">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitState.message}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleMailtoFallback}
                    className="underline font-medium cursor-pointer"
                  >
                    Open pre-filled Email instead →
                  </button>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#04246A] via-[#0055D4] to-[#0A7CFF] hover:brightness-110 disabled:opacity-65 shadow-lg shadow-blue-600/20 transition-all cursor-pointer disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending Brief...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Project Brief
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppLaunch}
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl text-sm font-semibold text-[#03153E] bg-slate-100 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-500/40 transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                  Chat on WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
