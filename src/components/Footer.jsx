import { ArrowUp, Lock, Mail, Phone } from 'lucide-react';
import { profileData as defaultProfileData } from '../data/profile';
import { resolveAssetPath } from '../utils/assets';
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './SocialIcons';

export function Footer({ profile }) {
  const profileData = profile || defaultProfileData;
  const currentYear = new Date().getFullYear();

  const rawPhone = (profileData.phone || '+919666464284').replace(/[^\d+]/g, '');
  const waDigits = rawPhone.replace(/\D/g, '');
  const callHref = `tel:${rawPhone}`;
  const whatsappHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    `Hi ${profileData.name}, I visited your portfolio and would like to connect!`,
  )}`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-[#090d16]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1.5 sm:items-start">
          <p className="text-center text-xs text-slate-600 sm:text-left dark:text-slate-400">
            &copy; {currentYear} {profileData.name}. Built with React, JavaScript &amp; Tailwind CSS.
          </p>
          {/* Subtle Admin Login link in footer (intentionally omitted from main navbar) */}
          <a
            href={resolveAssetPath('admin.html')}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-teal-400"
          >
            <Lock className="h-3 w-3" aria-hidden="true" />
            Admin Login
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profileData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profileData.email}`}
            aria-label="Email"
            className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="rounded-lg p-2 text-emerald-700 transition-colors hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-500/15"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>
          <a
            href={callHref}
            aria-label="Call"
            className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          <span className="h-4 w-px bg-slate-200 dark:bg-slate-800" aria-hidden="true" />

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-teal-400/50 dark:hover:text-teal-300"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
