import { motion, type Variants } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolioData';
import { HairlineRule } from './HairlineRule';

const matrixVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.055,
    },
  },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function Skills() {
  return (
    <section id="skills" className="portfolio-section" aria-labelledby="skills-heading">
      <div className="container">
        <HairlineRule />

        <div className="section-band-content">
          <div className="section-header">
            <div className="section-meta">
              <span className="section-index">03</span>
              <span className="section-divider-tick" aria-hidden="true">/</span>
              <span>Capabilities</span>
            </div>
            <div>
              <h2 id="skills-heading" className="section-title">
                Technical Skills
              </h2>
              <p className="section-lead">
                Core languages, frameworks, data libraries, and tooling applied across academic and personal software projects.
              </p>
            </div>
          </div>

          <motion.div
            className="skills-matrix"
            variants={matrixVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {SKILL_GROUPS.map((group, index) => (
              <motion.div key={group.id} className="skill-matrix-row" variants={rowVariants}>
                <div className="skill-matrix-domain">
                  <span className="skill-domain-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="skill-domain-title">{group.domain}</h3>
                </div>

                <ul className="skill-matrix-items">
                  {group.skills.map((skill) => (
                    <li key={skill} className="skill-matrix-item">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
