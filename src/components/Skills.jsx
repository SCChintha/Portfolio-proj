import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { DataNotice } from './DataNotice';
import { DynamicIcon } from './DynamicIcon';
import { SectionHeading } from './SectionHeading';

const CATEGORY_ORDER = [
  'Languages',
  'Backend & AI Engineering',
  'Frontend',
  'Cloud / DevOps',
  'Databases & Tools',
];

function SkillsSkeleton() {
  return (
    <div
      aria-label="Loading skills"
      aria-busy="true"
      className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
    >
      {[0, 1, 2, 3, 4].map((card) => (
        <div
          key={card}
          className={`animate-pulse rounded-2xl border border-[#E7E5E4] bg-white p-6 dark:border-[#2E2925] dark:bg-[#1C1917] ${
            card === 4 ? 'md:col-span-2 lg:col-span-1' : ''
          }`}
        >
          <div className="mb-4 space-y-2">
            <div className="h-5 w-36 rounded-md bg-[#E7E5E4] dark:bg-[#2E2925]" />
            <div className="h-3 w-52 rounded-md bg-[#F5F1EA] dark:bg-[#24201C]" />
          </div>
          <div className="flex flex-wrap gap-2">
            {[0, 1, 2, 3, 4, 5].map((chip) => (
              <div
                key={chip}
                className="h-8 w-24 rounded-xl bg-[#F5F1EA] dark:bg-[#24201C]"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function Skills({ skills = [], loading = false, error = '', isConfigured = true, onRetry }) {
  const skillCategories = useMemo(() => {
    const map = new Map();
    for (const skill of skills) {
      const key = skill.category || 'Other';
      if (!map.has(key)) {
        map.set(key, {
          id: key.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          title: key,
          subtitle: skill.categorySubtitle || '',
          skills: [],
        });
      }
      const entry = map.get(key);
      if (!entry.subtitle && skill.categorySubtitle) {
        entry.subtitle = skill.categorySubtitle;
      }
      entry.skills.push(skill);
    }

    return Array.from(map.values()).sort((a, b) => {
      const idxA = CATEGORY_ORDER.indexOf(a.title);
      const idxB = CATEGORY_ORDER.indexOf(b.title);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.title.localeCompare(b.title);
    });
  }, [skills]);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-[#E7E5E4] bg-[#F5F1EA] py-20 sm:py-24 dark:border-[#2E2925] dark:bg-[#1A1714]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="skills-heading"
          eyebrow="02 // Technical Skills"
          title="Tools & technologies I build with"
          subtitle="Live from Supabase — organized across backend systems, full-stack frameworks, cloud infrastructure, and databases."
        />

        {loading ? (
          <SkillsSkeleton />
        ) : !isConfigured ? (
          <DataNotice
            variant="setup"
            title="Connect Supabase to load live skills"
            message="Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env (and Vercel Environment Variables), then run supabase/schema.sql to seed your skills."
          />
        ) : error ? (
          <DataNotice
            variant="error"
            title="Could not load skills"
            message={error}
            onRetry={onRetry}
          />
        ) : skillCategories.length === 0 ? (
          <DataNotice
            variant="empty"
            title="No skills added yet"
            message="Sign in to the Admin Panel to add your skills across Languages, Backend, Frontend, Cloud/DevOps, and Databases."
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category, idx) => (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-xs transition-all duration-200 hover:border-[#D97706] hover:shadow-md dark:border-[#2E2925] dark:bg-[#1C1917] dark:hover:border-[#D97706]/70 ${
                  idx === skillCategories.length - 1 && skillCategories.length % 3 === 2
                    ? 'md:col-span-2 lg:col-span-1'
                    : ''
                }`}
              >
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-[#18181B] dark:text-[#F5F1EA]">
                    {category.title}
                  </h3>
                  {category.subtitle && (
                    <p className="mt-1 text-xs text-[#71717A] dark:text-[#A8A29E]">
                      {category.subtitle}
                    </p>
                  )}
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.id}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#E7E5E4] bg-[#F5F1EA] px-3 py-1.5 text-xs font-medium text-[#18181B] transition-colors duration-200 hover:border-[#D97706]/60 hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#F5F1EA] dark:hover:border-[#D97706]/60 dark:hover:bg-[#292218]"
                    >
                      <DynamicIcon name={skill.icon} />
                      <span>{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
