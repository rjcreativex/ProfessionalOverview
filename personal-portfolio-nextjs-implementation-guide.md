# Personal Portfolio — Next.js Production Implementation Guide

**Document Type:** UI/UX-to-Frontend Engineering Handoff  
**Primary Framework:** Next.js App Router  
**Language:** TypeScript  
**UI Model:** React Server Components by default, Client Components only where interaction requires them  
**Design Source of Truth:** `personal-portfolio-ui-ux-design-spec.md`  
**Design Direction:** Modern editorial minimalism, professional Bento Grid, card-based layout, generous spacing, restrained motion, strong visual hierarchy  
**Primary Goal:** Implement the approved Personal Portfolio UI/UX specification accurately without redesigning or introducing conflicting visual patterns.

---

# 1. Purpose of This Document

This document translates the approved UI/UX specification into a production-ready Next.js development plan.

It defines:

- Application architecture
- Route structure
- Component hierarchy
- Data models
- Layout rules
- Styling architecture
- Responsive behavior
- Accessibility requirements
- SEO and metadata implementation
- Image and font optimization
- Performance requirements
- Animation strategy
- Testing expectations
- Production readiness criteria

The frontend implementation must preserve the approved design intent.

The developer should treat the UI/UX specification as the **visual and interaction authority** and this document as the **technical implementation authority**.

---

# 2. Implementation Objectives

The final portfolio must:

1. Present the professional identity immediately.
2. Make the Professional Overview one of the strongest visual sections.
3. Allow recruiters, hiring managers, clients, and collaborators to scan the site quickly.
4. Present experience, skills, projects, education, certifications, and achievements clearly.
5. Provide obvious paths to résumé, projects, LinkedIn, GitHub, email, and contact.
6. Match the approved minimalist and premium visual direction.
7. Use reusable, modular React components.
8. Remain easy to update as career information changes.
9. Be fully responsive.
10. Meet WCAG 2.2 AA accessibility expectations.
11. Prioritize Core Web Vitals and fast loading.
12. Avoid excessive client-side JavaScript.
13. Use semantic HTML.
14. Provide SEO-friendly metadata and clean URLs.
15. Remain maintainable as projects, work history, and content expand.

---

# 3. Design Source of Truth

The implementation must preserve the approved UI/UX decisions, including:

- Single-page professional portfolio as the primary experience
- Optional secondary project/detail routes
- Hero with clear identity, role, value proposition, and CTAs
- Professional Overview built using a prominent Bento Grid
- Split-layout About section
- Categorized skill cards
- Timeline or stacked work experience
- Large featured project plus supporting project cards
- Compact education and certification cards
- Achievement Bento cards
- Large final contact CTA
- Minimal footer
- Neutral color system with one accent color
- Generous whitespace
- Large modern typography
- Subtle borders and restrained shadows
- Smooth, subtle motion
- Mobile-first collapse behavior
- Strong accessibility
- Reduced-motion support

Do not replace these with:

- Highly decorative 3D scenes
- Excessive gradients
- Heavy glassmorphism
- Oversized continuous animations
- Random neon palettes
- Complex scroll hijacking
- Auto-playing background video
- Unnecessary carousel layouts
- Arbitrary skill percentage bars
- Unapproved navigation patterns

---

# 4. Recommended Technology Stack

## 4.1 Core

```text
Next.js
React
TypeScript
App Router
```

## 4.2 Styling

Recommended approach:

```text
CSS Modules + global design tokens
```

or:

```text
Tailwind CSS configured around approved design tokens
```

Choose one styling system and use it consistently.

For a portfolio with a defined custom visual system, CSS Modules plus CSS custom properties provides excellent control and keeps the design independent from utility-class conventions.

## 4.3 Recommended Supporting Libraries

Use only when necessary.

```text
lucide-react          Icons
zod                   Form validation if server validation is needed
clsx                  Conditional class composition
```

Optional:

```text
motion                Only when approved CSS animation cannot provide the required interaction
```

Do not add large UI libraries unless the project requirements change.

Avoid using a general component library that forces a conflicting visual style.

---

# 5. Next.js Application Architecture

Use the App Router.

Recommended architecture:

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── not-found.tsx
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── icon.png
│   ├── apple-icon.png
│   ├── opengraph-image.png
│   ├── twitter-image.png
│   │
│   ├── projects/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   │
│   └── resume/
│       └── page.tsx
│
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── sections/
│   ├── cards/
│   ├── ui/
│   ├── forms/
│   └── motion/
│
├── content/
│   ├── profile.ts
│   ├── experience.ts
│   ├── projects.ts
│   ├── skills.ts
│   ├── education.ts
│   ├── certifications.ts
│   ├── achievements.ts
│   └── social-links.ts
│
├── lib/
│   ├── metadata.ts
│   ├── navigation.ts
│   ├── constants.ts
│   ├── utils.ts
│   └── validation.ts
│
├── types/
│   ├── portfolio.ts
│   └── common.ts
│
└── styles/
    ├── tokens.css
    ├── utilities.css
    └── animations.css

public/
├── images/
│   ├── profile/
│   ├── projects/
│   └── achievements/
├── icons/
└── resume/
    └── resume.pdf
```

---

# 6. Server Component Strategy

Use Server Components by default.

Recommended Server Components:

```text
<HomePage />
<HeroSection />
<ProfessionalOverviewSection />
<AboutSection />
<SkillsSection />
<ExperienceSection />
<ProjectsSection />
<EducationSection />
<AchievementsSection />
<ContactSection />
<Footer />
<ProjectCard />
<ExperienceCard />
<CertificationCard />
<AchievementCard />
```

Use Client Components only for behavior requiring browser APIs or local interaction.

Recommended Client Components:

```text
<MobileNavigation />
<ThemeToggle />
<ActiveSectionNavigation />
<ContactForm />
<AnimatedSection />
<CopyEmailButton />
```

Do not add `"use client"` at page or large section level unless truly required.

This keeps the page lightweight and limits hydration cost.

---

# 7. Route Architecture

## 7.1 Primary Route

```text
/
```

The homepage contains:

```text
Hero
Professional Overview
About
Skills
Experience
Featured Projects
Education & Certifications
Achievements
Contact
Footer
```

## 7.2 Projects Listing

```text
/projects
```

Purpose:

- Show all portfolio projects
- Support project filtering only if enough projects justify it
- Preserve the same design system as homepage

## 7.3 Project Detail

```text
/projects/[slug]
```

Example:

```text
/projects/personal-expense-platform
/projects/enterprise-remittance-system
/projects/design-system
```

Use readable lowercase kebab-case slugs.

## 7.4 Optional Résumé Route

```text
/resume
```

This can:

- Provide a résumé-focused page
- Link to downloadable PDF
- Present an accessible HTML alternative

If unnecessary, link directly to `/resume/resume.pdf`.

---

# 8. Clean URL Requirements

Use:

```text
/projects
/projects/project-name
/resume
```

Avoid:

```text
/project?id=123
/pages/project1
/work/project-final-version
```

Anchor navigation IDs:

```text
#overview
#about
#skills
#experience
#projects
#education
#achievements
#contact
```

Keep anchor names stable.

---

# 9. Root Layout

`src/app/layout.tsx`

Responsibilities:

- HTML language
- Global fonts
- Global metadata defaults
- Global design tokens
- Background
- Navigation
- Main content shell
- Footer where appropriate
- Skip link

Conceptual structure:

```tsx
<html lang="en">
  <body>
    <a href="#main-content" className="skip-link">
      Skip to content
    </a>

    <SiteHeader />

    <main id="main-content">
      {children}
    </main>

    <SiteFooter />
  </body>
