import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { usePortfolioData } from './hooks/usePortfolioData';
import { trackPageView } from './lib/analytics';

function getInitialTheme() {
  if (typeof document === 'undefined') return false;
  return document.documentElement.classList.contains('dark');
}

export function App() {
  const [isDark, setIsDark] = useState(getInitialTheme);
  const {
    profile,
    projects,
    internships,
    hackathons,
    certifications,
    achievements,
    skills,
    loading,
    error,
    isConfigured,
    refetch,
  } = usePortfolioData();

  useEffect(() => {
    trackPageView();
  }, []);

  useEffect(() => {
    if (profile?.name) {
      document.title = `${profile.name} — ${profile.role || 'Portfolio'}`;
    }
  }, [profile?.name, profile?.role]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);

    try {
      localStorage.setItem('portfolio-theme-editorial', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#141210' : '#FAF9F6');
    }
  }, [isDark]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF9F6] text-[#18181B] transition-colors duration-200 dark:bg-[#141210] dark:text-[#F5F1EA]">
        {/* Keyboard Skip Link for Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#D97706] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-md"
        >
          Skip to main content
        </a>

        <Navbar
          profile={profile}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />

        <main id="main-content">
          <Hero profile={profile} />
          <About profile={profile} />
          <Skills
            skills={skills}
            loading={loading}
            error={error}
            isConfigured={isConfigured}
            onRetry={refetch}
          />
          <Projects
            projects={projects}
            loading={loading}
            error={error}
            isConfigured={isConfigured}
            onRetry={refetch}
          />
          <Experience
            internships={internships}
            hackathons={hackathons}
            certifications={certifications}
            achievements={achievements}
            loading={loading}
            error={error}
            isConfigured={isConfigured}
            onRetry={refetch}
          />
          <Education />
          <Contact profile={profile} />
        </main>

        <Footer profile={profile} />
      </div>
    </MotionConfig>
  );
}

export default App;
