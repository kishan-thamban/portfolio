import { Fragment, useId, useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectCardProps {
  project: ProjectItem;
  delayIndex?: number;
}

type FlagshipTabId = 'capabilities' | 'architecture' | 'stack';

const FLAGSHIP_TABS: Array<{ id: FlagshipTabId; label: string }> = [
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'architecture', label: 'System Flow' },
  { id: 'stack', label: 'Stack & Status' },
];

const tabListVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.028,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.12 },
  },
};

const tabRowVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.24,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function ProjectCard({ project, delayIndex = 0 }: ProjectCardProps) {
  const [activeTab, setActiveTab] = useState<FlagshipTabId>('capabilities');
  const baseId = useId();
  const isFlagship = project.tier === 'flagship';

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
      return;
    }
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + direction + FLAGSHIP_TABS.length) % FLAGSHIP_TABS.length;
    const nextTab = FLAGSHIP_TABS[nextIndex];
    setActiveTab(nextTab.id);
    const nextEl = document.getElementById(`${baseId}-tab-${nextTab.id}`);
    nextEl?.focus();
  };

  if (isFlagship) {
    return (
      <motion.article
        className="project-flagship"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="project-top-bar">
          <div className="project-kicker">
            <span className="project-index">{project.index}</span>
            <span className="section-divider-tick" aria-hidden="true">/</span>
            <span>{project.categoryLabel}</span>
            <span className="project-badge">Flagship</span>
          </div>

          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-repo-link"
            aria-label={`View ${project.name} repository on GitHub in a new tab`}
          >
            <span>View Repository</span>
            <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>

        <div className="flagship-split">
          <div className="flagship-narrative-pane">
            <div>
              <h3 className="flagship-title">{project.name}</h3>
              <div className="project-description">
                {project.description.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="flagship-status-callout">
              <span className="project-sublabel">Research Status</span>
              <p className="flagship-status-text">{project.status}</p>
            </div>
          </div>

          <div className="flagship-scope-pane">
            <div
              className="scope-tablist"
              role="tablist"
              aria-label={`${project.name} technical overview`}
            >
              {FLAGSHIP_TABS.map((tab, index) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`${baseId}-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`${baseId}-panel-${tab.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    className={`scope-tab${isSelected ? ' is-active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                  >
                    <span>{tab.label}</span>
                    {isSelected && (
                      <motion.span
                        layoutId={`${baseId}-tab-indicator`}
                        className="scope-tab-indicator"
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div
              id={`${baseId}-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${activeTab}`}
              className="scope-tabpanel"
            >
              <AnimatePresence mode="wait">
                {activeTab === 'capabilities' && (
                  <motion.div
                    key="capabilities"
                    variants={tabListVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <span className="project-sublabel">Implemented Scope</span>
                    <ol className="scope-feature-rows">
                      {project.features.map((feature, idx) => (
                        <motion.li
                          key={idx}
                          className="scope-feature-row"
                          variants={tabRowVariants}
                        >
                          <span className="scope-row-num">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </ol>
                  </motion.div>
                )}

                {activeTab === 'architecture' && (
                  <motion.div
                    key="architecture"
                    variants={tabListVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <span className="project-sublabel">Desktop &amp; Backend Pipeline</span>
                    <ol className="architecture-pipeline">
                      {project.architectureStages?.map((stage) => (
                        <motion.li
                          key={stage.step}
                          className="pipeline-stage"
                          variants={tabRowVariants}
                        >
                          <span className="scope-row-num">{stage.step}</span>
                          <div>
                            <h4 className="pipeline-stage-title">{stage.title}</h4>
                            <p className="pipeline-stage-detail">{stage.detail}</p>
                          </div>
                        </motion.li>
                      ))}
                    </ol>
                  </motion.div>
                )}

                {activeTab === 'stack' && (
                  <motion.div
                    key="stack"
                    className="stack-tab-content"
                    variants={tabListVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <div>
                      <span className="project-sublabel">Core Stack</span>
                      <div className="stack-spec-grid">
                        {project.technologies.map((tech) => (
                          <motion.div
                            key={tech}
                            className="stack-spec-cell"
                            variants={tabRowVariants}
                          >
                            {tech}
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <motion.div variants={tabRowVariants}>
                      <span className="project-sublabel">Current Scope Note</span>
                      <p className="flagship-status-text">{project.status}</p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="flagship-tech-strip">
          <span className="flagship-tech-label">Technologies</span>
          <p className="project-tech-line">
            {project.technologies.map((tech, index) => (
              <Fragment key={tech}>
                <span>{tech}</span>
                {index < project.technologies.length - 1 && (
                  <span className="project-tech-sep" aria-hidden="true">
                    /
                  </span>
                )}
              </Fragment>
            ))}
          </p>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      className="project-secondary-cell"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: delayIndex * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div className="project-top-bar">
        <div className="project-kicker">
          <span className="project-index">{project.index}</span>
          <span className="section-divider-tick" aria-hidden="true">/</span>
          <span>{project.categoryLabel}</span>
        </div>

        <a
          href={project.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-repo-link"
          aria-label={`View ${project.name} repository on GitHub in a new tab`}
        >
          <span>View Repository</span>
          <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>

      <div className="project-secondary-body">
        <div>
          <h3 className="project-secondary-title">{project.name}</h3>
          <div className="project-description">
            {project.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="project-features-block">
          <span className="project-sublabel">Key Features</span>
          <ul className="project-features-list">
            {project.features.map((feature, index) => (
              <li key={index} className="project-feature-item">
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="project-secondary-footer">
        <div>
          <span className="project-sublabel">Technologies</span>
          <p className="project-tech-line">
            {project.technologies.map((tech, index) => (
              <Fragment key={tech}>
                <span>{tech}</span>
                {index < project.technologies.length - 1 && (
                  <span className="project-tech-sep" aria-hidden="true">
                    /
                  </span>
                )}
              </Fragment>
            ))}
          </p>
        </div>

        <div>
          <span className="project-sublabel">Status</span>
          <p className="project-status-line">{project.status}</p>
        </div>
      </div>
    </motion.article>
  );
}
