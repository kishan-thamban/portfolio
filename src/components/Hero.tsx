import { useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { EDUCATION, NAV_ITEMS, PORTFOLIO_PROFILE } from '../data/portfolioData';
import { HairlineRule } from './HairlineRule';

interface HeroProps {
  onExploreProjects: () => void;
  onGetInTouch: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.04,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const railNavVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.22,
    },
  },
};

const railItemVariants: Variants = {
  hidden: { opacity: 0, x: -8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.38,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function Hero({ onExploreProjects, onGetInTouch, onNavigateSection }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(-999);
  const pointerY = useMotionValue(-999);
  const spotX = useSpring(pointerX, { stiffness: 130, damping: 26, mass: 0.55 });
  const spotY = useSpring(pointerY, { stiffness: 130, damping: 26, mass: 0.55 });

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }
    const rect = sectionRef.current.getBoundingClientRect();
    pointerX.set(rect.width * 0.72);
    pointerY.set(rect.height * 0.36);
  }, [prefersReducedMotion, pointerX, pointerY]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType === 'touch' || !sectionRef.current) {
      return;
    }
    const rect = sectionRef.current.getBoundingClientRect();
    pointerX.set(event.clientX - rect.left);
    pointerY.set(event.clientY - rect.top);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="hero-section"
      aria-labelledby="hero-heading"
      onPointerMove={handlePointerMove}
    >
      <div className="hero-grid-backdrop" aria-hidden="true" />
      <div className="hero-radial-accent" aria-hidden="true" />
      {!prefersReducedMotion && (
        <motion.div
          className="hero-pointer-spotlight"
          style={{ x: spotX, y: spotY }}
          aria-hidden="true"
        />
      )}

      <div className="container hero-content">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <div className="hero-split">
            <div>
              <motion.div className="hero-location-line" variants={itemVariants}>
                <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>{PORTFOLIO_PROFILE.location}</span>
              </motion.div>

              <motion.h1 id="hero-heading" className="hero-title" variants={itemVariants}>
                {PORTFOLIO_PROFILE.name}
              </motion.h1>

              <motion.p className="hero-headline" variants={itemVariants}>
                {PORTFOLIO_PROFILE.headline}
              </motion.p>

              <motion.div className="hero-actions" variants={itemVariants}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={onExploreProjects}
                >
                  <span>Explore Projects</span>
                  <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onGetInTouch}
                >
                  <span>Get in Touch</span>
                </button>

                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-subtle"
                  aria-label="Open Kishan Thamban's GitHub profile in a new tab"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </motion.div>
            </div>

            <motion.aside
              className="hero-index-rail"
              variants={itemVariants}
              aria-label="Portfolio index"
            >
              <div className="hero-rail-block">
                <span className="hero-rail-label">Institution</span>
                <span className="hero-rail-value">{EDUCATION.institution}</span>
              </div>

              <div className="hero-rail-block">
                <span className="hero-rail-label">Focus</span>
                <span className="hero-rail-value">AI / ML &amp; Problem Solving</span>
              </div>

              <motion.nav
                className="hero-rail-nav"
                aria-label="Quick section index"
                variants={railNavVariants}
              >
                {NAV_ITEMS.map((item) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    className="hero-rail-link"
                    variants={railItemVariants}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(item.id);
                    }}
                  >
                    <span className="hero-rail-num">{item.index}</span>
                    <span>{item.label}</span>
                  </motion.a>
                ))}
              </motion.nav>
            </motion.aside>
          </div>

          <motion.div className="hero-bottom-bar" variants={itemVariants}>
            <HairlineRule />
            <div className="hero-bottom-bar-inner">
              <span>Computer Science &amp; Engineering</span>
              <span>Scroll to explore</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
