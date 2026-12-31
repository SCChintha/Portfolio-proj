import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Star,
  Trophy,
} from 'lucide-react';
import { sanitizeUrl } from '../utils/safeUrl';
import { DataNotice } from './DataNotice';
import { DynamicIcon } from './DynamicIcon';
import { SectionHeading } from './SectionHeading';

const INITIAL_VISIBLE = 3;

function CardsSkeleton({ label }) {
  return (
    <div aria-label={label} aria-busy="true" className="grid gap-5 md:grid-cols-3">
      {[0, 1, 2].map((idx) => (
        <div
          key={idx}
          className="animate-pulse rounded-2xl border border-[#E7E5E4] bg-white p-5 dark:border-[#2E2925] dark:bg-[#1C1917]"
        >
          <div className="mb-3 flex items-center justify-between">
            <div className="h-6 w-24 rounded-full bg-[#E7E5E4] dark:bg-[#2E2925]" />
            <div className="h-4 w-16 rounded bg-[#F5F1EA] dark:bg-[#24201C]" />
          </div>
          <div className="h-5 w-4/5 rounded bg-[#E7E5E4] dark:bg-[#2E2925]" />
          <div className="mt-2 h-3.5 w-1/2 rounded bg-[#F5F1EA] dark:bg-[#24201C]" />
          <div className="mt-3 space-y-1.5">
            <div className="h-3 w-full rounded bg-[#F5F1EA] dark:bg-[#24201C]" />
            <div className="h-3 w-5/6 rounded bg-[#F5F1EA] dark:bg-[#24201C]" />
          </div>
        </div>
      ))}
    </div>
  );
}

function FeaturedPill() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-[#D97706]/35 bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-bold text-[#92400E] dark:border-[#F59E0B]/35 dark:bg-[#D97706]/20 dark:text-[#FCD34D]">
      <Star className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
      Featured
    </span>
  );
}