</html>
```

Do not use a `<div>` as the page's primary semantic container when `<main>`, `<nav>`, `<header>`, `<footer>`, `<section>`, or `<article>` is appropriate.

---

# 10. Homepage Composition

`src/app/page.tsx`

Recommended composition:

```tsx
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProfessionalOverviewSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <FeaturedProjectsSection />
      <EducationSection />
      <AchievementsSection />
      <ContactSection />
    </>
  );
}
```

Keep page composition simple.

Do not place section-specific business logic in `page.tsx`.

---

# 11. Shared Section Contract

Create a reusable section shell.

Example API:

```tsx
type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
};
```

Possible component:

```text
<Section>
  <SectionHeader />
  {content}
</Section>
```

Recommended HTML:

```tsx
<section id="skills" aria-labelledby="skills-heading">
  <div className="container">
    <header>
      <p>CAPABILITIES</p>
      <h2 id="skills-heading">Skills & Technologies</h2>
      <p>...</p>
    </header>

    ...
  </div>
</section>
```

---

# 12. Navigation Implementation

## 12.1 Desktop

Structure:

```text
Name / Monogram
Overview
About
Skills
Experience
Projects
Contact
Résumé CTA
```

Use semantic:

```tsx
<header>
  <nav aria-label="Primary navigation">
    ...
  </nav>
</header>
```

Use Next.js `<Link>` for internal navigation.

Anchor links can remain native anchor links.

## 12.2 Sticky Behavior

Initial:

```text
Transparent / low contrast
```

Scrolled:

```text
Surface background
Light border
Backdrop blur
Very subtle shadow
```

Recommended positioning:

```css
position: sticky;
top: 0;
z-index: 50;
```

Do not obscure anchor targets.

Use:

```css
section {
  scroll-margin-top: 96px;
}
```

## 12.3 Active Section

Optional Client Component:

```text
<ActiveSectionNavigation />
```

Use IntersectionObserver.

Requirements:

- No constant scroll polling
- Update active link only when meaningful threshold is reached
- `aria-current="location"` on active link where appropriate

## 12.4 Mobile Navigation

Use a button:

```tsx
<button
  type="button"
  aria-expanded={isOpen}
  aria-controls="mobile-navigation"
  aria-label="Open navigation"
>
```

Menu requirements:

- Minimum 44×44px controls
- Keyboard accessible
- Escape key closes
- Focus returns to trigger after closing
- Prevent hidden menu from remaining keyboard focusable

---

# 13. Hero Section

## 13.1 Component

```text
<HeroSection />
```

Suggested subcomponents:

```text
<AvailabilityBadge />
<HeroHeading />
<HeroActions />
<HeroSocialLinks />
<HeroVisual />
```

## 13.2 Semantic Structure

```tsx
<section aria-labelledby="hero-heading">
  <div className="container">
    <div className="hero-grid">
      <div>
        <StatusBadge />
        <h1 id="hero-heading">...</h1>
        <p>...</p>
        <HeroActions />
        <SocialLinks />
      </div>

      <HeroVisual />
    </div>
  </div>
</section>
```

## 13.3 Desktop Layout

Two-column grid.

Recommended:

```css
grid-template-columns: minmax(0, 1.25fr) minmax(320px, 0.75fr);
gap: 64px;
align-items: center;
```

## 13.4 Mobile

Order:

1. Status
2. Name / heading
3. Value proposition
4. CTA
5. Social links
6. Hero visual

Do not place the visual before the primary professional information.

## 13.5 Hero CTA

Primary:

```text
View Projects
```

Secondary:

```text
Download Résumé
```

Optional tertiary:

```text
Let's Talk →
```

Use one dominant primary CTA.

---

# 14. Professional Overview Section

This is a priority section.

## 14.1 Component

```text
<ProfessionalOverviewSection />
```

Subcomponents:

```text
<OverviewSummaryCard />
<MetricCard />
<CurrentFocusCard />
<StrengthsCard />
```

## 14.2 Approved Layout Model

Desktop Bento:

```text
┌─────────────────────────────┬──────────────┬──────────────┐
│ Professional Summary        │ Experience   │ Projects     │
│ Large                       ├──────────────┴──────────────┤
│                             │ Current Focus               │
├─────────────────────────────┼─────────────────────────────┤
│ Core Strengths              │ Optional Impact / Specialty │
└─────────────────────────────┴─────────────────────────────┘
```

## 14.3 Grid Implementation

Example:

```css
.overview-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 24px;
}
```

Suggested spans:

```text
Summary Card:       7 columns × 2 rows
Experience Metric:  2–3 columns
Projects Metric:    2–3 columns
Focus Card:         5 columns
Strengths Card:     5–7 columns
```

Do not hardcode absolute heights.

Use content-driven minimum sizes.

Example:

```css
.summary-card {
  grid-column: span 7;
}

.metric-card {
  grid-column: span 2;
}
```

## 14.4 Mobile

All cards stack in logical content order:

```text
Professional Summary
Years Experience
Projects / Products
Core Strengths
Current Focus
```

Use:

```css
grid-template-columns: 1fr;
```

## 14.5 Professional Overview Content Model

```ts
export interface ProfessionalOverview {
  summary: string;
  currentFocus: string;
  strengths: string[];
  metrics: Array<{
    label: string;
    value: string;
  }>;
}
```

Example data:

```ts
export const professionalOverview: ProfessionalOverview = {
  summary: "...",
  currentFocus: "...",
  strengths: [
    "Product Engineering",
    "Frontend Architecture",
    "Backend Development",
  ],
  metrics: [
    {
      label: "Years Experience",
      value: "5+",
    },
  ],
};
```

Use real data only.

---

# 15. Bento Card Base Component

Create reusable:

```text
<BentoCard />
```

Props:

```ts
type BentoCardProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "feature" | "metric" | "muted";
  as?: "div" | "article";
};
```

Visual rules:

```text
Border: approved subtle neutral border
Surface: white/light or dark equivalent
Radius: 20–28px
Padding: 28–40px desktop
Padding: 20–24px mobile
Shadow: extremely subtle
```

Example CSS:

```css
.bentoCard {
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
  padding: clamp(1.25rem, 2vw, 2.25rem);
}
```

Do not add glass effects unless explicitly approved later.

---

# 16. About Me Section

## 16.1 Component

```text
<AboutSection />
```

Subcomponents:

```text
<AboutVisual />
<AboutNarrative />
<ValueList />
```

## 16.2 Desktop

Two-column split.

```css
.about-grid {
  display: grid;
  grid-template-columns: minmax(280px, .8fr) minmax(0, 1.2fr);
  gap: 64px;
  align-items: center;
}
```

## 16.3 Mobile

Stack:

```text
Heading
Visual
Narrative
Values / work approach
```

The About section must not duplicate the Professional Overview.

Professional Overview:

```text
Career positioning
```

About:

```text
Background
Work philosophy
Motivation
Collaboration style
Personal-professional context
```

---

# 17. Skills & Technologies Section

## 17.1 Component

```text
<SkillsSection />
```

Subcomponents:

```text
<SkillCategoryCard />
<SkillItem />
<TechnologyIcon />
```

## 17.2 Data Model

```ts
export interface SkillCategory {
  id: string;
  title: string;
  skills: Array<{
    name: string;
    icon?: string;
    level?: "primary" | "advanced" | "working";
  }>;
}
```

Avoid percentage scores.

## 17.3 Desktop

3-column card system where content allows.

```css
grid-template-columns: repeat(3, minmax(0, 1fr));
```

## 17.4 Tablet

```css
grid-template-columns: repeat(2, minmax(0, 1fr));
```

## 17.5 Mobile

```css
grid-template-columns: 1fr;
```

## 17.6 Icons

Use a single icon system.

Recommended:

```text
Lucide for generic UI icons
Official technology marks only when legally and visually appropriate
```

Do not mix unrelated icon styles.

---

# 18. Work Experience Section

## 18.1 Component

```text
<ExperienceSection />
```

Subcomponents:

```text
<ExperienceTimeline />
<ExperienceCard />
<TechnologyTags />
```

## 18.2 Data Model

```ts
export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate?: string;
  location?: string;
  arrangement?: "onsite" | "hybrid" | "remote";
  summary: string;
  achievements: string[];
  technologies: string[];
}
```

## 18.3 Semantic HTML

Each job:

```tsx
<article>
  <header>
    <h3>Senior Software Engineer</h3>
    <p>Company Name</p>
    <time>...</time>
  </header>

  <p>Role summary...</p>

  <ul>
    <li>Achievement...</li>
  </ul>
