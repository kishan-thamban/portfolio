# Kishan Thamban � Developer Portfolio

Personal developer portfolio for Kishan Thamban, built with React, TypeScript, and Vite.

## Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Custom CSS (`src/styles/`) using CSS custom properties for light and dark themes
- **Animation:** Framer Motion (configured with `reducedMotion="user"`)
- **Icons:** Lucide React
- **Contact Form:** Formspree via `VITE_FORMSPREE_ENDPOINT`

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file from `.env.example` and add your Formspree endpoint:

   ```bash
   cp .env.example .env
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   The app runs at `http://localhost:3000`.

## Scripts

- `npm run dev` — Start the Vite dev server on port 3000
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run TypeScript type checking (`tsc --noEmit`)

## Project Structure

```text
index.html                  Metadata, Google Fonts, favicon, and initial theme script
public/
  robots.txt                Crawler rules
  sitemap.xml               Static sitemap
src/
  data/portfolioData.ts     Profile info, projects, skills, education, and nav items
  hooks/
    useTheme.ts             Light/dark theme state synced with localStorage
    useScrollNavigation.ts  Scroll-based navbar visibility and active section tracking
  styles/
    tokens.css              Theme color tokens, typography, and timing variables
    base.css                Base styles, typography, focus states, and reduced-motion rules
    layout.css              Container, section headers, and button styles
    sections.css            Section and component styles
  components/               Page sections and UI components (Hero, About, Projects, Skills, Education, Contact, etc.)
  App.tsx                   Main layout and section composition
  main.tsx                  Application entry point
```

## Contact Form Setup

The contact form in `src/components/Contact.tsx` submits directly to Formspree using the `VITE_FORMSPREE_ENDPOINT` environment variable.

1. Create a form at [formspree.io](https://formspree.io) and copy its endpoint URL.
2. Set `VITE_FORMSPREE_ENDPOINT` in your local `.env` file:

   ```env
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
   ```

3. Restart the dev server if it is already running.

If `VITE_FORMSPREE_ENDPOINT` is not set, the form displays a fallback message with the direct contact email.

## Updating Content

Portfolio copy, project entries, skills, education details, and social links are stored in `src/data/portfolioData.ts`. Updating that file updates the site without needing to touch component logic.

## Deployment (Vercel)

This project is set up to deploy as a static Vite site on Vercel:

1. Import the repository into Vercel using the Vite framework preset (`npm run build`, output directory `dist`).
2. Add `VITE_FORMSPREE_ENDPOINT` under **Project Settings → Environment Variables**.
3. Deploy. If using a custom domain, update `public/sitemap.xml` with the production URL.

