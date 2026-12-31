import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';
import { educationList } from '../data/profile';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-[#E7E5E4] bg-[#FAF9F6] py-20 sm:py-24 dark:border-[#2E2925] dark:bg-[#141210]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="education-heading"
          eyebrow="05 // Education"
          title="Academic foundation"
          subtitle="Core computer science fundamentals, systems coursework, and specialization track."
        />

        <div className="space-y-6">
          {educationList.map((edu) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-[0_2px_10px_rgba(24,24,27,0.03)] sm:p-8 dark:border-[#2E2925] dark:bg-[#1C1917]"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[#E7E5E4] pb-6 sm:flex-row sm:items-start dark:border-[#2E2925]">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#18181B] text-[#FAF9F6] dark:bg-[#D97706] dark:text-white">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#18181B] sm:text-2xl dark:text-[#F5F1EA]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#B45309] dark:text-[#F59E0B]">
                      {edu.institution}
                    </p>
                    <p className="mt-1 text-xs text-[#71717A] dark:text-[#A8A29E]">
                      {edu.location} &bull; {edu.honors}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                  <span className="rounded-xl border border-[#E7E5E4] bg-[#F5F1EA] px-3 py-1 font-mono text-xs font-medium text-[#18181B] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#F5F1EA]">
                    {edu.period}
                  </span>
                  <span className="rounded-xl border border-[#D97706]/40 bg-[#FEF3C7] px-3 py-1 font-mono text-xs font-bold text-[#92400E] dark:border-[#D97706]/40 dark:bg-[#292218] dark:text-[#FBBF24]">
                    {edu.gpa}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="mb-3 flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-wider text-[#18181B] dark:text-[#E7E5E4]">
                  <BookOpen className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                  Relevant Coursework
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {edu.coursework.map((course) => (
                    <li
                      key={course}
                      className="rounded-xl border border-[#E7E5E4] bg-[#F5F1EA] px-3 py-1.5 text-xs font-medium text-[#18181B] transition-colors duration-200 hover:border-[#D97706]/50 hover:bg-[#FEF3C7] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#E7E5E4] dark:hover:bg-[#292218]"
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
