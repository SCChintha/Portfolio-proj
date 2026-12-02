import { motion } from 'framer-motion';
import { Award, BadgeCheck, Briefcase, ExternalLink, Trophy } from 'lucide-react';
import { experiences } from '../data/profile';
import { SectionHeading } from './SectionHeading';

function getExperienceBadge(type) {
  switch (type) {
    case 'Internship':
      return {
        icon: <Briefcase className="h-4 w-4" aria-hidden="true" />,
        badgeClass:
          'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
        dotClass: 'bg-indigo-600 dark:bg-indigo-400',
      };
    case 'Hackathon':
      return {
        icon: <Trophy className="h-4 w-4" aria-hidden="true" />,
        badgeClass:
          'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/30',
        dotClass: 'bg-teal-600 dark:bg-teal-400',
      };
    case 'Certification':
      return {
        icon: <BadgeCheck className="h-4 w-4" aria-hidden="true" />,
        badgeClass:
          'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
        dotClass: 'bg-amber-500 dark:bg-amber-400',
      };
    case 'Award':
    default:
      return {
        icon: <Award className="h-4 w-4" aria-hidden="true" />,
        badgeClass:
          'bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-500/30',
        dotClass: 'bg-purple-600 dark:bg-purple-400',
      };
  }
}

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-slate-200/70 bg-slate-100/50 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-slate-950/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="experience-heading"
          eyebrow="04 // Experience & Achievements"
          title="Internships, hackathons & certifications"
          subtitle="Hands-on engineering roles, national hackathon finals, and verified cloud credentials."
        />

        <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-4 before:w-px before:bg-slate-300 sm:before:left-6 dark:before:bg-slate-800">
          {experiences.map((item, idx) => {
            const { icon, badgeClass, dotClass } = getExperienceBadge(item.type);

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="relative pl-11 sm:pl-16"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-2.5 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 ring-slate-100 sm:left-[18px] dark:ring-[#090d16] ${dotClass}`}
                />

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-indigo-300 sm:p-6 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-indigo-500/50">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}
                      >
                        {icon}
                        {item.type}
                      </span>
                      <h3 className="mt-2.5 text-lg font-bold text-slate-900 dark:text-slate-50">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-indigo-700 dark:text-teal-300">
                        {item.organization}
                        <span className="text-slate-400 dark:text-slate-600"> &bull; </span>
                        <span className="text-slate-600 dark:text-slate-400">{item.location}</span>
                      </p>
                    </div>

                    <span className="rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {item.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-teal-400"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {item.credentialUrl && (
                    <div className="mt-4 pt-2">
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:underline dark:text-teal-300"
                      >
                        View Credential Info
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
