# Kishan Thamban — Developer Portfolio

Personal portfolio website for **Kishan Thamban**, built with React, Vite, TypeScript, Custom CSS, Framer Motion, and Lucide React.

## Tech Stack

- **Framework**: React 19 + Vite + TypeScript
- **Styling**: Modular Custom CSS (`src/styles/tokens.css`, `base.css`, `layout.css`, `sections.css`) with CSS custom properties for light/dark themes (no Tailwind CSS)
- **Motion**: Framer Motion (`MotionConfig reducedMotion="user"`)
- **Icons**: Lucide React
- **Contact Form**: Formspree via `VITE_FORMSPREE_ENDPOINT`

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file from `.env.example`:

   ```bash
   cp .env.example .env
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000` in your browser.

## Available Commands

- `npm run dev` — Start Vite development server on port 3000
- `npm run build` — Build production static bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run TypeScript type checking (`tsc --noEmit`)

## Project Architecture

```text
index.html                  SEO metadata, Google Fonts, typographic SVG favicon, pre-paint theme script
public/
  robots.txt                Crawler directives
  sitemap.xml               Static sitemap entry
src/
  data/
    portfolioData.ts        Centralized typed content for profile, projects, skills, education, and navigation
  hooks/
    useTheme.ts             Light/dark state synced with localStorage and document[data-theme]
    useScrollNavigation.ts  Scroll-direction navbar visibility, active section tracking, and back-to-top trigger
  styles/
    tokens.css              Light & dark color tokens, font families, and timing curves
    base.css                Reset, typography rules, focus outlines, and reduced-motion rules
    layout.css              Container, editorial section headers, and button system
    sections.css            Component and section-specific styles
  components/
    Navbar.tsx              Fixed hide-on-scroll-down / show-on-scroll-up header and accessible mobile drawer
    ThemeToggle.tsx         Light/dark toggle control
    HairlineRule.tsx        Animated horizontal hairline draw-in divider
    Hero.tsx                Animated hairline grid hero with primary navigation actions and index rail
    About.tsx               Editorial lead statement and bio split
    Projects.tsx            Flagship broadsheet and asymmetric secondary project grid
    ProjectCard.tsx         Project showcase card (interactive Baseline AI tabs and secondary cells)
    Skills.tsx              Six-domain architectural specification matrix
    Education.tsx           Academic background ledger
    Contact.tsx             Formspree contact form with validation, status announcements, and Copy Email button
    Footer.tsx              Site footer with copyright and profile links
    BackToTop.tsx           Scroll-triggered return-to-top button
  App.tsx                   Top-level section composition and MotionConfig wrapper
```

## Configuring Formspree

1. Sign in or create a free account at [https://formspree.io](https://formspree.io).
2. Create a new form and set its notification email to `kishanthamban@gmail.com`.
3. Copy the generated form endpoint URL (for example, `https://formspree.io/f/xxxxxxxx`).
4. Add it to your local `.env` file:

   ```env
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxxx
   ```

5. Restart `npm run dev` (or redeploy) so Vite picks up the environment variable.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com).
3. Keep the default Vite preset:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. In Vercel Project Settings → **Environment Variables**, add:
   - Key: `VITE_FORMSPREE_ENDPOINT`
   - Value: your Formspree endpoint URL
5. Deploy. Once live, you can optionally update `public/sitemap.xml` and `public/robots.txt` with your production URL.

## Editing Portfolio Content

All portfolio copy—bio paragraphs, project entries, feature lists, technology stacks, skills, education details, and social links—lives in `src/data/portfolioData.ts`. Update that file directly to add new projects or revise details without modifying component logic.

## Adding a Resume Download Button Later

When you are ready to include a resume:

1. Place your PDF file in `public/resume.pdf` (so Vite serves it at `/resume.pdf`).
2. Add a `resumeUrl: '/resume.pdf'` field to `PORTFOLIO_PROFILE` in `src/data/portfolioData.ts`.
3. In `src/components/Hero.tsx` (inside `.hero-actions`) or `src/components/About.tsx`, add an anchor button:

   ```tsx
   <a
     href={PORTFOLIO_PROFILE.resumeUrl}
     download="Kishan_Thamban_Resume.pdf"
     className="btn btn-subtle"
   >
     <span>Download Resume</span>
   </a>
   ```