</article>
```

## 18.4 Layout

Desktop can use:

```text
Date column | Main experience card
```

Mobile:

```text
Date
Role
Company
Summary
Achievements
Technology tags
```

Do not create a fragile visual timeline that becomes unreadable on small screens.

---

# 19. Featured Projects Section

## 19.1 Component

```text
<FeaturedProjectsSection />
```

Subcomponents:

```text
<FeaturedProjectCard />
<ProjectCard />
<ProjectVisual />
<ProjectLinks />
<TechnologyTags />
```

## 19.2 Approved Desktop Composition

```text
┌───────────────────────────────────┬─────────────────────────┐
│ Featured Project                  │ Secondary Project       │
│                                   ├─────────────────────────┤
│                                   │ Secondary Project       │
└───────────────────────────────────┴─────────────────────────┘
```

## 19.3 Grid Implementation

```css
.projects-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 24px;
}
```

Featured:

```css
grid-column: span 7;
grid-row: span 2;
```

Secondary:

```css
grid-column: span 5;
```

On tablet:

```text
Featured project full width
2-column secondary project grid
```

On mobile:

```text
Single column
```

## 19.4 Data Model

```ts
export interface Project {
  title: string;
  slug: string;
  category: string;
  description: string;
  outcome?: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  technologies: string[];
  liveUrl?: string;
  repositoryUrl?: string;
  featured?: boolean;
}
```

---

# 20. Project Detail Routes

Path:

```text
/projects/[slug]
```

Recommended section order:

```text
Project Hero
Problem
Context
Role
Goals
Process
Architecture / Design
Implementation
Challenges
Solution
Results
Lessons Learned
Technology Stack
External Links
```

Use `<article>` for the project case study.

Example:

```tsx
<article>
  <header>...</header>
  <section>...</section>
  <section>...</section>
</article>
```

Generate metadata from project data.

---

# 21. Education & Certifications

## 21.1 Component

```text 
<EducationSection />
```

Subcomponents:

```text
<EducationCard />
<CertificationCard />
<CredentialLink />
```

## 21.2 Data Models

```ts
export interface Education {
  institution: string;
  degree: string;
  field?: string;
  startYear?: string;
  endYear?: string;
  honors?: string[];
}
```

```ts
export interface Certification {
  name: string;
  issuer: string;
  issuedAt?: string;
  credentialUrl?: string;
}
```

## 21.3 Layout

Desktop:

```text
Education column
Certification cards column
```

or:

```text
Responsive grid of compact cards
```

Keep this section visually lighter than Professional Overview and Projects.

---

# 22. Achievements Section

## 22.1 Component

```text
<AchievementsSection />
```

Subcomponent:

```text
<AchievementCard />
```

Data:

```ts
export interface Achievement {
  title: string;
  description: string;
  year?: string;
  icon?: string;
  link?: string;
}
```

Use a Bento-style card grid.

Examples:

```text
Award
Promotion
Leadership
Mentoring
Publication
Open-source contribution
Hackathon
Speaking engagement
```

Only display real achievements.

---

# 23. Contact Section

## 23.1 Component

```text
<ContactSection />
```

Subcomponents:

```text
<ContactCTA />
<ContactForm />
<ContactMethods />
```

## 23.2 Approved Visual

Large CTA card/panel.

```text
Have a project, opportunity, or idea?
Let's build something meaningful.

[Send an Email] [LinkedIn]
```

## 23.3 Contact Form

Recommended fields:

```text
Name
Email
Message
```

Optional:

```text
Company
Project type
```

Keep the form short.

## 23.4 Server Handling

Preferred production approach:

```text
<form action={serverAction}>
```

or use an API/route handler when required by the chosen email provider.

Validate on the server.

Never trust browser validation alone.

## 23.5 Form States

Required:

```text
Idle
Focused
Submitting
Success
Error
```

Success message should be announced:

```tsx
<div role="status" aria-live="polite">
```

Errors:

```tsx
<p id="email-error" role="alert">
```

Connect error to input:

```tsx
aria-describedby="email-error"
aria-invalid="true"
```

---

# 24. Social & Professional Links

Create:

```text
<SocialLinks />
<SocialLink />
```

Data file:

```text
src/content/social-links.ts
```

Type:

```ts
export interface SocialLink {
  label: string;
  href: string;
  icon: React.ComponentType;
  external: boolean;
}
```

Possible entries:

```text
LinkedIn
GitHub
Email
Behance
Dribbble
Medium
Dev.to
```

Only include active professional platforms.

For external links:

```tsx
target="_blank"
rel="noreferrer"
```

Ensure the label communicates destination.

---

# 25. Footer

Component:

```text
<SiteFooter />
```

Content:

```text
Name / monogram
Designed and built by [Name]
LinkedIn
GitHub
Email
Copyright
Optional technology note
```

Do not overload the footer.

---

# 26. Component Organization

Recommended:

```text
components/
├── layout/
│   ├── site-header.tsx
│   ├── site-footer.tsx
│   ├── container.tsx
│   └── section.tsx
│
├── navigation/
│   ├── desktop-nav.tsx
│   ├── mobile-nav.tsx
│   ├── nav-link.tsx
│   └── active-section-nav.tsx
│
├── sections/
│   ├── hero-section.tsx
│   ├── professional-overview-section.tsx
│   ├── about-section.tsx
│   ├── skills-section.tsx
│   ├── experience-section.tsx
│   ├── featured-projects-section.tsx
│   ├── education-section.tsx
│   ├── achievements-section.tsx
│   └── contact-section.tsx
│
├── cards/
│   ├── bento-card.tsx
│   ├── metric-card.tsx
│   ├── skill-card.tsx
│   ├── experience-card.tsx
│   ├── project-card.tsx
│   ├── certification-card.tsx
│   └── achievement-card.tsx
│
├── ui/
│   ├── button.tsx
│   ├── link-button.tsx
│   ├── badge.tsx
│   ├── tag.tsx
│   ├── icon-button.tsx
│   ├── section-header.tsx
│   └── external-link.tsx
│
├── forms/
│   ├── contact-form.tsx
│   ├── form-field.tsx
│   └── submit-button.tsx
│
└── motion/
    └── reveal.tsx