function ShowMoreButton({ expanded, hiddenCount, label, onToggle }) {
  if (hiddenCount <= 0) return null;
  return (
    <div className="mt-6 flex justify-center">
      <button
        type="button"
        onClick={onToggle}
        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2 text-xs font-semibold text-[#18181B] shadow-xs transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
      >
        {expanded ? (
          <>
            Show Less
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          </>
        ) : (
          <>
            Show More {label} ({hiddenCount} more)
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          </>
        )}
      </button>
    </div>
  );
}

export function Experience({
  internships = [],
  hackathons = [],
  certifications = [],
  achievements = [],
  loading = false,
  error = '',
  isConfigured = true,
  onRetry,
}) {
  const [expanded, setExpanded] = useState({
    internships: false,
    hackathons: false,
    certifications: false,
    achievements: false,
  });

  const toggle = (key) =>
    setExpanded((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));

  const visibleInternships = expanded.internships
    ? internships
    : internships.slice(0, INITIAL_VISIBLE);
  const visibleHackathons = expanded.hackathons
    ? hackathons
    : hackathons.slice(0, INITIAL_VISIBLE);
  const visibleCerts = expanded.certifications
    ? certifications
    : certifications.slice(0, INITIAL_VISIBLE);
  const visibleAchievements = expanded.achievements
    ? achievements
    : achievements.slice(0, INITIAL_VISIBLE);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-[#E7E5E4] bg-[#F5F1EA] py-20 sm:py-24 dark:border-[#2E2925] dark:bg-[#1A1714]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            id="experience-heading"
            eyebrow="04 // Experience & Credentials"
            title="Internships, hackathons, certifications & achievements"
            subtitle="Featured highlights shown first — synced live from Supabase and managed in /admin."
          />

          {/* Quick Subsection Anchors */}
          <nav aria-label="Experience subsections" className="mb-12 flex flex-wrap gap-2">
            <a
              href="#internships"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 text-xs font-semibold text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
            >
              <Briefcase className="h-3.5 w-3.5 text-[#18181B] dark:text-[#F5F1EA]" aria-hidden="true" />
              Internships
            </a>
            <a
              href="#hackathons"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 text-xs font-semibold text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
            >
              <Trophy className="h-3.5 w-3.5 text-[#D97706] dark:text-[#F59E0B]" aria-hidden="true" />
              Hackathons
            </a>
            <a
              href="#certifications"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 text-xs font-semibold text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
            >
              <BadgeCheck className="h-3.5 w-3.5 text-[#B45309] dark:text-[#FBBF24]" aria-hidden="true" />
              Certifications
            </a>
            <a
              href="#achievements"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 text-xs font-semibold text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
            >
              <Award className="h-3.5 w-3.5 text-[#71717A] dark:text-[#A8A29E]" aria-hidden="true" />
              Achievements
            </a>
          </nav>
        </div>

        <div className="space-y-14">
          {/* Subsection 1: Internships (LIVE from Supabase) */}
          <div id="internships" aria-labelledby="internships-heading" className="scroll-mt-24">
            <div className="mb-6 flex items-center justify-between border-b border-[#E7E5E4] pb-3 dark:border-[#2E2925]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#18181B] text-[#FAF9F6] dark:bg-[#292218] dark:text-[#F59E0B]">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3
                    id="internships-heading"
                    className="text-xl font-bold text-[#18181B] dark:text-[#F5F1EA]"
                  >
                    Internships
                  </h3>
                  <p className="text-xs text-[#52525B] dark:text-[#A8A29E]">
                    Industry experience &amp; internship availability
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[#E7E5E4] bg-white px-3 py-1 font-mono text-xs font-semibold text-[#18181B] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA]">
                {internships.length > 0 ? `${internships.length} Completed` : 'Open to Opportunities'}
              </span>
            </div>

            {loading ? (
              <CardsSkeleton label="Loading internships" />
            ) : internships.length > 0 ? (
              <>
                <div className="space-y-5">
                  {visibleInternships.map((item, idx) => (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-xs transition-all duration-200 hover:border-[#D97706] hover:shadow-sm dark:border-[#2E2925] dark:bg-[#1C1917] dark:hover:border-[#D97706]/70"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-lg font-bold text-[#18181B] dark:text-[#F5F1EA]">
                              {item.title}
                            </h4>
                            {item.featured && <FeaturedPill />}
                          </div>
                          <p className="mt-0.5 text-sm font-medium text-[#B45309] dark:text-[#F59E0B]">
                            {item.organization}
                            {item.location && (
                              <>
                                <span className="text-[#71717A] dark:text-[#78716C]"> &bull; </span>
                                <span className="text-[#52525B] dark:text-[#A8A29E]">
                                  {item.location}
                                </span>
                              </>
                            )}
                          </p>
                        </div>
                        {item.period && (
                          <span className="rounded-lg border border-[#E7E5E4] bg-[#F5F1EA] px-3 py-1 font-mono text-xs font-medium text-[#18181B] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#D6D3D1]">
                            {item.period}
                          </span>
                        )}
                      </div>
                      {item.highlights?.length > 0 && (
                        <ul className="mt-4 space-y-2">
                          {item.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#D6D3D1]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97706] dark:bg-[#F59E0B]"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.article>
                  ))}
                </div>
                <ShowMoreButton
                  expanded={expanded.internships}
                  hiddenCount={Math.max(0, internships.length - INITIAL_VISIBLE)}
                  label="Internships"
                  onToggle={() => toggle('internships')}
                />
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col justify-between gap-6 rounded-2xl border border-dashed border-[#D97706]/50 bg-white p-6 sm:flex-row sm:items-center dark:border-[#D97706]/40 dark:bg-[#1C1917]"
              >
                <div className="space-y-2">
                  <h4 className="text-base font-bold text-[#18181B] sm:text-lg dark:text-[#F5F1EA]">
                    Seeking Software Engineering, Java Backend &amp; Cloud Internships
                  </h4>
                  <p className="max-w-2xl text-sm leading-relaxed text-[#52525B] dark:text-[#D6D3D1]">
                    Currently a B.Tech. CSE undergraduate (2024–2028) at KLEF with a 9.38 CGPA, hands-on
                    Spring Boot hackathon builds, and strong Java DSA fundamentals (200+ LeetCode solved).
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {['Java', 'Spring Boot', 'Microservices', 'MySQL & PostgreSQL', 'Docker', 'AWS'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#E7E5E4] bg-[#F5F1EA] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#18181B] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#D6D3D1]"
                        >
                          {tag}
                        </span>
                      ),
                    )}
                  </div>
                </div>
                <a
                  href="#contact"
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-[#D97706] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#B45309] sm:self-center"
                >
                  Connect for Roles
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </motion.div>
            )}
          </div>

          {/* Subsection 2: Hackathons (LIVE from Supabase) */}
          <div id="hackathons" aria-labelledby="hackathons-heading" className="scroll-mt-24">
            <div className="mb-6 flex items-center justify-between border-b border-[#E7E5E4] pb-3 dark:border-[#2E2925]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D97706]/30 bg-[#FEF3C7] text-[#B45309] dark:border-[#F59E0B]/30 dark:bg-[#D97706]/15 dark:text-[#F59E0B]">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3
                    id="hackathons-heading"
                    className="text-xl font-bold text-[#18181B] dark:text-[#F5F1EA]"
                  >
                    Hackathons
                  </h3>
                  <p className="text-xs text-[#52525B] dark:text-[#A8A29E]">
                    Smart India Hackathon &amp; campus rapid prototyping
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[#D97706]/30 bg-[#FEF3C7] px-3 py-1 font-mono text-xs font-semibold text-[#92400E] dark:border-[#F59E0B]/30 dark:bg-[#D97706]/15 dark:text-[#FCD34D]">
                {hackathons.length} {hackathons.length === 1 ? 'Event' : 'Events'}
              </span>
            </div>

            {loading ? (
              <CardsSkeleton label="Loading hackathons" />
            ) : hackathons.length === 0 ? (
              <DataNotice
                variant="empty"
                title="No hackathons published yet"
                message="Add hackathon entries from the Admin Panel (/admin) under the Hackathons tab."
              />
            ) : (
              <>
                <div className="relative space-y-5 before:absolute before:top-3 before:bottom-3 before:left-4 before:w-px before:bg-[#D6D3D1] sm:before:left-6 dark:before:bg-[#2E2925]">
                  {visibleHackathons.map((item, idx) => (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      className="relative pl-11 sm:pl-16"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-6 left-2.5 h-3.5 w-3.5 rounded-full bg-[#D97706] ring-4 ring-[#F5F1EA] sm:left-[18px] dark:bg-[#F59E0B] dark:ring-[#1A1714]"
                      />

                      <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs transition-all duration-200 hover:border-[#D97706] hover:shadow-sm sm:p-6 dark:border-[#2E2925] dark:bg-[#1C1917] dark:hover:border-[#D97706]/70">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              {item.role && (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D97706]/30 bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-semibold text-[#92400E] dark:border-[#F59E0B]/30 dark:bg-[#D97706]/15 dark:text-[#FCD34D]">
                                  {item.role}
                                </span>
                              )}
                              {item.featured && <FeaturedPill />}
                            </div>
                            <h4 className="mt-2.5 text-lg font-bold text-[#18181B] dark:text-[#F5F1EA]">
                              {item.title}
                            </h4>
                            <p className="mt-0.5 text-sm font-medium text-[#B45309] dark:text-[#F59E0B]">
                              {item.organization}
                            </p>
                          </div>

                          {item.period && (
                            <span className="rounded-lg border border-[#E7E5E4] bg-[#F5F1EA] px-3 py-1 font-mono text-xs font-medium text-[#18181B] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#D6D3D1]">
                              {item.period}
                            </span>
                          )}
                        </div>

                        {item.highlights?.length > 0 && (
                          <ul className="mt-4 space-y-2">
                            {item.highlights.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#D6D3D1]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97706] dark:bg-[#F59E0B]"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </motion.article>
                  ))}
                </div>
                <ShowMoreButton
                  expanded={expanded.hackathons}
                  hiddenCount={Math.max(0, hackathons.length - INITIAL_VISIBLE)}
                  label="Hackathons"
                  onToggle={() => toggle('hackathons')}
                />
              </>
            )}
          </div>

          {/* Subsection 3: Certifications (LIVE from Supabase) */}
          <div id="certifications" aria-labelledby="certifications-heading" className="scroll-mt-24">
            <div className="mb-6 flex items-center justify-between border-b border-[#E7E5E4] pb-3 dark:border-[#2E2925]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E5E4] bg-white text-[#B45309] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#FBBF24]">
                  <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3
                    id="certifications-heading"
                    className="text-xl font-bold text-[#18181B] dark:text-[#F5F1EA]"
                  >
                    Certifications
                  </h3>
                  <p className="text-xs text-[#52525B] dark:text-[#A8A29E]">
                    Verified credentials synced live from Supabase
                  </p>
                </div>
              </div>
              {!loading && isConfigured && !error && (
                <span className="rounded-full border border-[#E7E5E4] bg-white px-3 py-1 font-mono text-xs font-semibold text-[#18181B] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA]">
                  {certifications.length} {certifications.length === 1 ? 'Credential' : 'Credentials'}
                </span>
              )}
            </div>

            {loading ? (
              <CardsSkeleton label="Loading certifications" />
            ) : !isConfigured ? (
              <DataNotice
                variant="setup"
                title="Connect Supabase to display live certifications"
                message="Configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, run supabase/schema.sql, then add certifications from /admin."
              />
            ) : error ? (
              <DataNotice
                variant="error"
                title="Could not load certifications"
                message={error}
                onRetry={onRetry}
              />
            ) : certifications.length === 0 ? (
              <DataNotice
                variant="empty"
                title="No certifications added yet"
                message="Open the Admin Panel (/admin) and add your first certification — it will appear here instantly on refresh."
              />
            ) : (
              <>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {visibleCerts.map((cert, idx) => {
                    const safeImage = sanitizeUrl(cert.imageUrl);
                    const safeCredential = sanitizeUrl(cert.credentialUrl);

                    return (
                      <motion.article
                        key={cert.id}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.35, delay: idx * 0.05 }}
                        className="flex flex-col overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white shadow-xs transition-all duration-200 hover:border-[#D97706] hover:shadow-sm dark:border-[#2E2925] dark:bg-[#1C1917] dark:hover:border-[#D97706]/70"
                      >
                        {safeImage && (
                          <div className="overflow-hidden border-b border-[#E7E5E4] bg-[#F5F1EA] dark:border-[#2E2925] dark:bg-[#141210]">
                            <img
                              src={safeImage}
                              alt={`${cert.title} certificate preview`}
                              loading="lazy"
                              className="aspect-[16/9] h-auto w-full object-cover"
                            />
                          </div>
                        )}

                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-[#F5F1EA] px-2.5 py-0.5 text-xs font-semibold text-[#18181B] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#F5F1EA]">
                                  <BadgeCheck className="h-3.5 w-3.5 text-[#D97706] dark:text-[#F59E0B]" aria-hidden="true" />
                                  {cert.category || 'Certification'}
                                </span>
                                {cert.featured && <FeaturedPill />}
                              </div>
                              {cert.date && (
                                <span className="font-mono text-[11px] font-medium text-[#71717A] dark:text-[#A8A29E]">
                                  {cert.date}
                                </span>
                              )}
                            </div>

                            <h4 className="mt-3 text-base font-bold text-[#18181B] dark:text-[#F5F1EA]">
                              {cert.title}
                            </h4>
                            <p className="mt-1 text-xs font-semibold text-[#B45309] dark:text-[#F59E0B]">
                              {cert.issuer}
                            </p>
                          </div>

                          {safeCredential && (
                            <div className="mt-4 border-t border-[#E7E5E4] pt-3 dark:border-[#2E2925]">
                              <a
                                href={safeCredential}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] hover:underline dark:text-[#F59E0B]"
                              >
                                Verify Credential
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            </div>
                          )}
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
                <ShowMoreButton
                  expanded={expanded.certifications}
                  hiddenCount={Math.max(0, certifications.length - INITIAL_VISIBLE)}
                  label="Certifications"
                  onToggle={() => toggle('certifications')}
                />
              </>
            )}
          </div>

          {/* Subsection 4: Achievements (LIVE from Supabase) */}
          <div id="achievements" aria-labelledby="achievements-heading" className="scroll-mt-24">
            <div className="mb-6 flex items-center justify-between border-b border-[#E7E5E4] pb-3 dark:border-[#2E2925]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E5E4] bg-white text-[#18181B] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3
                    id="achievements-heading"
                    className="text-xl font-bold text-[#18181B] dark:text-[#F5F1EA]"
                  >
                    Achievements
                  </h3>
                  <p className="text-xs text-[#52525B] dark:text-[#A8A29E]">
                    Competitive programming milestones &amp; academic honors
                  </p>
                </div>
              </div>
              {!loading && isConfigured && !error && (
                <span className="rounded-full border border-[#E7E5E4] bg-white px-3 py-1 font-mono text-xs font-semibold text-[#18181B] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA]">
                  {achievements.length} {achievements.length === 1 ? 'Highlight' : 'Highlights'}
                </span>
              )}
            </div>

            {loading ? (
              <CardsSkeleton label="Loading achievements" />
            ) : !isConfigured ? (
              <DataNotice
                variant="setup"
                title="Connect Supabase to display live achievements"
                message="Configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, then run supabase/schema.sql to seed your achievements."
              />
            ) : error ? (
              <DataNotice
                variant="error"
                title="Could not load achievements"
                message={error}
                onRetry={onRetry}
              />
            ) : achievements.length === 0 ? (
              <DataNotice
                variant="empty"
                title="No achievements added yet"
                message="Open the Admin Panel (/admin) under the Achievements tab to publish milestones."
              />
            ) : (
              <>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {visibleAchievements.map((item, idx) => {
                    const safeLink = sanitizeUrl(item.credentialUrl);

                    return (
                      <motion.article
                        key={item.id}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.35, delay: idx * 0.05 }}
                        className="flex flex-col justify-between rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs transition-all duration-200 hover:border-[#D97706] hover:shadow-sm dark:border-[#2E2925] dark:bg-[#1C1917] dark:hover:border-[#D97706]/70"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E5E4] bg-[#F5F1EA] dark:border-[#2E2925] dark:bg-[#24201C]">
                                <DynamicIcon
                                  name={item.icon || 'trophy'}
                                  className="h-4 w-4 text-[#D97706] dark:text-[#F59E0B]"
                                />
                              </span>
                              {item.featured && <FeaturedPill />}
                            </div>
                            {item.date && (
                              <span className="font-mono text-[11px] font-medium text-[#71717A] dark:text-[#A8A29E]">
                                {item.date}
                              </span>
                            )}
                          </div>

                          <h4 className="mt-3 text-base font-bold text-[#18181B] dark:text-[#F5F1EA]">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-xs font-semibold text-[#B45309] dark:text-[#F59E0B]">
                            {item.organization}
                          </p>

                          {item.description && (
                            <p className="mt-3 text-xs leading-relaxed text-[#52525B] dark:text-[#D6D3D1]">
                              {item.description}
                            </p>
                          )}
                        </div>

                        {safeLink && (
                          <div className="mt-4 border-t border-[#E7E5E4] pt-3 dark:border-[#2E2925]">
                            <a
                              href={safeLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] hover:underline dark:text-[#F59E0B]"
                            >
                              View Profile
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        )}
                      </motion.article>
                    );
                  })}
                </div>
                <ShowMoreButton
                  expanded={expanded.achievements}
                  hiddenCount={Math.max(0, achievements.length - INITIAL_VISIBLE)}
                  label="Achievements"
                  onToggle={() => toggle('achievements')}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
