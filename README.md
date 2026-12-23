# Ansh Shrivastav — Personal Portfolio

Personal portfolio for **Ansh Shrivastav**, an Electrical Engineering undergraduate at Jabalpur Engineering College (JEC), Jabalpur (2025–2029), positioned around **Web Development**, **AI/ML Integration**, and a supporting background in **VLSI & Semiconductor Electronics**.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **UI & Styling:** React 19, Tailwind CSS v4, CSS custom properties (`#000000` dark / `#f7f3ee` warm-cream light + `#f2140c` signature red)
- **Motion:** `motion/react` (with `prefers-reduced-motion` support across animations)
- **Icons:** `lucide-react`, `react-icons` (`si` brand icons)

## Key Features

- **Scroll-driven 3D Hero (`HelixRibbonHero`)** — Preserves the red/cream editorial identity with a 12-card 3D helical ribbon and interactive 3×2 closing project grid.
- **Theme Switcher (`AnimatedThemeToggler`)** — Dark pure-black default and warm-cream light theme persisted in `localStorage` with a circular View Transitions API reveal.
- **Segmented Navigation & Transitions** — Draggable `RubberSegment` navigation bar paired with directional `SectionTransition` curtains and a `requestAnimationFrame`-driven scroll progress bar.
- **Project Showcase & Gallery Modal** — Filterable projects (`All`, `Full-Stack`, `AI / ML`, `Hardware`) with multi-image modal previews and external Live/GitHub links.
- **Contact Form & Expandable Footer Toolbar** — Validated form (supports optional `formEndpoint` POST delivery or `mailto:` draft with copy-to-clipboard) and upward-opening GitHub/LinkedIn/Email popover toolbar over a subtle `FlickeringGrid` backdrop.
- **Domain-Split Editable Data** — All personal info, skills, projects, experience (including the current NIELIT RTL Design internship), education, and certifications live under `src/data/`.

## Project Structure

```text
├── public/
│   ├── images/               # Portrait photograph
│   └── projects/             # Project screenshots & SVG blueprint placeholders
├── src/
│   ├── app/
│   │   ├── globals.css       # Design tokens, base styles, View Transitions, LiquidButton CSS
│   │   ├── layout.tsx        # Root metadata, pre-paint theme script, Google Fonts
│   │   └── page.tsx          # Server entry rendering <PortfolioShell />
│   ├── components/
│   │   ├── layout/           # PortfolioShell, SiteFooter
│   │   ├── navigation/       # SiteHeader, RubberSegment, SectionTransition, AnimatedThemeToggler
│   │   ├── sections/         # About, Skills, Projects, Experience, Education, Certifications, Contact
│   │   ├── shared/           # SectionHeader, Reveal, FooterToolbar
│   │   └── ui/               # HelixRibbonHero, ReflectiveCard, MagicBento, LogoLoop, DecryptedText, TextAnimate, Highlighter, LiquidButton, FlickeringGrid
│   ├── features/
│   │   ├── projects/         # ProjectCard, SecondaryProjectRow, ProjectModal
│   │   ├── skills/           # Skill Bento builder, tech logo list
│   │   ├── experience/       # ExperienceItemCard
│   │   └── contact/          # ContactForm
│   ├── hooks/                # useTheme, useOutsideDismiss, useIsomorphicLayoutEffect
│   ├── lib/                  # Shared constants and utility helpers
│   ├── data/                 # Split portfolio content modules + barrel index.ts
│   ├── styles/components/    # Co-owned CSS for LogoLoop, MagicBento, ReflectiveCard, RubberSegment
│   └── types/                # Shared TypeScript interfaces and types
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

## Updating Content & Media

Edit the relevant module inside `src/data/`:

- Identity, bio & contact info: `src/data/profile.ts`
- Navigation links & section metadata: `src/data/navigation.ts`
- Featured projects & helix ribbon cards: `src/data/projects.ts`
- Skill categories: `src/data/skills.ts`
- Experience & internships: `src/data/experience.ts`
- Education: `src/data/education.ts`
- Certifications: `src/data/certifications.ts`

### Replacing Remaining Placeholder Visuals

**Electronics & Arduino Experiments** still uses a blueprint SVG (`public/projects/electronics-projects.svg`). Place a 3:2 screenshot in `public/projects/`, then update `imageSrc` and set `isPlaceholder: false` in `src/data/projects.ts`.

### Enabling Direct Contact Form Delivery

By default, submitting the contact form opens a pre-filled `mailto:` draft and offers a copy button. To submit messages directly without a custom backend, set `CONTACT_INFO.formEndpoint` in `src/data/profile.ts` to a Formspree or Web3Forms endpoint.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev         # Start local development server
npm run typecheck   # Run TypeScript strict check (tsc --noEmit)
npm run lint        # Run ESLint
npm run build       # Build production bundle
npm run start       # Serve production build
```

## Deployment

Deploy directly on Vercel or any Node.js host supporting Next.js 15:

1. Push the repository to GitHub.
2. Import the project into Vercel (framework preset: **Next.js**).
3. Run `npm run build` as the build command (default). No environment variables are required unless you configure a form endpoint externally.