```

---

# 27. Avoid Over-Abstraction

Do not build an enterprise component framework for a personal portfolio.

Good abstraction:

```text
<Button />
<BentoCard />
<ProjectCard />
<SectionHeader />
```

Bad abstraction:

```text
<GenericContentRenderer
  layoutMode="dynamic"
  schema={...}
/>
```

Prefer readable composition over generic configuration engines.

---

# 28. Portfolio Content Architecture

Keep portfolio content outside section components.

Example:

```text
src/content/profile.ts
src/content/projects.ts
src/content/experience.ts
```

This allows the professional profile to be updated without editing component markup.

Example:

```ts
export const profile = {
  name: "Your Name",
  role: "Full-Stack Engineer",
  headline: "Building thoughtful digital experiences...",
  summary: "...",
};
```

Do not hardcode the same personal information in multiple components.

---

# 29. Central Type Definitions

`src/types/portfolio.ts`

Recommended:

```ts
export type Metric = {
  label: string;
  value: string;
};

export type ProfessionalOverview = {
  summary: string;
  currentFocus: string;
  strengths: string[];
  metrics: Metric[];
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate?: string;
  summary: string;
  achievements: string[];
  technologies: string[];
};

export type Project = {
  title: string;
  slug: string;
  category: string;
  description: string;
  outcome?: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  technologies: string[];
  liveUrl?: string;
  repositoryUrl?: string;
  featured?: boolean;
};
```

---

# 30. Styling Architecture

Recommended layers:

```text
tokens.css
globals.css
utilities.css
animations.css
component.module.css files
```

## 30.1 Tokens

`styles/tokens.css`

Use CSS custom properties for:

```text
Colors
Typography
Spacing
Radii
Shadows
Container widths
Transitions
Z-index
```

Do not duplicate numeric design values across dozens of component files.

---

# 31. Approved Color System

Use the UI/UX specification colors.

## Light Theme

```css
:root {
  --color-bg: #f7f8fa;
  --color-surface: #ffffff;
  --color-surface-muted: #f1f3f5;

  --color-text-primary: #111318;
  --color-text-secondary: #5d6470;

  --color-border: #e4e7ec;

  --color-accent: #2563eb;
  --color-accent-hover: #1d4ed8;
}
```

Blue is a safe default accent if no alternative approved accent was selected.

If the chosen professional brand uses Indigo, Violet, or Emerald, replace the accent consistently rather than introducing multiple accents.

## Dark Theme

```css
[data-theme="dark"] {
  --color-bg: #0b0d10;
  --color-surface: #111419;
  --color-surface-muted: #171b21;

  --color-text-primary: #f5f7fa;
  --color-text-secondary: #a5adba;

  --color-border: #242a32;
}
```

Dark mode is optional.

Do not ship an incomplete dark theme.

---

# 32. Typography Implementation

Approved directions:

```text
Headings: Geist or Manrope
Body: Inter or Geist
Code/technical labels: JetBrains Mono only where needed
```

Recommended production choice:

```text
Geist for headings and body
```

or:

```text
Manrope headings + Inter body
```

Avoid unnecessary font families.

## 32.1 Use next/font

Example:

```tsx
import { Geist } from "next/font/google";

export const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});
```

Then:

```tsx
<body className={geist.variable}>
```

## 32.2 Font Tokens

```css
:root {
  --font-sans: "Geist", system-ui, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;
}
```

---

# 33. Fluid Type Scale

Use `clamp()`.

Example:

```css
.heroTitle {
  font-size: clamp(2.5rem, 6vw, 5rem);
  line-height: 1.02;
  letter-spacing: -0.04em;
}

.sectionTitle {
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.1;
}
```

Body:

```css
.bodyLarge {
  font-size: clamp(1.0625rem, 1.4vw, 1.25rem);
  line-height: 1.65;
}
```

Do not use extremely small type on mobile.

Minimum regular body text:

```text
16px
```

---

# 34. Font Weight Rules

```text
400  Body
500  Labels
600  Card titles
700  Major headings
```

Avoid bolding entire paragraphs.

---

# 35. Spacing System

Use the approved 8-point rhythm.

```css
:root {
  --space-1: 0.25rem;   /* 4 */
  --space-2: 0.5rem;    /* 8 */
  --space-3: 0.75rem;   /* 12 */
  --space-4: 1rem;      /* 16 */
  --space-6: 1.5rem;    /* 24 */
  --space-8: 2rem;      /* 32 */
  --space-12: 3rem;     /* 48 */
  --space-16: 4rem;     /* 64 */
  --space-20: 5rem;     /* 80 */
  --space-24: 6rem;     /* 96 */
  --space-32: 8rem;     /* 128 */
}
```

---

# 36. Section Spacing

Desktop:

```css
padding-block: clamp(7.5rem, 10vw, 10rem);
```

Tablet:

```text
88–112px
```

Mobile:

```text
64–88px
```

Prefer responsive `clamp()` values.

---

# 37. Container Rules

Create:

```text
<Container />
```

CSS:

```css
.container {
  width: min(100% - 64px, 1200px);
  margin-inline: auto;
}
```

Large screen option:

```text
1280px maximum
```

Mobile:

```css
@media (max-width: 639px) {
  .container {
    width: min(100% - 40px, 1200px);
  }
}
```

Do not allow primary content to stretch edge-to-edge on desktop.

---

# 38. Grid System

Desktop concept:

```text
12 columns
24px gaps
```

Tablet:

```text
8 columns
20px gaps
```

Mobile:

```text
4 conceptual columns
16px gaps
```

Use CSS Grid.

Do not import a heavy grid framework.

---

# 39. Border Radius Tokens

```css
:root {
  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-xl: 28px;
  --radius-pill: 999px;
}
```

Mapping:

```text
Buttons: 10–14px
Inputs: 10–12px
Small cards: 16px
Large Bento: 20–28px
Badges: pill
```

---

# 40. Shadow Rules

Cards should primarily use borders.

Example:

```css
--shadow-card:
  0 1px 2px rgb(0 0 0 / 0.04),
  0 8px 30px rgb(0 0 0 / 0.04);
```

Avoid:

```text
Large floating shadows
High-opacity shadows
Multiple glow layers
```

---

# 41. Button System

Components:

```text
<Button />
<LinkButton />
<IconButton />
```

Variants:

```text
primary
secondary
tertiary
```

Sizes:

```text
sm
md
lg
```

## 41.1 Primary

```text
Accent background
High-contrast text
Minimum 44px target
```

## 41.2 Secondary

```text
Transparent or surface background
Border
Neutral text
```

## 41.3 Tertiary

```text
Text link
Optional arrow icon
```

## 41.4 Interaction

```css
transition:
  background-color 180ms ease,
  border-color 180ms ease,
  color 180ms ease,
  transform 180ms ease;
