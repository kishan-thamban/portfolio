import { PROJECTS } from '../data/portfolioData';
import { HairlineRule } from './HairlineRule';
import { ProjectCard } from './ProjectCard';

export function Projects() {
  const flagshipProjects = PROJECTS.filter((project) => project.tier === 'flagship');
  const secondaryProjects = PROJECTS.filter((project) => project.tier === 'standard');

  return (
    <section id="projects" className="portfolio-section" aria-labelledby="projects-heading">
      <div className="container">
        <HairlineRule />

        <div className="section-band-content">
          <div className="section-header">
            <div className="section-meta">
              <span className="section-index">02</span>
              <span className="section-divider-tick" aria-hidden="true">/</span>
              <span>Selected Work</span>
            </div>
            <div>
              <h2 id="projects-heading" className="section-title">
                Featured Projects
              </h2>
              <p className="section-lead">
                Projects across computer vision, full-stack web development, and desktop networking.
              </p>
            </div>
          </div>

          <div className="projects-architecture">
            {flagshipProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} delayIndex={index} />
            ))}

            <div className="projects-secondary-grid">
              {secondaryProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} delayIndex={index + 1} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
