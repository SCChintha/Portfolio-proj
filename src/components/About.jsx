import { motion } from 'framer-motion';
import { Calendar, Code2, GraduationCap, Layers, MapPin } from 'lucide-react';
import { profileData as defaultProfileData } from '../data/profile';
import { sanitizeUrl } from '../utils/safeUrl';
import { SectionHeading } from './SectionHeading';

function HighlightIcon({ icon }) {
  const iconClass = 'h-5 w-5 text-[#D97706] dark:text-[#F59E0B]';
  switch (icon) {
    case 'university':
      return <GraduationCap className={iconClass} aria-hidden="true" />;
    case 'graduation':
      return <Calendar className={iconClass} aria-hidden="true" />;
    case 'focus':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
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
      className="bg-[#FAF9F6] py-20 sm:py-24 dark:bg-[#141210]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="about-heading"
          eyebrow="01 // About Me"
          title="Engineering reliable systems with a product mindset"
          subtitle="Bridging clean architecture with scalable backend services and automated cloud delivery."
        />

        <div className="grid items-center gap-10 md:grid-cols-12 lg:gap-14">
          {/* Editorial Framed Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4 }}
            className="md:col-span-5"
          >
            <div className="relative mx-auto max-w-xs sm:max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -right-3 -bottom-3 h-full w-full rounded-2xl border border-[#D97706]/35 bg-[#F5F1EA] dark:border-[#D97706]/30 dark:bg-[#1F1B18]"
              />
              <div className="relative overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white shadow-[0_8px_28px_rgba(24,24,27,0.06)] dark:border-[#2E2925] dark:bg-[#1C1917]">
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
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="space-y-6 md:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-[#18181B]/90 dark:text-[#D6D3D1]">
              {profileData.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              {profileData.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-[0_1px_3px_rgba(24,24,27,0.03)] transition-all duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7]/45 dark:border-[#2E2925] dark:bg-[#1C1917] dark:hover:border-[#D97706]/60 dark:hover:bg-[#24201C]"
                >
                  <div className="mb-2 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F1EA] dark:bg-[#292218]">
                      <HighlightIcon icon={item.icon} />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#71717A] dark:text-[#A8A29E]">
                        {item.label}
                      </p>
                      <p className="text-sm font-bold text-[#18181B] dark:text-[#F5F1EA]">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-[#71717A] dark:text-[#A8A29E]">{item.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