```

Active:

```css
transform: scale(0.98);
```

Never remove focus styles.

---

# 42. Link Behavior

Internal:

```tsx
<Link href="/projects">...</Link>
```

External:

```tsx
<a href={url} target="_blank" rel="noreferrer">
```

Email:

```tsx
<a href="mailto:...">
```

External link icon should be visual support, not the only indication of purpose.

---

# 43. Badge and Tag Components

Use badges for:

```text
Availability
Role category
Status
```

Use tags for:

```text
Technologies
Capabilities
Project tools
```

Avoid dozens of visually dominant pills.

Tags are supporting metadata.

---

# 44. Hover States

Desktop hover should remain subtle.

Cards:

```css
.card {
  transition:
    transform 220ms ease,
    border-color 220ms ease,
    box-shadow 220ms ease;
}

.card:hover {
  transform: translateY(-3px);
}
```

Images:

```css
.projectImage {
  transition: transform 400ms ease;
}

.projectCard:hover .projectImage {
  transform: scale(1.03);
}
```

CTA arrow:

```css
transform: translateX(4px);
```

Do not hide critical information until hover.

---

# 45. Motion Strategy

CSS transitions first.

Use a motion library only for behavior that cannot be implemented cleanly with CSS.

Approved section reveal:

```text
Opacity: 0 → 1
Translate Y: 16px → 0
Duration: 400–600ms
```

Do not animate every paragraph individually.

Recommended reveal groups:

```text
Section header
Bento/card group
Featured project group
```

---

# 46. Reduced Motion

Required:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Avoid relying on motion for meaning.

---

# 47. Responsive Strategy

Use content-driven layouts.

Suggested breakpoints:

```css
@media (min-width: 640px) {}
@media (min-width: 1024px) {}
@media (min-width: 1440px) {}
```

Do not create many device-specific breakpoints.

---

# 48. Desktop Behavior

At `>= 1024px`:

- Full navigation
- Hero two-column layout
- Professional Overview 12-column Bento Grid
- Skill cards 3 columns
- Experience date/content alignment
- Featured project asymmetrical Bento layout
- Large typography
- 120–160px section rhythm
- Hover states enabled

---

# 49. Tablet Behavior

At approximately `640–1023px`:

- Navigation may switch to compact menu depending on content width
- Hero can stay two columns if readable
- Bento grid simplifies
- Skill cards use 2 columns
- Featured project becomes full width
- Secondary projects use 2 columns
- Experience date column becomes narrower or moves above role
- Section spacing decreases
- Typography scales fluidly

---

# 50. Mobile Behavior

Below approximately `640px`:

- Single-column page structure
- Mobile menu
- Hero text before visual
- Professional Overview cards stacked
- All project cards stacked
- Skill cards stacked
- Experience date above content
- Buttons can become full width when appropriate
- Minimum horizontal page padding: 20px
- Section padding: 64–88px
- Maintain 16px minimum body text
- Remove purely decorative visuals if they compete with content

---

# 51. Mobile CTA Strategy

Hero actions:

```text
Primary CTA — full width or high emphasis
Secondary CTA — full width or adjacent only if sufficient width
```

Contact CTA:

```text
Buttons stack vertically
```

Do not create cramped horizontal button groups.

---

# 52. Semantic HTML Requirements

Recommended hierarchy:

```text
<html>
  <body>
    <header>
      <nav />
    </header>

    <main>
      <section id="hero" />
      <section id="overview" />
      <section id="about" />
      <section id="skills" />
      <section id="experience" />
      <section id="projects" />
      <section id="education" />
      <section id="achievements" />
      <section id="contact" />
    </main>

    <footer />
  </body>
</html>
```

Use:

```text
<article> for project and experience cards where independently meaningful
<time> for dates
<ul> for true lists
<address> only for appropriate contact information
```

---

# 53. Heading Hierarchy

Homepage:

```text
H1 — Hero professional statement
H2 — Professional Overview
H2 — About Me
H2 — Skills & Technologies
H2 — Work Experience
H2 — Featured Projects
H2 — Education & Certifications
H2 — Achievements
H2 — Contact
```

Card titles:

```text
H3
```

Do not choose heading tags based on font size.

---

# 54. Accessibility Requirements

Target:

```text
WCAG 2.2 AA
```

Required:

- Keyboard access
- Visible focus
- Correct semantic landmarks
- Logical heading order
- Sufficient color contrast
- Meaningful alt text
- Accessible form labels
- Error descriptions
- Reduced-motion support
- 44px touch targets where possible
- No meaning communicated by color alone
- No inaccessible custom controls
- Screen-reader labels for icon-only buttons

---

# 55. Focus Styles

Global:

```css
:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}
```

Never:

```css
outline: none;
```

unless replaced by an equally visible accessible focus indicator.

---

# 56. Skip Link

Implement:

```tsx
<a className="skipLink" href="#main-content">
  Skip to content
</a>
```

Show on keyboard focus.

---

# 57. Images

Use Next.js Image for portfolio imagery.

```tsx
import Image from "next/image";
```

Example:

```tsx
<Image
  src="/images/projects/project-a.webp"
  alt="Dashboard interface showing expense analytics"
  width={1600}
  height={1000}
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 60vw"
/>
```

Use meaningful dimensions to prevent layout shift.

---

# 58. Image Optimization Rules

Use:

```text
WebP / AVIF where appropriate
Correct dimensions
Responsive sizes
Lazy loading below the fold
High priority only for true LCP imagery
```

Hero image may use higher priority if it is the LCP candidate.

Do not mark every image as priority.

Project screenshots should be cropped consistently.

---

# 59. Image Alt Text

Good:

```text
Expense dashboard displaying monthly spending categories and trend charts
```

Bad:

```text
Image
Screenshot
Project image
```

Decorative assets:

```tsx
alt=""
```

---

# 60. Font Optimization

Use `next/font`.

Benefits:

- Local serving
- Reduced external font requests
- Better loading behavior
- Layout stability

Load only required weights and subsets.

Avoid loading:

```text
300, 400, 500, 600, 700, 800, 900
```

if only four weights are needed.

---

# 61. Performance Architecture

Performance priorities:

1. Minimize client components
2. Optimize the hero LCP element
3. Use responsive images
4. Avoid layout shift
5. Keep fonts lightweight
6. Lazy-load below-the-fold content
7. Avoid heavy animation libraries
8. Avoid unnecessary analytics scripts
9. Keep third-party embeds isolated
10. Prefer static/server-rendered portfolio content

---

# 62. Core Web Vitals Goals

Target healthy field performance for:

```text
LCP
INP
CLS
```

Implementation considerations:

## LCP

- Optimize hero content
- Avoid delayed font loading
- Do not render hero through client-only JavaScript
- Size and prioritize hero image correctly

## INP

- Avoid large client bundles
- Avoid unnecessary event handlers
- Keep mobile navigation logic lightweight
- Minimize third-party scripts

## CLS

- Explicit image dimensions
- Stable fonts
- Reserved UI space
- No content injected above existing content after render

---

# 63. Lazy Loading

Below-the-fold images:

```text
Default Next.js image lazy behavior
```

Dynamically import only expensive optional client functionality.

Do not dynamically import ordinary static text sections.

---

# 64. Third-Party Script Policy

Every third-party script must have a clear reason.

Examples:

```text
Analytics
Error monitoring
Contact form provider
```

Avoid:

```text
Multiple trackers
Unnecessary chat widgets
Heavy social embeds
Auto-playing video platforms
```

---

# 65. SEO Architecture

Every public route should have:

- Unique title
- Unique description
- Canonical URL
- Open Graph metadata
- Twitter/social preview metadata where appropriate
- Crawlable semantic content

---

# 66. Root Metadata

Example:

```ts
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),

  title: {
    default: "Your Name — Professional Role",
    template: "%s | Your Name",
  },

  description:
    "Professional portfolio of Your Name, specializing in ...",

  openGraph: {
    type: "website",
    title: "Your Name — Professional Role",
    description: "...",
    url: "https://example.com",
    siteName: "Your Name",
  },

  robots: {
    index: true,
    follow: true,
  },
};
```

Replace placeholder values before production.

---

# 67. Route Metadata

Project detail:

```ts
export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);

  return {
    title: project.title,
    description: project.description,
  };
}
```

Generate metadata from the same project source used to render the page.

Avoid metadata/content mismatch.

---

# 68. File-Based Metadata

Recommended App Router files:

```text
app/icon.png
app/apple-icon.png
app/opengraph-image.png
app/twitter-image.png
app/robots.ts
app/sitemap.ts
```

Use branded social artwork consistent with the portfolio.

---

# 69. Sitemap

`src/app/sitemap.ts`

Include:

```text
/
 /projects
 /projects/[each public project]
 /resume if indexable
