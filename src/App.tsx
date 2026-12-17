import { useCallback, useMemo } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { BackToTop } from './components/BackToTop';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { NAV_ITEMS } from './data/portfolioData';
import { useScrollNavigation } from './hooks/useScrollNavigation';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => ['home', ...NAV_ITEMS.map((item) => item.id)], []);
  const { isNavHidden, showBackToTop, activeSection } = useScrollNavigation(sectionIds);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) {
      return;
    }
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  const scrollToTop = useCallback(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        isHidden={isNavHidden}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={scrollToSection}
      />

      <main id="main-content">
        <Hero
          onExploreProjects={() => scrollToSection('projects')}
          onGetInTouch={() => scrollToSection('contact')}
          onNavigateSection={scrollToSection}
        />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>

      <Footer />
      <BackToTop visible={showBackToTop} onClick={scrollToTop} />
    </MotionConfig>
  );
}
