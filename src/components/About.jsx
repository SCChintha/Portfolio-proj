import { motion } from 'framer-motion';
import { Calendar, GraduationCap, Layers, MapPin } from 'lucide-react';
import { profileData as defaultProfileData } from '../data/profile';
import { sanitizeUrl } from '../utils/safeUrl';
import { SectionHeading } from './SectionHeading';

function HighlightIcon({ icon }) {
  const iconClass = 'h-5 w-5 text-indigo-600 dark:text-teal-400';
  switch (icon) {
    case 'university':
      return <GraduationCap className={iconClass} aria-hidden="true" />;
    case 'graduation':
      return <Calendar className={iconClass} aria-hidden="true" />;
    case 'focus':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'location':
      return <MapPin className={iconClass} aria-hidden="true" />;
    default:
      return <Layers className={iconClass} aria-hidden="true" />;
  }
}

export function About({ profile }) {
  const profileData = profile || defaultProfileData;
  const avatarSrc = sanitizeUrl(profileData.avatarUrl);
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="about-heading"
          eyebrow="01 // About Me"
          title="Engineering reliable systems with a product mindset"
          subtitle="Bridging clean frontend architecture with scalable backend services and automated cloud delivery."
        />

        <div className="grid items-center gap-10 md:grid-cols-12 lg:gap-14">
          {/* Profile Photo Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="md:col-span-5"
          >
            <div className="relative mx-auto max-w-xs sm:max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-indigo-500/30 via-transparent to-teal-400/30 blur-lg"
              />
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-lg dark:border-slate-800">
                <img
                  src={avatarSrc}
                  alt={profileData.avatarAlt}
                  width={400}
                  height={400}
                  loading="lazy"
                  className="aspect-square h-auto w-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Bio + 4 Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="space-y-6 md:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {profileData.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              {profileData.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-indigo-500/50"
                >
                  <div className="mb-2 flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 dark:bg-slate-800">
                      <HighlightIcon icon={item.icon} />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-600 dark:text-slate-400">
                        {item.label}
                      </p>
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{item.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