```

Generate project URLs from the content data.

---

# 70. Robots

`src/app/robots.ts`

Production:

```text
Allow public pages
Reference sitemap
```

Preview/staging deployments should prevent accidental indexing through deployment/platform configuration where appropriate.

---

# 71. Structured Data

Optional but recommended.

Possible JSON-LD:

```text
Person
WebSite
CreativeWork
```

Person properties may include:

```text
name
url
jobTitle
sameAs
```

Do not publish personal data that should not be public.

---

# 72. Project Metadata Model

Add:

```ts
type ProjectSEO = {
  title: string;
  description: string;
  image?: string;
};
```

Each project should have:

- Display title
- Short description
- Slug
- Social preview image if available

---

# 73. Navigation SEO and UX

Use descriptive anchor text.

Good:

```text
View Featured Projects
Read Case Study
Download Résumé
```

Avoid excessive:

```text
Click here
Learn more
More
```

when a more descriptive label is possible.

---

# 74. Contact Data Privacy

Do not embed unnecessary sensitive data.

Public information should be intentional.

For email, consider:

```text
Professional public email address
```

Avoid exposing:

```text
Private phone number
Home address
Sensitive IDs
```

unless explicitly intended.

---

# 75. Contact Form Security

If form submissions reach a server:

- Validate payload
- Sanitize where relevant
- Add spam protection
- Rate limit where practical
- Never trust hidden client fields
- Keep provider API keys server-side
- Do not expose secrets through `NEXT_PUBLIC_*`

---

# 76. Environment Variables

Example:

```text
NEXT_PUBLIC_SITE_URL=
CONTACT_EMAIL=
EMAIL_PROVIDER_API_KEY=
```

Only variables safe for the browser should use:

```text
NEXT_PUBLIC_
```

---

# 77. Error Handling

App Router files:

```text
not-found.tsx
error.tsx
```

Use `error.tsx` only where a route or feature benefits from a recovery boundary.

Portfolio content should remain largely static and reliable.

404 page should:

- Match portfolio design
- Explain the route was not found
- Link to homepage
- Link to projects

---

# 78. Loading UI

Do not add loading screens to static homepage content.

For dynamically loaded project data if ever introduced:

```text
loading.tsx
```

should use content-shaped skeletons, not spinners covering the whole viewport.

---

# 79. State Management

Do not add Redux, Zustand, or another global state library unless future requirements justify it.

Likely local state:

```text
Mobile menu open/closed
Theme
Contact form state
Active section
```

React state and server actions are sufficient.

---

# 80. Theme Strategy

Dark mode is optional.

If implemented:

- Respect `prefers-color-scheme`
- Allow manual selection
- Persist selection
- Prevent flash of incorrect theme
- Ensure all colors use tokens
- Verify contrast in both modes

Do not introduce dark mode if it delays the primary portfolio or produces inconsistent surfaces.

---

# 81. Motion Component Boundary

If scroll reveal requires a Client Component:

```text
<Reveal>
  {server-rendered content}
