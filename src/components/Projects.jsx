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
          className="animate-pulse overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white dark:border-[#2E2925] dark:bg-[#1C1917]"
        >
          <div className="aspect-[16/10] w-full bg-[#F5F1EA] dark:bg-[#24201C]" />
          <div className="space-y-4 p-6">
            <div className="h-6 w-3/4 rounded-md bg-[#E7E5E4] dark:bg-[#2E2925]" />
            <div className="space-y-2">
              <div className="h-3.5 w-full rounded bg-[#F5F1EA] dark:bg-[#24201C]" />
              <div className="h-3.5 w-5/6 rounded bg-[#F5F1EA] dark:bg-[#24201C]" />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[0, 1, 2, 3].map((tag) => (
                <div key={tag} className="h-6 w-16 rounded-md bg-[#F5F1EA] dark:bg-[#24201C]" />
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-[#E7E5E4] pt-4 dark:border-[#2E2925]">
              <div className="h-8 w-20 rounded-lg bg-[#E7E5E4] dark:bg-[#2E2925]" />
              <div className="h-4 w-14 rounded bg-[#F5F1EA] dark:bg-[#24201C]" />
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
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[#E7E5E4] bg-[#FAF9F6] py-20 sm:py-24 dark:border-[#2E2925] dark:bg-[#141210]"
    >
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
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                      isSelected
                        ? 'bg-[#D97706] text-white shadow-xs hover:bg-[#B45309]'
                        : 'border border-[#E7E5E4] bg-white text-[#18181B] hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]'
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
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#D97706] hover:shadow-lg hover:shadow-[#18181B]/5 dark:border-[#2E2925] dark:bg-[#1C1917] dark:hover:border-[#D97706]/70 dark:hover:shadow-black/40"
                    >
                      {/* Thumbnail Trigger */}
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        aria-label={`Open case study modal for ${project.title}`}
                        className="relative block overflow-hidden border-b border-[#E7E5E4] bg-[#F5F1EA] text-left dark:border-[#2E2925] dark:bg-[#141210]"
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
                          <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#18181B] via-[#27272A] to-[#451A03] text-[#F5F1EA]">
                            <Code2 className="h-10 w-10 text-[#F59E0B]" aria-hidden="true" />
                            <span className="font-mono text-xs text-[#E7E5E4]">
                              {project.category}
                            </span>
                          </div>
                        )}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18181B]/45 via-transparent to-transparent opacity-70" />
                        <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full border border-[#E7E5E4]/80 bg-[#18181B]/90 px-3 py-1 font-mono text-xs font-semibold text-[#F5F1EA]">
                            {project.category}
                          </span>
                          {project.featured && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#D97706]/40 bg-[#FEF3C7] px-2.5 py-1 text-[10px] font-bold text-[#92400E]">
                              <Star className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                              Featured
                            </span>
                          )}
                        </div>
                        <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1 rounded-lg bg-[#18181B]/90 px-2.5 py-1 text-xs font-medium text-[#FAF9F6] opacity-95 transition-colors duration-200 group-hover:bg-[#D97706]">
                          Case Study
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </button>

                      {/* Card Content */}
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <h3 className="text-lg font-bold tracking-tight text-[#18181B] sm:text-xl dark:text-[#F5F1EA]">
                            <button
                              type="button"
                              onClick={() => setActiveProject(project)}
                              className="text-left transition-colors duration-200 hover:text-[#B45309] dark:hover:text-[#F59E0B]"
                            >
                              {project.title}
                            </button>
                          </h3>

                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#52525B] dark:text-[#D6D3D1]">
                            {project.description}
                          </p>

                          {project.tech.length > 0 && (
                            <ul className="mt-4 flex flex-wrap gap-1.5">
                              {project.tech.map((tech) => (
                                <li
                                  key={tech}
                                  className="rounded-md border border-[#E7E5E4] bg-[#F5F1EA] px-2.5 py-1 font-mono text-[11px] font-medium text-[#18181B] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#D6D3D1]"
                                >
                                  {tech}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7E5E4] pt-4 dark:border-[#2E2925]">
                          <div className="flex items-center gap-2.5">
                            {safeLive && (
                              <a
                                href={safeLive}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Live demo for ${project.title}`}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#D97706] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#B45309]"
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
                                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 text-xs font-semibold text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
                              >
                                <GitHubIcon className="h-3.5 w-3.5" />
                                GitHub
                              </a>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#B45309] transition-colors duration-200 hover:text-[#92400E] dark:text-[#F59E0B] dark:hover:text-[#FCD34D]"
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
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E7E5E4] bg-white px-5 py-2.5 text-sm font-semibold text-[#18181B] shadow-xs transition-all duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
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
