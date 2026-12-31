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
      className="relative overflow-hidden border-b border-slate-200/70 py-20 sm:py-28 lg:py-32 dark:border-slate-800/70"
    >
      {/* Subtle Animated Ambient Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-dot-grid absolute inset-0 opacity-70" />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.08, 1], opacity: [0.35, 0.5, 0.35] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-28 -left-24 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-600/20"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.1, 1], opacity: [0.25, 0.4, 0.25] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-teal-400/20 blur-3xl dark:bg-teal-500/15"
        />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Intro & CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/90 px-3.5 py-1.5 text-xs font-medium text-indigo-800 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-200">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
            </span>
            <span>{profileData.availability}</span>
          </div>

          <h1
            id="hero-heading"
            className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-slate-50"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-teal-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-teal-300">
              {profileData.name}
            </span>
          </h1>

          {/* Typing / Role Line */}
          <div className="mt-4 flex min-h-[2.25rem] items-center gap-2 text-lg font-semibold text-slate-700 sm:text-xl dark:text-slate-200">
            <span className="font-mono text-indigo-600 dark:text-teal-400" aria-hidden="true">
              &gt;
            </span>
            <span className="sr-only">{profileData.role}</span>
            <span aria-hidden="true" className="font-mono">
              {typedRole}
              <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-indigo-600 align-middle dark:bg-teal-400" />
            </span>
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {profileData.heroIntro}
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition-all hover:-translate-y-0.5 hover:bg-indigo-500 focus-visible:outline-indigo-500"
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
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-teal-400/60 dark:hover:text-teal-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            )}
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Connect
            </span>
            <span className="h-px w-6 bg-slate-300 dark:bg-slate-700" aria-hidden="true" />
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500/60 dark:hover:text-indigo-300"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500/60 dark:hover:text-indigo-300"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profileData.email}`}
              aria-label={`Email ${profileData.name}`}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-teal-500 hover:text-teal-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-teal-500/60 dark:hover:text-teal-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Compact Developer Spec Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-xl shadow-slate-900/5 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-black/30">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-slate-400">
                <Terminal className="h-3.5 w-3.5 text-indigo-600 dark:text-teal-400" aria-hidden="true" />
                <span>developer.json</span>
              </div>
            </div>

            <div className="p-5 font-mono text-xs leading-6 sm:p-6 sm:text-sm">
              <p className="text-slate-500 dark:text-slate-400">{'{'}</p>
              <p className="pl-4">
                <span className="text-indigo-700 dark:text-indigo-300">&quot;name&quot;</span>:{' '}
                <span className="text-teal-700 dark:text-teal-300">&quot;{profileData.name}&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-indigo-700 dark:text-indigo-300">&quot;degree&quot;</span>:{' '}
                <span className="text-teal-700 dark:text-teal-300">&quot;{profileData.heroSpec.degree}&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-indigo-700 dark:text-indigo-300">&quot;cgpa&quot;</span>:{' '}
                <span className="text-teal-700 dark:text-teal-300">&quot;{profileData.heroSpec.cgpa}&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-indigo-700 dark:text-indigo-300">&quot;location&quot;</span>:{' '}
                <span className="text-teal-700 dark:text-teal-300">&quot;{profileData.location}&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-indigo-700 dark:text-indigo-300">&quot;stack&quot;</span>: [
                <span className="text-slate-700 dark:text-slate-200">
                  {profileData.heroSpec.stack.map((tech, i) => (
                    <span key={tech}>
                      &quot;{tech}&quot;{i < profileData.heroSpec.stack.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </span>
                ],
              </p>
              <p className="pl-4">
                <span className="text-indigo-700 dark:text-indigo-300">&quot;currentlyExploring&quot;</span>:{' '}
                <span className="text-teal-700 dark:text-teal-300">
                  &quot;{profileData.heroSpec.currentlyExploring}&quot;
                </span>
              </p>
              <p className="text-slate-500 dark:text-slate-400">{'}'}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