</Reveal>
```

Keep the wrapper tiny.

Do not convert an entire data-rich section into a Client Component just to animate opacity.

---

# 82. Interaction Performance

Use CSS transform and opacity for animation.

Prefer:

```text
transform
opacity
```

Avoid frequent animation of:

```text
width
height
top
left
box-shadow with large blur radius
```

when it causes unnecessary layout or paint work.

---

# 83. Project Card Interaction

Clickable surface should be clear.

If whole card is interactive, avoid nested conflicting interactive controls.

Preferred:

```text
Card content
Case Study link
Live link
GitHub link
```

If the whole card links to case study, external actions may require separate accessible controls.

---

# 84. Content Hierarchy Rules

Each section:

```text
Eyebrow
Section title
Short explanation
Primary content
Optional CTA
```

Maintain hierarchy across all screen sizes.

Do not center-align every section.

Editorial left alignment should be the default.

---

# 85. Professional Overview Priority

The Professional Overview must visually communicate:

```text
Who
Experience
Main capabilities
Current focus
Professional value
```

Do not bury the section beneath multiple decorative areas.

Recommended order:

```text
Hero
Professional Overview
About
```

---

# 86. Hero Copy Constraints

Recommended:

```text
Eyebrow: short
Heading: 6–16 words
Supporting copy: 2–3 lines desktop
```

Do not place the full biography in the hero.

---

# 87. Experience Content Rules

Each role:

```text
Role
Company
Dates
Summary
2–4 high-value achievements
Technologies
```

Prioritize outcomes.

Avoid excessive task lists.

---

# 88. Project Content Rules

Each project card:

```text
Title
Category
One-sentence outcome
Description
Technology tags
Visual
Relevant links
```

Do not add fake placeholder projects to complete the grid.

The grid must adapt to the amount of real content.

---

# 89. Education Content Rules

Each education entry:

```text
Degree
Institution
Dates
Relevant specialization
Honors if applicable
```

Keep information concise.

---

# 90. Certification Content Rules

Each certification:

```text
Certification name
Issuer
Issue date
Credential link when available
```

If no certifications exist, omit the subsection.

---

# 91. Achievement Content Rules

Use concise cards.

Do not duplicate work experience achievements unless the achievement is strategically important enough to deserve separate emphasis.

---

# 92. Empty Content Behavior

If a dataset is empty:

```tsx
{certifications.length > 0 && <Certifications />}
```

Do not render:

```text
No certifications available
Coming soon
TBD
```

on a professional portfolio unless intentional.

---

# 93. Content Validation

Before release, verify:

- No Lorem Ipsum
- No "Your Name"
- No fake metrics
- No placeholder company
- No temporary project screenshots
- No dead social URLs
- No empty credential links
- No placeholder email
- No incorrect date ranges

---

# 94. Suggested Development Sequence

## Phase 1 — Foundation

- Create Next.js TypeScript project
- Configure App Router
- Configure linting
- Add design tokens
- Add fonts
- Add root metadata
- Build container and section primitives
- Build button, badge, tag primitives

## Phase 2 — Layout

- Navigation
- Footer
- Responsive container
- Section shell
- Mobile navigation

## Phase 3 — Primary Portfolio Content

- Hero
- Professional Overview
- About
- Skills
- Experience
- Projects

## Phase 4 — Supporting Sections

- Education
- Certifications
- Achievements
- Contact
- Social links

## Phase 5 — Secondary Routes

- Projects listing
- Project details
- Résumé route if required

## Phase 6 — Interaction

- Navigation state
- Hover effects
- Section reveals
- Theme if approved
- Contact form states

## Phase 7 — Quality

- Accessibility audit
- Keyboard test
- Responsive QA
- Core Web Vitals review
- Image audit
- SEO audit
- Metadata preview
- Link validation
- Cross-browser test

---

# 95. Example Initial Setup

Example command:

```bash
npx create-next-app@latest personal-portfolio
```

Recommended selections:

```text
TypeScript: Yes
ESLint: Yes
App Router: Yes
src/ directory: Yes
Import alias: @/*
```

Styling choice should match the project decision:

```text
Tailwind: Yes or No
```

Do not install both Tailwind and an unrelated large CSS-in-JS system without a clear architectural reason.

---

# 96. TypeScript Rules

Enable strict typing.

Recommended:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true
  }
}
```

Avoid:

```ts
any
```

for content models and reusable component props.

Use unions where component variants are fixed.

---

# 97. Import Aliases

Recommended:

```text
@/components
@/content
@/lib
@/types
@/styles
```

Example:

```tsx
import { Button } from "@/components/ui/button";
```

Avoid deep relative imports:

```text
../../../../components/ui/button
```

---

# 98. Naming Conventions

Files:

```text
kebab-case.tsx
```

Components:

```text
PascalCase
```

Functions:

```text
camelCase
```

Constants:

```text
UPPER_SNAKE_CASE
```

Types/interfaces:

```text
PascalCase
```

IDs:

```text
lowercase-kebab-case
```

---

# 99. CSS Naming

If using CSS Modules:

```text
styles.hero
styles.heroTitle
styles.heroActions
styles.visual
```

Avoid generic global names like:

```text
.card
.title
.text
```

unless intentionally defined as reusable utility tokens.

---

# 100. Responsive Image Composition

Project visuals should use a predictable aspect ratio.

Example:

```css
.projectVisual {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: calc(var(--radius-lg) - 4px);
}
```

Use:

```css
object-fit: cover;
```

or:

```css
object-fit: contain;
```

based on the screenshot.

Do not stretch screenshots.

---

# 101. Hero Visual Composition

Possible approved implementation:

```text
Professional portrait
Monogram
Abstract branded visual
Career metrics card
```

If a portrait is used:

- Use real professional photography
- Ensure crop works mobile/desktop
- Provide meaningful alt text if informative
- Avoid visual dominance over the heading

---

# 102. Bento Grid CSS Example

```css
.bentoGrid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 1.5rem;
}

.summary {
  grid-column: span 7;
}

.metric {
  grid-column: span 2;
}

.focus {
  grid-column: span 5;
}

@media (max-width: 1023px) {
  .summary,
  .focus {
    grid-column: span 8;
  }

  .metric {
    grid-column: span 4;
  }
}

@media (max-width: 639px) {
  .bentoGrid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .summary,
  .metric,
  .focus {
    grid-column: auto;
  }
}
```

Adjust spans based on real content while preserving the approved composition.

---

# 103. Section Reveal Example

Prefer CSS with IntersectionObserver wrapper only if required.

Conceptual Client Component:

```tsx
"use client";

import { useEffect, useRef, useState } from "react";

export function Reveal({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible}
      className="reveal"
    >
      {children}
    </div>
  );
}
```

Do not use this on every individual text node.

---

# 104. Scroll Behavior

Global:

```css
html {
  scroll-behavior: smooth;
}
```

With reduced motion:

```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
```

Avoid third-party smooth-scroll libraries.

---

# 105. Contact Form Progressive Enhancement

The form should remain semantically valid.

At minimum:

```tsx
<form>
  <label htmlFor="name">Name</label>
  <input id="name" name="name" />

  <label htmlFor="email">Email</label>
  <input id="email" name="email" type="email" />

  <label htmlFor="message">Message</label>
  <textarea id="message" name="message" />

  <button type="submit">Send Message</button>
</form>
```

Do not use placeholder text as a replacement for labels.

---

# 106. Form Visual Requirements

Fields:

```text
44–48px minimum height
10–12px radius
Visible border
Strong focus ring
Readable helper/error text
```

Textarea:

```text
Minimum 140–180px height
Resizable vertically
```

---

# 107. Analytics

Optional.

If included:

- Choose one analytics tool
- Respect privacy requirements
- Defer non-critical scripts
- Do not block initial render
- Avoid unnecessary user tracking

Track meaningful events only, such as:

```text
Project case study opened
Résumé downloaded
Contact CTA used
External professional profile opened
```

---

# 108. Testing Strategy

## Unit / Component

Test logic-heavy client components:

```text
Mobile navigation
Contact form validation
Theme toggle
```

## Integration

Test:

```text
Navigation anchors
Project links
Contact submission flow
```

## Accessibility

Use:

```text
ESLint accessibility rules
Automated accessibility checks
Manual keyboard navigation
Screen reader spot check
```

## Visual QA

Check:

```text
320px
375px
390px
768px
1024px
1280px
1440px+
```

---

# 109. Browser QA

At minimum:

```text
Chrome
Edge
Firefox
Safari
Mobile Safari
Chrome Android
```

Verify:

- Sticky navigation
- Grid layout
- Typography
- Image sizing
- Forms
- Hover/focus
- Project navigation

---

# 110. Lighthouse / Performance QA

Before production:

- Run Lighthouse on representative pages
- Test homepage
- Test project detail
- Test mobile throttling
- Fix large layout shifts
- Review unused JavaScript
- Review image payload
- Review font payload
- Review accessibility findings
- Review SEO findings

Do not treat Lighthouse score alone as production proof.

---

# 111. Production Build Validation

Run:

```bash
npm run lint
npm run build
```

If tests exist:

```bash
npm test
```

Resolve all production build errors before deployment.

Do not ignore TypeScript errors.

---

# 112. Deployment

Suitable platforms:

```text
Vercel
Cloud platform supporting Node.js / Next.js
Static-compatible hosting if all selected features support it
```

Vercel is straightforward for standard Next.js App Router deployment, but the architecture should not depend on vendor-specific UI decisions.

---

# 113. Environment Separation

Recommended:

```text
Development
Preview / Staging
Production
```

Verify:

- Production URLs
- Canonical URL
- Metadata base
- Form provider credentials
- Analytics IDs
- Public résumé path

---

# 114. Security Headers

Consider:

```text
Content-Security-Policy
X-Content-Type-Options
Referrer-Policy
Permissions-Policy
```

Configure according to actual integrations.

Do not blindly copy restrictive policies that break required functionality.

---

# 115. Content Security

Never commit:

```text
API keys
Private credentials
Private résumé data
Secrets
```

Use environment variables for secrets.

---

# 116. Maintainability Rules

Every section should:

- Receive typed data
- Avoid duplicated content
- Avoid hardcoded viewport assumptions
- Use shared tokens
- Use shared components for repeated patterns
- Remain understandable without deep framework abstraction

---

# 117. Scalability Rules

The architecture should allow:

```text
More projects
More experience entries
More certifications
Project case studies
Blog later if required
Dark mode later if required
Content migration to CMS later if required
```

Do not add a CMS until the amount/frequency of content justifies it.

---

# 118. Future CMS Compatibility

If content eventually moves to a CMS, maintain interfaces such as:

```text
Project
Experience
ProfessionalOverview
SkillCategory
```

Then replace:

```text
local TypeScript data
```

with:

```text
CMS adapter
```

without rewriting section components.

---

# 119. Git Workflow Recommendation

Branches:

```text
main
feature/navigation
feature/hero
feature/professional-overview
feature/projects
feature/contact
```

Use clear commits:

```text
feat: build professional overview bento grid
fix: improve mobile project card spacing
a11y: add navigation focus management
perf: optimize project images
seo: add project metadata
```

---

# 120. Suggested Implementation Checklist

## Foundation

- [ ] Next.js App Router configured
- [ ] TypeScript enabled
- [ ] Strict typing configured
- [ ] Global tokens created
- [ ] Fonts implemented with `next/font`
- [ ] Root container created
- [ ] Section component created
- [ ] Button system created
- [ ] Tag/badge components created

## Layout

- [ ] Desktop navigation
- [ ] Mobile navigation
- [ ] Sticky nav behavior
- [ ] Footer
- [ ] Anchor offsets
- [ ] Skip link

## Hero

- [ ] Eyebrow/status
- [ ] H1 professional statement
- [ ] Supporting copy
- [ ] Primary CTA
- [ ] Secondary CTA
- [ ] Social links
- [ ] Hero visual

## Professional Overview

- [ ] Summary card
- [ ] Metric cards
- [ ] Strengths card
- [ ] Current focus card
- [ ] Desktop Bento layout
- [ ] Tablet adaptation
- [ ] Mobile stacking

## About

- [ ] Visual
- [ ] Narrative
- [ ] Work philosophy / values
- [ ] Responsive split layout

## Skills

- [ ] Skill categories
- [ ] Technology names
- [ ] Consistent icons
- [ ] No arbitrary percentages
- [ ] Responsive grid

## Experience

- [ ] Timeline/card layout
- [ ] Semantic `<article>`
- [ ] Dates
- [ ] Achievements
- [ ] Technology tags
- [ ] Mobile simplification

## Projects

- [ ] Featured project
- [ ] Secondary project cards
- [ ] Responsive Bento layout
- [ ] Project imagery
- [ ] Case-study links
- [ ] Project detail routes
- [ ] Dynamic metadata

## Education & Certifications

- [ ] Education cards
- [ ] Certification cards
- [ ] Credential links
- [ ] Empty-state omission

## Achievements

- [ ] Achievement grid
- [ ] Concise content
- [ ] Real data only

## Contact

- [ ] CTA panel
- [ ] Email
- [ ] LinkedIn
- [ ] Contact form if required
- [ ] Validation
- [ ] Success/error states
- [ ] Accessible announcements

## Accessibility

- [ ] Keyboard complete
- [ ] Focus styles
- [ ] Correct headings
- [ ] Landmarks
- [ ] Alt text
- [ ] Form labels
- [ ] Touch targets
- [ ] Reduced motion
- [ ] Color contrast
- [ ] Screen-reader review

## Performance

- [ ] Server Components by default
- [ ] Minimal client JavaScript
- [ ] Optimized hero LCP
- [ ] `next/image`
- [ ] `next/font`
- [ ] Responsive image `sizes`
- [ ] No layout shift
- [ ] Third-party scripts reviewed

## SEO

- [ ] Root metadata
- [ ] Title template
- [ ] Description
- [ ] Canonical URL
- [ ] Open Graph
- [ ] Social image
- [ ] Sitemap
- [ ] Robots
- [ ] Project metadata
- [ ] Optional JSON-LD

## Release

- [ ] Placeholder content removed
- [ ] Links verified
- [ ] Mobile QA complete
- [ ] Desktop QA complete
- [ ] Cross-browser QA complete
- [ ] Production build passes
- [ ] Accessibility review passes
- [ ] Performance review complete
- [ ] Metadata preview verified

---

# 121. Definition of Done

The implementation is complete when all of the following are true:

1. The site follows the approved UI/UX design specification.
2. The Hero clearly communicates professional identity and value.
3. The Professional Overview is implemented as a prominent Bento Grid.
4. Visual hierarchy matches the approved design direction.
5. Typography uses the defined type scale and weight system.
6. Colors use approved design tokens.
7. Section and card spacing follows the approved rhythm.
8. Desktop, tablet, and mobile layouts are intentionally designed.
9. Interactive controls work with keyboard and touch.
10. All focus states are visible.
11. Animations are subtle and respect reduced motion.
12. Images are responsive and optimized.
13. Fonts are optimized through Next.js.
14. Project URLs are clean and readable.
15. Metadata is configured correctly.
16. Sitemap and robots configuration are complete.
17. Core Web Vitals are treated as release requirements.
18. The homepage does not depend on unnecessary client-side rendering.
19. The content model is separated from presentation.
20. Components are reusable without becoming over-abstract.
21. No placeholder or invented professional data remains.
22. All primary links and CTAs work.
23. All project cards lead to the intended destinations.
24. The contact flow is usable and accessible.
25. The production build succeeds without TypeScript or lint failures.

---

# 122. Final Engineering Direction

The final portfolio should be implemented as a **content-first, server-rendered professional website with selective interactivity**.

The preferred engineering characteristics are:

```text
App Router
TypeScript
Server Components by default
Small Client Component boundaries
CSS design tokens
Reusable card primitives
Bento Grid implemented with CSS Grid
next/font
next/image
Metadata API
Semantic HTML
WCAG 2.2 AA
Core Web Vitals optimization
Clean project routes
Typed local content models
```

The visual implementation must remain faithful to the design source of truth:

```text
Modern
Minimal
Professional
Editorial
Spacious
Card-based where appropriate
Bento-driven for structured professional data
Subtle in motion
Strong in hierarchy
Easy to scan
Fast to load
```

Do not redesign the approved portfolio during development.

When implementation tradeoffs are required, prioritize in this order:

1. Accessibility
2. Content clarity
3. Design fidelity
4. Responsive usability
5. Performance
6. Maintainability
7. Decorative effects

The result should function as a polished professional product—not merely a résumé converted into HTML.
