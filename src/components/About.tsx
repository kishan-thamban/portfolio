import { motion, type Variants } from 'framer-motion';
import { EDUCATION, PORTFOLIO_PROFILE } from '../data/portfolioData';
import { HairlineRule } from './HairlineRule';

const ledgerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.065,
    },
  },
};

const rowVariants: Variants = {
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

export function About() {
  const [leadParagraph, ...supportingParagraphs] = PORTFOLIO_PROFILE.aboutParagraphs;

  return (
    <section id="about" className="portfolio-section" aria-labelledby="about-heading">
      <div className="container">
        <HairlineRule />

        <motion.div
          className="section-band-content"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="section-header">
            <div className="section-meta">
              <span className="section-index">01</span>
              <span className="section-divider-tick" aria-hidden="true">/</span>
              <span>Profile</span>
            </div>
            <div>
              <h2 id="about-heading" className="section-title">
                About Me
              </h2>
            </div>
          </div>

          <div className="about-lead-band">
            <p className="about-lead-statement">{leadParagraph}</p>
          </div>

          <HairlineRule />

          <div className="about-split-grid">
            <motion.aside
              className="about-ledger"
              aria-label="Profile details"
              variants={ledgerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
            >
              <motion.div className="about-ledger-row" variants={rowVariants}>
                <span className="about-ledger-label">Location</span>
                <span className="about-ledger-value">{PORTFOLIO_PROFILE.location}</span>
              </motion.div>
              <motion.div className="about-ledger-row" variants={rowVariants}>
                <span className="about-ledger-label">Institution</span>
                <span className="about-ledger-value">{EDUCATION.institution}</span>
              </motion.div>
              <motion.div className="about-ledger-row" variants={rowVariants}>
                <span className="about-ledger-label">Discipline</span>
                <span className="about-ledger-value">
                  {['Software Development', 'Full-Stack Engineering', 'AI/ML'].map((item, i, all) => (
                    <span key={item}>
                      <span style={{ whiteSpace: 'nowrap' }}>
                        {item}
                        {i < all.length - 1 ? '\u00A0·' : null}
                      </span>
                      {i < all.length - 1 ? ' ' : null}
                    </span>
                  ))}
                </span>
              </motion.div>
            </motion.aside>

            <motion.div
              className="about-prose"
              variants={ledgerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
            >
              {supportingParagraphs.map((paragraph, index) => (
                <motion.p key={index} className="about-paragraph" variants={rowVariants}>
                  {paragraph}
                </motion.p>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
