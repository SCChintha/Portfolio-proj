import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Lightbulb,
  Target,
  TrendingUp,
  X,
} from 'lucide-react';
import { sanitizeUrl } from '../utils/safeUrl';
import { GitHubIcon } from './SocialIcons';

export function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus to close button once modal mounts
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [project, onClose]);

  const safeThumb = project ? sanitizeUrl(project.thumbnail) : '';
  const safeLive = project ? sanitizeUrl(project.liveUrl) : '';
  const safeGithub = project ? sanitizeUrl(project.githubUrl) : '';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
              <div>
                <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-teal-300">
                  {project.category}
                </span>
                <h2
                  id="project-modal-title"
                  className="mt-1.5 text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-50"
                >
                  {project.title}
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 p-6">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-slate-800">
                {safeThumb ? (
                  <img
                    src={safeThumb}
                    alt={project.thumbnailAlt}
                    width={800}
                    height={500}
                    className="aspect-[16/10] h-auto w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950 to-teal-950 text-slate-200">
                    <Code2 className="h-12 w-12 text-teal-400" aria-hidden="true" />
                    <span className="font-mono text-xs text-slate-300">{project.category}</span>
                  </div>
                )}
              </div>

              {project.description && (
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.description}
                </p>
              )}

              {/* Problem & Solution */}
              {(project.details.problem || project.details.solution) && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {project.details.problem && (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                      <div className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                        <Target className="h-4 w-4 text-rose-500" aria-hidden="true" />
                        <span>Problem</span>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {project.details.problem}
                      </p>
                    </div>
                  )}

                  {project.details.solution && (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                      <div className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                        <Lightbulb
                          className="h-4 w-4 text-indigo-600 dark:text-teal-400"
                          aria-hidden="true"
                        />
                        <span>Solution</span>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {project.details.solution}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Key Features */}
              {project.details.features.length > 0 && (
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                    <CheckCircle2
                      className="h-4 w-4 text-indigo-600 dark:text-teal-400"
                      aria-hidden="true"
                    />
                    <span>Key Features</span>
                  </h3>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {project.details.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 rounded-lg border border-slate-200/80 bg-white p-3 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600 dark:bg-teal-400"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Architecture */}
              {project.details.architecture.length > 0 && (
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                    <Cpu className="h-4 w-4 text-indigo-600 dark:text-teal-400" aria-hidden="true" />
                    <span>System Architecture</span>
                  </h3>
                  <ol className="space-y-2">
                    {project.details.architecture.map((step, index) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 rounded-lg bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700 dark:bg-slate-800/50 dark:text-slate-300"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-indigo-600/10 font-mono text-xs font-bold text-indigo-700 dark:bg-teal-400/15 dark:text-teal-300">
                          {index + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Outcome */}
              {project.details.outcome && (
                <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 dark:border-teal-500/30 dark:bg-teal-500/10">
                  <div className="mb-1.5 flex items-center gap-2 text-sm font-bold text-teal-900 dark:text-teal-300">
                    <TrendingUp className="h-4 w-4" aria-hidden="true" />
                    <span>Outcome &amp; Impact</span>
                  </div>
                  <p className="text-sm leading-relaxed text-teal-950 dark:text-slate-200">
                    {project.details.outcome}
                  </p>
                </div>
              )}

              {/* Tech & Links Footer */}
              <div className="flex flex-col gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
                <ul className="flex flex-wrap gap-1.5">
                  {project.tech.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex shrink-0 items-center gap-3">
                  {safeLive && (
                    <a
                      href={safeLive}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Live Demo
                    </a>
                  )}
                  {safeGithub && (
                    <a
                      href={safeGithub}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-teal-400/60"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
