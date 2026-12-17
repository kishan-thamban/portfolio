import { motion, type Variants } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { HairlineRule } from './HairlineRule';

const ledgerVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.08,
    },
  },
};

const cellVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function Education() {
  return (
    <section id="education" className="portfolio-section" aria-labelledby="education-heading">
      <div className="container">
        <HairlineRule />

        <div className="section-band-content">
          <div className="section-header">
            <div className="section-meta">
              <span className="section-index">04</span>
              <span className="section-divider-tick" aria-hidden="true">/</span>
              <span>Academic Background</span>
            </div>
            <div>
              <h2 id="education-heading" className="section-title">
                Education
              </h2>
            </div>
          </div>

          <motion.div
            className="education-ledger"
            variants={ledgerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div className="education-primary" variants={cellVariants}>
              <div>
                <span className="education-kicker">Undergraduate Degree</span>
                <h3 className="education-institution">{EDUCATION.institution}</h3>
                <p className="education-degree">{EDUCATION.degree}</p>
              </div>

              <div className="education-location">
                <MapPin size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>{EDUCATION.location}</span>
              </div>
            </motion.div>

            <dl className="education-specs">
              <motion.div className="education-spec-cell" variants={cellVariants}>
                <dt className="education-spec-label">CGPA</dt>
                <dd className="education-spec-value tabular-nums">{EDUCATION.cgpa}</dd>
              </motion.div>
              <motion.div className="education-spec-cell" variants={cellVariants}>
                <dt className="education-spec-label">Expected Graduation</dt>
                <dd className="education-spec-value tabular-nums">
                  {EDUCATION.expectedGraduation}
                </dd>
              </motion.div>
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
