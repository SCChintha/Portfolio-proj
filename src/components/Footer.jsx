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
    <footer className="border-t border-[#E7E5E4] bg-[#F5F1EA] py-9 dark:border-[#2E2925] dark:bg-[#141210]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1.5 sm:items-start">
          <p className="text-center text-xs text-[#52525B] sm:text-left dark:text-[#A8A29E]">
            &copy; {currentYear}{' '}
            <span className="font-semibold text-[#18181B] dark:text-[#F5F1EA]">
              {profileData.name}
            </span>
            . Crafted with React, JavaScript &amp; Tailwind CSS.
          </p>
          {/* Subtle Admin Login link in footer (intentionally omitted from main navbar) */}
          <a
            href={resolveAssetPath('admin.html')}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#71717A] transition-colors duration-200 hover:text-[#B45309] dark:text-[#A8A29E] dark:hover:text-[#F59E0B]"
          >
            <Lock className="h-3 w-3" aria-hidden="true" />
            Admin Login
          </a>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={profileData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-xl p-2 text-[#18181B] transition-colors duration-200 hover:bg-[#FEF3C7] hover:text-[#B45309] dark:text-[#D6D3D1] dark:hover:bg-[#292218] dark:hover:text-[#F59E0B]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-xl p-2 text-[#18181B] transition-colors duration-200 hover:bg-[#FEF3C7] hover:text-[#B45309] dark:text-[#D6D3D1] dark:hover:bg-[#292218] dark:hover:text-[#F59E0B]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profileData.email}`}
            aria-label="Email"
            className="rounded-xl p-2 text-[#18181B] transition-colors duration-200 hover:bg-[#FEF3C7] hover:text-[#B45309] dark:text-[#D6D3D1] dark:hover:bg-[#292218] dark:hover:text-[#F59E0B]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="rounded-xl p-2 text-[#B45309] transition-colors duration-200 hover:bg-[#FEF3C7] dark:text-[#F59E0B] dark:hover:bg-[#292218]"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>
          <a
            href={callHref}
            aria-label="Call"
            className="rounded-xl p-2 text-[#18181B] transition-colors duration-200 hover:bg-[#FEF3C7] hover:text-[#B45309] dark:text-[#D6D3D1] dark:hover:bg-[#292218] dark:hover:text-[#F59E0B]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          <span className="mx-1 h-4 w-px bg-[#E7E5E4] dark:bg-[#2E2925]" aria-hidden="true" />

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#18181B] shadow-[0_1px_2px_rgba(24,24,27,0.03)] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#B45309] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
