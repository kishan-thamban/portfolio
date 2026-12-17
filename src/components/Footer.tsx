import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-identity">
          <span className="footer-name">{PORTFOLIO_PROFILE.name}</span>
          <span className="footer-copyright">
            © {currentYear} {PORTFOLIO_PROFILE.name} · {PORTFOLIO_PROFILE.location}
          </span>
        </div>

        <nav className="footer-links" aria-label="External profiles and email">
          <a href={`mailto:${PORTFOLIO_PROFILE.email}`} className="footer-link">
            <span>Email</span>
          </a>
          <a
            href={PORTFOLIO_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            aria-label="GitHub profile (opens in a new tab)"
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <a
            href={PORTFOLIO_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            aria-label="LinkedIn profile (opens in a new tab)"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
