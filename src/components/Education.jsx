import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';
import { educationList } from '../data/profile';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="education-heading"
          eyebrow="05 // Education"
          title="Academic foundation"
          subtitle="Core computer science fundamentals, systems coursework, and campus leadership."
        />

        <div className="space-y-6">
          {educationList.map((edu) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900/80"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-start dark:border-slate-800">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-teal-500 text-white shadow-sm">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 sm:text-xl dark:text-slate-50">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-indigo-700 dark:text-teal-300">
                      {edu.institution}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                      {edu.location} &bull; {edu.honors}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                  <span className="rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {edu.period}
                  </span>
                  <span className="rounded-lg border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-xs font-bold text-teal-800 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-300">
                    {edu.gpa}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  <BookOpen className="h-4 w-4 text-indigo-600 dark:text-teal-400" aria-hidden="true" />
                  Relevant Coursework
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {edu.coursework.map((course) => (
                    <li
                      key={course}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200"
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
