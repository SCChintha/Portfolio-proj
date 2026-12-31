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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18181B]/60 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E7E5E4] bg-white shadow-2xl dark:border-[#2E2925] dark:bg-[#1C1917]"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#E7E5E4] bg-white/95 px-6 py-4 backdrop-blur-sm dark:border-[#2E2925] dark:bg-[#1C1917]/95">
              <div>
                <span className="inline-block rounded-full border border-[#D97706]/30 bg-[#FEF3C7] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#92400E] dark:border-[#F59E0B]/30 dark:bg-[#F59E0B]/15 dark:text-[#FCD34D]">
                  {project.category}
                </span>
                <h2
                  id="project-modal-title"
                  className="mt-1.5 text-xl font-bold text-[#18181B] sm:text-2xl dark:text-[#F5F1EA]"
                >
                  {project.title}
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 p-6">
              <div className="overflow-hidden rounded-xl border border-[#E7E5E4] bg-[#F5F1EA] dark:border-[#2E2925] dark:bg-[#141210]">
                {safeThumb ? (
                  <img
                    src={safeThumb}
                    alt={project.thumbnailAlt}
                    width={800}
                    height={500}
                    className="aspect-[16/10] h-auto w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#18181B] via-[#27272A] to-[#451A03] text-[#F5F1EA]">
                    <Code2 className="h-12 w-12 text-[#F59E0B]" aria-hidden="true" />
                    <span className="font-mono text-xs text-[#E7E5E4]">{project.category}</span>
                  </div>
                )}
              </div>

              {project.description && (
                <p className="text-sm leading-relaxed text-[#52525B] dark:text-[#D6D3D1]">
                  {project.description}
                </p>
              )}

              {/* Problem & Solution */}
              {(project.details.problem || project.details.solution) && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {project.details.problem && (
                    <div className="rounded-xl border border-[#E7E5E4] bg-[#F5F1EA] p-4 dark:border-[#2E2925] dark:bg-[#141210]">
                      <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[#18181B] dark:text-[#F5F1EA]">
                        <Target className="h-4 w-4 text-[#B91C1C] dark:text-[#F87171]" aria-hidden="true" />
                        <span>Problem</span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#52525B] dark:text-[#D6D3D1]">
                        {project.details.problem}
                      </p>
                    </div>
                  )}

                  {project.details.solution && (
                    <div className="rounded-xl border border-[#E7E5E4] bg-[#F5F1EA] p-4 dark:border-[#2E2925] dark:bg-[#141210]">
                      <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[#18181B] dark:text-[#F5F1EA]">
                        <Lightbulb
                          className="h-4 w-4 text-[#D97706] dark:text-[#F59E0B]"
                          aria-hidden="true"
                        />
                        <span>Solution</span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#52525B] dark:text-[#D6D3D1]">
                        {project.details.solution}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Key Features */}
              {project.details.features.length > 0 && (
                <div>
                  <h3 className="font-sans mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#18181B] dark:text-[#F5F1EA]">
                    <CheckCircle2
                      className="h-4 w-4 text-[#D97706] dark:text-[#F59E0B]"
                      aria-hidden="true"
                    />
                    <span>Key Features</span>
                  </h3>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {project.details.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 rounded-xl border border-[#E7E5E4] bg-white p-3 text-sm text-[#52525B] dark:border-[#2E2925] dark:bg-[#141210]/70 dark:text-[#D6D3D1]"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97706] dark:bg-[#F59E0B]"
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
                  <h3 className="font-sans mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#18181B] dark:text-[#F5F1EA]">
                    <Cpu className="h-4 w-4 text-[#D97706] dark:text-[#F59E0B]" aria-hidden="true" />
                    <span>System Architecture</span>
                  </h3>
                  <ol className="space-y-2">
                    {project.details.architecture.map((step, index) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 rounded-xl bg-[#F5F1EA] px-3.5 py-2.5 text-sm text-[#52525B] dark:bg-[#24201C] dark:text-[#D6D3D1]"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#FEF3C7] font-mono text-xs font-bold text-[#92400E] dark:bg-[#D97706]/20 dark:text-[#FCD34D]">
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
                <div className="rounded-xl border border-[#D97706]/35 bg-[#FEF3C7] p-4 dark:border-[#F59E0B]/30 dark:bg-[#D97706]/15">
                  <div className="mb-1.5 flex items-center gap-2 text-sm font-bold text-[#92400E] dark:text-[#FCD34D]">
                    <TrendingUp className="h-4 w-4" aria-hidden="true" />
                    <span>Outcome &amp; Impact</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#78350F] dark:text-[#F5F1EA]">
                    {project.details.outcome}
                  </p>
                </div>
              )}

              {/* Tech & Links Footer */}
              <div className="flex flex-col gap-4 border-t border-[#E7E5E4] pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-[#2E2925]">
                <ul className="flex flex-wrap gap-1.5">
                  {project.tech.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-[#E7E5E4] bg-[#F5F1EA] px-2.5 py-1 font-mono text-xs font-medium text-[#18181B] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#D6D3D1]"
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
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#D97706] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#B45309]"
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
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2 text-xs font-semibold text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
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
