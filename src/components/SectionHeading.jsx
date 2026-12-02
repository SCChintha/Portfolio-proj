import { motion } from 'framer-motion';

/**
 * Consistent section header with eyebrow label, semantic h2, and optional description.
 */
export function SectionHeading({ id, eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="mb-12 max-w-2xl"
    >
      <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-teal-400">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
