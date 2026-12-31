import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  FolderGit2,
  Star,
} from 'lucide-react';
import { sanitizeUrl } from '../utils/safeUrl';
import { DataNotice } from './DataNotice';
import { ProjectModal } from './ProjectModal';
import { SectionHeading } from './SectionHeading';
import { GitHubIcon } from './SocialIcons';

const INITIAL_VISIBLE_COUNT = 3;

function ProjectsSkeleton() {
  return (
    <div
      aria-label="Loading projects"
      aria-busy="true"
      className="grid gap-7 md:grid-cols-2 lg:grid-cols-3"
    >
      {[0, 1, 2].map((idx) => (
        <div
          key={idx}
          className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/85"
        >
          <div className="aspect-[16/10] w-full bg-slate-200 dark:bg-slate-800" />
          <div className="space-y-4 p-6">
            <div className="h-6 w-3/4 rounded-md bg-slate-200 dark:bg-slate-800" />
            <div className="space-y-2">
              <div className="h-3.5 w-full rounded bg-slate-200/80 dark:bg-slate-800/80" />
              <div className="h-3.5 w-5/6 rounded bg-slate-200/80 dark:bg-slate-800/80" />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[0, 1, 2, 3].map((tag) => (
                <div key={tag} className="h-6 w-16 rounded-md bg-slate-100 dark:bg-slate-800/70" />
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="h-8 w-20 rounded-lg bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-14 rounded bg-slate-200/80 dark:bg-slate-800/80" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Projects({
  projects = [],
  loading = false,
  error = '',
  isConfigured = true,
  onRetry,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(projects.map((project) => project.category).filter(Boolean)),
    );
    return ['All', ...unique];
  }, [projects]);

  useEffect(() => {
    if (!categories.includes(selectedCategory)) {
      setSelectedCategory('All');
    }
  }, [categories, selectedCategory]);

  // Featured items always come first (already pre-sorted by usePortfolioData)
  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((project) => project.category === selectedCategory);
  }, [projects, selectedCategory]);

  const displayedProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, INITIAL_VISIBLE_COUNT);
  const hiddenCount = Math.max(0, filteredProjects.length - INITIAL_VISIBLE_COUNT);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="projects-heading"
            eyebrow="03 // Selected Projects"
            title="Engineering case studies"
            subtitle="Featured work shown first — filter by domain or open any card to inspect the architecture and outcome."
          />

          {/* Category Filter Buttons */}
          {!loading && categories.length > 1 && (
            <div
              role="group"
              aria-label="Filter projects by category"
              className="mb-12 flex flex-wrap gap-2"
            >
              {categories.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedCategory(category);
                      setShowAll(false);
                    }}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/25'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-teal-400/50 dark:hover:text-teal-300'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {loading ? (
          <ProjectsSkeleton />
        ) : !isConfigured ? (
          <DataNotice
            variant="setup"
            title="Connect Supabase to load live projects"
            message="Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env (and Vercel Environment Variables), then run supabase/schema.sql to seed your projects."
          />
        ) : error ? (
          <DataNotice
            variant="error"
            title="Could not load projects"
            message={error}
            onRetry={onRetry}
          />
        ) : projects.length === 0 ? (
          <DataNotice
            variant="empty"
            title="No projects published yet"
            message="Add your first project inside the Admin Panel under the Projects tab to see it live here."
          />
        ) : (
          <>
            <motion.div layout className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {displayedProjects.map((project, index) => {
                  const safeThumb = sanitizeUrl(project.thumbnail);
                  const safeLive = sanitizeUrl(project.liveUrl);
                  const safeGithub = sanitizeUrl(project.githubUrl);

                  return (
                    <motion.article
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3, delay: index * 0.04 }}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900/85 dark:hover:border-indigo-500/50 dark:hover:shadow-black/40"
                    >
                      {/* Thumbnail Trigger */}
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        aria-label={`Open case study modal for ${project.title}`}
                        className="relative block overflow-hidden bg-slate-950 text-left"
                      >
                        {safeThumb ? (
                          <img
                            src={safeThumb}
                            alt={project.thumbnailAlt}
                            width={800}
                            height={500}
                            loading="lazy"
                            className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950 to-teal-950 text-slate-200">
                            <Code2 className="h-10 w-10 text-teal-400" aria-hidden="true" />
                            <span className="font-mono text-xs text-slate-300">
                              {project.category}
                            </span>
                          </div>
                        )}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80" />
                        <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full border border-white/15 bg-slate-950/80 px-3 py-1 font-mono text-xs font-semibold text-teal-300 backdrop-blur-sm">
                            {project.category}
                          </span>
                          {project.featured && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/90 px-2.5 py-1 text-[10px] font-bold text-slate-950 backdrop-blur-sm">
                              <Star className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                              Featured
                            </span>
                          )}
                        </div>
                        <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1 rounded-lg bg-slate-950/85 px-2.5 py-1 text-xs font-medium text-white opacity-90 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                          Case Study
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </button>

                      {/* Card Content */}
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <h3 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-50">
                            <button
                              type="button"
                              onClick={() => setActiveProject(project)}
                              className="text-left transition-colors hover:text-indigo-600 dark:hover:text-teal-300"
                            >
                              {project.title}
                            </button>
                          </h3>

                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {project.description}
                          </p>

                          {project.tech.length > 0 && (
                            <ul className="mt-4 flex flex-wrap gap-1.5">
                              {project.tech.map((tech) => (
                                <li
                                  key={tech}
                                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-300"
                                >
                                  {tech}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                          <div className="flex items-center gap-2.5">
                            {safeLive && (
                              <a
                                href={safeLive}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Live demo for ${project.title}`}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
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
                                aria-label={`GitHub repository for ${project.title}`}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-teal-400/60 dark:hover:text-teal-300"
                              >
                                <GitHubIcon className="h-3.5 w-3.5" />
                                GitHub
                              </a>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 transition-colors hover:text-indigo-500 dark:text-teal-300 dark:hover:text-teal-200"
                          >
                            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Details
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>

            {/* Show More / Show Less Toggle */}
            {hiddenCount > 0 && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-teal-400/60 dark:hover:text-teal-300"
                >
                  {showAll ? (
                    <>
                      Show Less
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      Show More Projects ({hiddenCount} more)
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
