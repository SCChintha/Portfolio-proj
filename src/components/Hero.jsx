import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, Mail, Terminal } from 'lucide-react';
import { profileData as defaultProfileData } from '../data/profile';
import { trackResumeClick } from '../lib/analytics';
import { sanitizeUrl } from '../utils/safeUrl';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

/**
 * Lightweight typing effect hook that cycles through role titles
 * while respecting `prefers-reduced-motion`.
 */
function useTypingRole(roles, disabled) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(roles[0]?.length ?? 0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (disabled || roles.length <= 1) return;

    const currentRole = roles[roleIndex] ?? '';
    let delay = isDeleting ? 35 : 65;

    if (!isDeleting && charCount === currentRole.length) {
      delay = 1800;
    } else if (isDeleting && charCount === 0) {
      delay = 300;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < currentRole.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === currentRole.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setRoleIndex((idx) => (idx + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, disabled, isDeleting, roleIndex, roles]);

  if (disabled) return roles[0] ?? '';
  return (roles[roleIndex] ?? '').slice(0, charCount);
}

export function Hero({ profile }) {
  const profileData = profile || defaultProfileData;
  const prefersReducedMotion = useReducedMotion();
  const typedRole = useTypingRole(profileData.roles, prefersReducedMotion);
  const resumeHref = sanitizeUrl(profileData.resumeUrl);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[#E7E5E4] bg-[#FAF9F6] py-20 sm:py-28 lg:py-32 dark:border-[#2E2925] dark:bg-[#141210]"
    >
      {/* Subtle Paper Dot Texture */}
      <div aria-hidden="true" className="bg-dot-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Editorial Intro & CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#E7E5E4] bg-[#F5F1EA] px-4 py-1.5 text-xs font-medium text-[#18181B] dark:border-[#2E2925] dark:bg-[#1F1B18] dark:text-[#F5F1EA]">
            <span className="h-2 w-2 rounded-full bg-[#D97706]" aria-hidden="true" />
            <span>{profileData.availability}</span>
          </div>

          <h1
            id="hero-heading"
            className="font-serif text-4xl font-bold tracking-tight text-[#18181B] sm:text-5xl lg:text-6xl lg:leading-[1.08] dark:text-[#F5F1EA]"
          >
            Hi, I&apos;m{' '}
            <span className="relative inline-block text-[#D97706] dark:text-[#F59E0B]">
              {profileData.name}
            </span>
          </h1>

          {/* Typing / Role Line */}
          <div className="mt-5 flex min-h-[2.25rem] items-center gap-2 text-base font-medium text-[#18181B] sm:text-lg dark:text-[#E7E5E4]">
            <span className="font-mono text-[#D97706] dark:text-[#F59E0B]" aria-hidden="true">
              —
            </span>
            <span className="sr-only">{profileData.role}</span>
            <span aria-hidden="true" className="font-sans">
              {typedRole}
              <span className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-[#D97706] align-middle" />
            </span>
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#71717A] sm:text-lg dark:text-[#A8A29E]">
            {profileData.heroIntro}
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[#D97706] px-6 py-3 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(217,119,6,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B45309]"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {resumeHref && (
              <a
                href={resumeHref}
                download={`${profileData.name.replace(/\s+/g, '-')}-Resume.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackResumeClick()}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E7E5E4] bg-white px-6 py-3 text-sm font-semibold text-[#18181B] shadow-[0_1px_2px_rgba(24,24,27,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97706] hover:bg-[#FEF3C7] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            )}
          </div>

          {/* Social Links */}
          <div className="mt-9 flex items-center gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#71717A] dark:text-[#A8A29E]">
              Connect
            </span>
            <span className="h-px w-8 bg-[#E7E5E4] dark:bg-[#2E2925]" aria-hidden="true" />
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E5E4] bg-white text-[#18181B] shadow-[0_1px_2px_rgba(24,24,27,0.03)] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#B45309] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E5E4] bg-white text-[#18181B] shadow-[0_1px_2px_rgba(24,24,27,0.03)] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#B45309] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profileData.email}`}
              aria-label={`Email ${profileData.name}`}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E5E4] bg-white text-[#18181B] shadow-[0_1px_2px_rgba(24,24,27,0.03)] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#B45309] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Editorial Dossier Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white shadow-[0_8px_30px_rgba(24,24,27,0.05)] dark:border-[#2E2925] dark:bg-[#1C1917]">
            <div className="flex items-center justify-between border-b border-[#E7E5E4] bg-[#F5F1EA] px-5 py-3.5 dark:border-[#2E2925] dark:bg-[#24201C]">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#D97706]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#71717A]/40" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#18181B]/25 dark:bg-[#A8A29E]/30" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#52525B] dark:text-[#A8A29E]">
                <Terminal className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                <span>developer.json</span>
              </div>
            </div>

            <div className="p-6 font-mono text-xs leading-7 sm:text-sm">
              <p className="text-[#71717A] dark:text-[#A8A29E]">{'{'}</p>
              <p className="pl-4">
                <span className="text-[#71717A] dark:text-[#A8A29E]">&quot;name&quot;</span>:{' '}
                <span className="font-medium text-[#18181B] dark:text-[#F5F1EA]">
                  &quot;{profileData.name}&quot;
                </span>
                ,
              </p>
              <p className="pl-4">
                <span className="text-[#71717A] dark:text-[#A8A29E]">&quot;degree&quot;</span>:{' '}
                <span className="font-medium text-[#18181B] dark:text-[#F5F1EA]">
                  &quot;{profileData.heroSpec.degree}&quot;
                </span>
                ,
              </p>
              <p className="pl-4">
                <span className="text-[#71717A] dark:text-[#A8A29E]">&quot;cgpa&quot;</span>:{' '}
                <span className="font-semibold text-[#B45309] dark:text-[#F59E0B]">
                  &quot;{profileData.heroSpec.cgpa}&quot;
                </span>
                ,
              </p>
              <p className="pl-4">
                <span className="text-[#71717A] dark:text-[#A8A29E]">&quot;location&quot;</span>:{' '}
                <span className="text-[#18181B] dark:text-[#F5F1EA]">
                  &quot;{profileData.location}&quot;
                </span>
                ,
              </p>
              <p className="pl-4">
                <span className="text-[#71717A] dark:text-[#A8A29E]">&quot;stack&quot;</span>: [
                <span className="text-[#18181B] dark:text-[#E7E5E4]">
                  {profileData.heroSpec.stack.map((tech, i) => (
                    <span key={tech}>
                      &quot;{tech}&quot;{i < profileData.heroSpec.stack.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </span>
                ],
              </p>
              <p className="pl-4">
                <span className="text-[#71717A] dark:text-[#A8A29E]">
                  &quot;currentlyExploring&quot;
                </span>
                :{' '}
                <span className="font-medium text-[#B45309] dark:text-[#F59E0B]">
                  &quot;{profileData.heroSpec.currentlyExploring}&quot;
                </span>
              </p>
              <p className="text-[#71717A] dark:text-[#A8A29E]">{'}'}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
