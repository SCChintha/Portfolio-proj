import { motion } from 'framer-motion';

/**
 * Consistent editorial section header with amber eyebrow, Playfair Display h2, and divider accent.
 */
export function SectionHeading({ id, eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="mb-12 max-w-2xl"
    >
      <div className="mb-3 flex items-center gap-3">
        <span className="h-px w-8 bg-[#D97706]" aria-hidden="true" />
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309] dark:text-[#F59E0B]">
          {eyebrow}
        </p>
      </div>
      <h2
        id={id}
        className="font-serif text-3xl font-semibold tracking-tight text-[#18181B] sm:text-4xl dark:text-[#F5F1EA]"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[#71717A] dark:text-[#A8A29E]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
