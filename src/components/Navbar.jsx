import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { profileData as defaultProfileData } from '../data/profile';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ profile, isDark, onToggleTheme }) {
  const profileData = profile || defaultProfileData;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  // Track scroll position for sticky header rule and soft elevation
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy via IntersectionObserver for active nav highlighting
  useEffect(() => {
    const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el) => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-[#E7E5E4] bg-[#FAF9F6]/95 shadow-[0_1px_3px_rgba(24,24,27,0.04)] backdrop-blur-sm dark:border-[#2E2925] dark:bg-[#141210]/95'
          : 'border-b border-[#E7E5E4]/60 bg-[#FAF9F6] dark:border-[#2E2925]/60 dark:bg-[#141210]'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Editorial Brand Mark */}
        <a
          href="#hero"
          className="group flex items-center gap-2.5 rounded-xl py-1 pr-2 text-[#18181B] dark:text-[#F5F1EA]"
        >
          <span className="flex h-9 min-w-9 items-center justify-center rounded-xl bg-[#18181B] px-2.5 font-serif text-xs font-bold tracking-wider text-[#FAF9F6] transition-colors duration-200 group-hover:bg-[#D97706] dark:bg-[#D97706] dark:text-white">
            {profileData.initials}
          </span>
          <span className="font-serif text-base font-semibold tracking-tight sm:text-lg">
            {profileData.name}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#FEF3C7] text-[#B45309] dark:bg-[#292218] dark:text-[#F59E0B]'
                      : 'text-[#18181B]/80 hover:bg-[#F5F1EA] hover:text-[#18181B] dark:text-[#D6D3D1] dark:hover:bg-[#1F1B18] dark:hover:text-[#F5F1EA]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-3.5 bottom-1 left-3.5 h-0.5 rounded-full bg-[#D97706]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Theme Toggle + Mobile Hamburger */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E5E4] bg-white text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#B45309] dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E5E4] bg-white text-[#18181B] transition-colors duration-200 hover:bg-[#F5F1EA] md:hidden dark:border-[#2E2925] dark:bg-[#1C1917] dark:text-[#F5F1EA] dark:hover:bg-[#24201C]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#E7E5E4] bg-[#FAF9F6] md:hidden dark:border-[#2E2925] dark:bg-[#141210]"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                        isActive
                          ? 'bg-[#FEF3C7] text-[#B45309] dark:bg-[#292218] dark:text-[#F59E0B]'
                          : 'text-[#18181B] hover:bg-[#F5F1EA] dark:text-[#D6D3D1] dark:hover:bg-[#1F1B18]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
