# Personal Portfolio — UI/UX Design Specification

**Document Type:** Senior UI/UX Design Specification  
**Primary Goal:** Present a strong, credible, modern Professional Overview while supporting recruiter, hiring manager, client, and collaborator decision-making.  
**Recommended Frontend:** React / Next.js, TypeScript, modern CSS framework or design tokens  
**Design Direction:** Minimalist, premium, editorial, Bento Grid, card-based, responsive, accessible

---

## 1. Product Vision

The Personal Portfolio should function as a professional digital profile rather than a decorative résumé website.

Its primary purpose is to help visitors quickly understand:

1. Who the professional is.
2. What role or specialization they have.
3. What value they bring.
4. Which technologies and skills they use.
5. What experience proves their capabilities.
6. Which projects demonstrate their work.
7. How to contact or connect with them.

The experience should feel:

- Modern
- Clean
- Credible
- Premium
- Easy to scan
- Highly responsive
- Personal without becoming informal
- Visually memorable without distracting from content

The Professional Overview should be one of the strongest sections on the site and should summarize the person's career, specialization, experience, strengths, and professional value proposition.

---

# 2. UX Goals

## 2.1 Primary User Goals

Visitors should be able to answer the following questions within the first 10–20 seconds:

- Who is this person?
- What do they do professionally?
- What are their strongest skills?
- How experienced are they?
- What have they built or contributed to?
- Can I view their résumé, GitHub, LinkedIn, or work?
- How can I contact them?

## 2.2 Primary Conversion Actions

Recommended primary CTAs:

- **View Projects**
- **Download Résumé**
- **Contact Me**

Recommended secondary CTAs:

- View LinkedIn
- View GitHub
- Explore Experience
- View All Projects

---

# 3. Recommended Information Architecture

```text
Home
│
├── Hero / Introduction
├── Professional Overview
├── About Me
├── Skills & Technologies
├── Work Experience
├── Featured Projects
├── Education & Certifications
├── Achievements
├── Contact
└── Footer / Social Links
```

For most personal portfolios, use a **single-page experience** with anchor navigation.

Optional secondary pages:

```text
/
├── /projects
├── /projects/[project-slug]
├── /experience
├── /about
└── /resume
```

Use secondary pages only when the portfolio contains enough content to justify them.

---

# 4. Global Page Structure

Recommended page order:

1. Navigation
2. Hero / Introduction
3. Professional Overview
4. About Me
5. Skills & Technologies
6. Work Experience
7. Featured Projects
8. Education & Certifications
9. Achievements
10. Contact
11. Footer

The page should alternate between:

- Large editorial sections
- Bento Grid information blocks
- Card-based content
- Focused full-width storytelling sections

Avoid making every section visually identical.

---

# 5. Global Layout System

## 5.1 Desktop Container

Recommended maximum content width:

```css
max-width: 1200px;
margin-inline: auto;
padding-inline: 32px;
```

For large displays:

```css
max-width: 1280px;
```

Do not allow primary body content to stretch excessively across ultra-wide screens.

## 5.2 Grid

Recommended desktop grid:

- 12-column grid
- 24px column gap

Tablet:

- 8-column grid
- 20px gap

Mobile:

- 4-column grid
- 16px gap

## 5.3 Vertical Rhythm

Recommended section spacing:

| Viewport | Section Padding |
|---|---:|
| Desktop | 120–160px |
| Tablet | 88–112px |
| Mobile | 64–88px |

Use generous whitespace to reinforce visual hierarchy.

---

# 6. Navigation

## Purpose

Provide immediate access to the main portfolio areas without dominating the page.

## Desktop Layout

```text
┌──────────────────────────────────────────────────────────────┐
│ Logo / Name      Overview About Skills Experience Projects  │
│                                           Contact  [Résumé]  │
└──────────────────────────────────────────────────────────────┘
```

Recommended items:

- Overview
- About
- Skills
- Experience
- Projects
- Contact

Right-side CTA:

**Résumé**

## Behavior

- Sticky navigation after initial scroll.
- Transparent or low-contrast background at the top.
- On scroll, transition to:
  - blurred surface
  - light border
  - subtle shadow
- Active navigation item should reflect the visible section.

## Mobile

Use:

- Name or monogram on left
- Menu icon on right
- Full-screen or drawer navigation
- Large touch targets
- Primary CTA clearly visible inside menu

Recommended minimum touch target:

```text
44 × 44 px
```

---

# 7. Hero / Introduction

## Purpose

The Hero should communicate identity and professional positioning immediately.

## Recommended Desktop Layout

```text
┌───────────────────────────────────────────────────────────────┐
│                                                               │
│  AVAILABLE FOR OPPORTUNITIES                                  │
│                                                               │
│  Hi, I'm [Name].                                              │
│  I design and build                                           │
│  meaningful digital products.                                 │
│                                                               │
│  [Professional role / specialization summary]                 │
│                                                               │
│  [View Projects]   [Download Résumé]                          │
│                                                               │
│  LinkedIn   GitHub   Email                                    │
│                                          ┌─────────────────┐  │
│                                          │ Portrait /      │  │
│                                          │ Visual Card     │  │
│                                          └─────────────────┘  │
└───────────────────────────────────────────────────────────────┘
```

## Hero Content Hierarchy

### Eyebrow

Examples:

- Software Engineer
- Product Designer
- Full-Stack Developer
- UI/UX Designer
- Open to opportunities

Use a small label or status badge.

### Primary Heading

Recommended length:

- 6–16 words

Examples:

```text
Building thoughtful digital experiences through design and technology.
```

or

```text
Full-Stack Engineer focused on scalable, user-centered products.
```

### Supporting Text

Maximum:

- 2–3 lines desktop
- 3–5 lines mobile

Do not place the full biography in the hero.

### CTA Hierarchy

Primary:

**View My Work**

Secondary:

**Download Résumé**

Optional tertiary:

**Let's Talk →**

## Visual Treatment

Possible hero visual:

- Professional photo
- Stylized portrait
- Abstract gradient
- Interactive code/design visual
- Personal brand monogram
- Bento card displaying role, location, years of experience, or availability

Avoid generic stock photography.

---

# 8. Professional Overview

## Importance

This should be one of the site's primary credibility sections.

Its role is to convert résumé information into a concise, highly visual career snapshot.

## Recommended Structure

Use a **large Bento Grid**.

```text
┌─────────────────────────────┬──────────────────────┐
│                             │ Years of Experience  │
│ Professional Overview       │       5+             │
│                             ├──────────────────────┤
│ Career summary paragraph    │ Projects / Products  │
│ and positioning statement.  │       20+            │
│                             ├──────────────────────┤
│                             │ Current Focus        │
└─────────────────────────────┴──────────────────────┘
```

Alternative:

```text
┌──────────────────────┬──────────────────────┬──────────────────┐
│ Professional Summary │ Years Experience     │ Main Discipline  │
│      Large Card      │        Metric        │      Role        │
├──────────────────────┼──────────────────────┴──────────────────┤
│ Core Strengths       │ Career Focus / Impact                    │
└──────────────────────┴─────────────────────────────────────────┘
```

## Content

Recommended elements:

### Professional Summary

3–5 sentences describing:

- Primary profession
- Experience level
- Specialization
- Core technologies or disciplines
- Business or user impact
- Career direction

### Career Metrics

Examples:

```text
5+ Years Experience
20+ Projects Delivered
10+ Technologies
3 Industries
```

Only include metrics that are true and useful.

### Core Strengths

Examples:

- Product Engineering
- UI Architecture
- API Design
- Frontend Development
- Backend Development
- System Integration
- User-Centered Design
- Technical Leadership

### Current Focus

Example:

```text
Currently focused on scalable web applications, modern frontend architecture,
and intuitive user experiences.
```

## Visual Direction

Use a clear distinction between:

- Narrative information
- Metrics
- Skills
- Professional focus

Avoid turning this section into another résumé paragraph.

---

# 9. About Me

## Purpose

Add personality and context without repeating the Professional Overview.

## Recommended Layout

Desktop split layout:

```text
┌────────────────────────┬────────────────────────────────────┐
│                        │ About Me                           │
│ Portrait / Visual      │                                    │
│                        │ Personal-professional narrative     │
│                        │                                    │
│                        │ Values / Interests / Work Approach  │
└────────────────────────┴────────────────────────────────────┘
```

Recommended content:

- Background
- Work philosophy
- What motivates the professional
- Approach to collaboration
- Areas of interest
- Optional personal detail or hobby

## UX Rule

Professional Overview = career summary.  
About Me = human story.

Do not duplicate content between them.

---

# 10. Skills & Technologies

## Purpose

Allow recruiters and technical visitors to understand capabilities quickly.

## Recommended Layout

Use categorized Bento cards.

```text
┌────────────────────┬────────────────────┬────────────────────┐
│ Frontend           │ Backend            │ Databases          │
│ React              │ Node.js            │ PostgreSQL         │
│ Next.js            │ Spring Boot        │ MySQL              │
│ TypeScript         │ .NET               │ MongoDB            │
├────────────────────┼────────────────────┼────────────────────┤
│ DevOps             │ Design             │ Tools              │
│ Docker             │ Figma              │ Git                │
│ CI/CD              │ Prototyping        │ Jira               │
└────────────────────┴────────────────────┴────────────────────┘
```

## Categories

Adapt based on profession.

Possible categories:

- Frontend
- Backend
- Mobile
- Cloud
- Databases
- DevOps
- UI/UX
- Product
- Testing
- Collaboration Tools

## Skill Presentation

Preferred:

- Skill name
- Recognizable icon
- Category
- Optional proficiency context

Avoid arbitrary percentage bars such as:

```text
React 92%
Java 88%
```

unless the percentages have a meaningful measurement system.

Better:

```text
Primary
Advanced
Working Knowledge
```

Or simply show technologies without self-rating.

---

# 11. Work Experience

## Purpose

Demonstrate professional credibility, responsibilities, progression, and impact.

## Recommended Layout

Use a clean timeline or stacked experience cards.

### Desktop

```text
2025 — Present     Company Name
                   Senior Software Engineer

                   Short role description

                   • Achievement or measurable impact
                   • Achievement or measurable impact
                   • Key responsibility

                   Tech: React · Java · PostgreSQL
```

Alternative card:

```text
┌─────────────────────────────────────────────────────────────┐
│ Senior Software Engineer                     2025 — Present │
│ Company Name                                                │
│                                                             │
│ Role summary                                                │
│                                                             │
│ Key Impact                                                  │
│ • ...                                                       │
│ • ...                                                       │
│                                                             │
│ React  Spring Boot  PostgreSQL  Docker                      │
└─────────────────────────────────────────────────────────────┘
```

## Required Fields

Each experience item should contain:

- Job title
- Organization
- Employment dates
- Location or work arrangement if relevant
- Short role description
- 2–4 high-value accomplishments
- Relevant technologies or capabilities

## UX Principle

Prioritize impact over task lists.

Weak:

```text
Responsible for building APIs.
```

Better:

```text
Designed and delivered REST APIs supporting high-volume transaction workflows.
```

Use measurable outcomes when available.

---

# 12. Featured Projects

## Purpose

Convert claims into visual proof.

## Project Grid

Recommended:

- 1 large featured project
- 2–4 secondary projects

Example Bento arrangement:

```text
┌───────────────────────────────────┬─────────────────────────┐
│                                   │ Project 02              │
│                                   │                         │
│ Featured Project 01               ├─────────────────────────┤
│                                   │ Project 03              │
│                                   │                         │
└───────────────────────────────────┴─────────────────────────┘
```

## Project Card Content

Each card should include:

- Project title
- Project category
- One-sentence outcome
- Short description
- Technology tags
- Screenshot or visual
- Live site link if available
- GitHub link if available
- Case Study CTA if available

## Project Detail Page

Recommended structure:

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
Links
```

## Hover Interaction

Desktop:

- Image scale: 1.02–1.04
- Card lift: 2–4px
- Arrow or CTA moves slightly
- Border becomes more visible

Keep animation subtle.

---

# 13. Education & Certifications

## Layout

Use compact cards or timeline.

```text
┌─────────────────────────────────────┐
│ Degree                              │
│ University                          │
│ 2020 — 2024                         │
│ Relevant concentration / honors     │
└─────────────────────────────────────┘
```

Certification card:

```text
[Icon]
Certification Name
Issuer
Issued: 2026
[View Credential →]
```

## Prioritization

If professional experience is strong, this section should appear below Projects.

For early-career professionals, Education may appear earlier.

---

# 14. Achievements

## Purpose

Highlight differentiators that may be lost inside experience descriptions.

Possible items:

- Awards
- Professional recognition
- Promotions
- Certifications
- Speaking engagements
- Hackathon wins
- Open-source contributions
- Mentoring
- Leadership
- Publications
- Major performance milestones

## Layout

Recommended Bento Grid:

```text
┌──────────────────────┬──────────────────────┐
│ Achievement          │ Achievement          │
├──────────────────────┼──────────────────────┤
│ Achievement          │ Achievement          │
└──────────────────────┴──────────────────────┘
```

Cards should use concise descriptions.

---

# 15. Contact Section

## Purpose

Make the final conversion action easy.

## Recommended Layout

Large CTA panel:

```text
┌────────────────────────────────────────────────────────────┐
│ Have a project, opportunity, or idea?                     │
│ Let's build something meaningful.                         │
│                                                          │
│ [Send an Email]      [LinkedIn]                           │
└────────────────────────────────────────────────────────────┘
```

Optional supporting content:

- Email
- Location
- Availability
- Response expectation
- Contact form

## Contact Form

Recommended fields:

- Name
- Email
- Message

Optional:

- Company
- Project Type

Avoid long forms.

## Validation

Use:

- Inline validation
- Accessible error messages
- Clear success state

Example:

```text
Message sent successfully.
I'll get back to you soon.
```

---

# 16. Social & Professional Links

Recommended platforms:

- LinkedIn
- GitHub
- Behance
- Dribbble
- Medium
- Dev.to
- X / Twitter
- Personal blog
- Email

Only show platforms actively used or professionally relevant.

Use:

- Icon
- Accessible text label
- Hover state
- External-link indication where appropriate

---

# 17. Footer

Recommended structure:

```text
[Name / Monogram]

Designed and built by [Name]

LinkedIn · GitHub · Email

© 2026 [Name]. All rights reserved.
```

Optional:

```text
Built with Next.js · TypeScript
```

Keep footer minimal.

---

# 18. Bento Grid Design System

## Principles

Bento Grid elements should:

- Organize related information
- Create visual rhythm
- Allow varying levels of emphasis
- Reduce the need for repetitive sections
- Adapt smoothly across screen sizes

## Recommended Card Sizes

Desktop examples:

- 2 × 2 primary card
- 2 × 1 horizontal card
- 1 × 1 metric card
- 1 × 2 vertical card

Use CSS Grid rather than fixed pixel layouts.

Example:

```css
.bento-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
}
```

Cards may span:

```text
Large: 8 columns
Medium: 6 columns
Small: 4 columns
```

Tablet:

```text
6 / 4 / 2-column combinations
```

Mobile:

```text
Single-column stack
```

---

# 19. UI Component Library

Recommended reusable components:

```text
<AppShell />
<Navbar />
<SectionHeader />
<Hero />
<ProfessionalOverview />
<BentoGrid />
<BentoCard />
<MetricCard />
<SkillCard />
<SkillTag />
<ExperienceCard />
<Timeline />
<ProjectCard />
<ProjectPreview />
<CertificationCard />
<AchievementCard />
<CTAButton />
<IconButton />
<SocialLink />
<ContactForm />
<Footer />
```

Additional utility components:

```text
<Badge />
<StatusBadge />
<Tag />
<Divider />
<ExternalLink />
<ScrollProgress />
<BackToTop />
```

---

# 20. Typography

## Recommended Typeface Direction

Use a modern sans-serif.

Strong options:

- Inter
- Geist
- Manrope
- Plus Jakarta Sans
- DM Sans
- IBM Plex Sans
- Sora

Recommended combination:

```text
Headings: Geist / Manrope
Body: Inter / Geist
Code or technical labels: JetBrains Mono
```

Avoid using more than 2–3 font families.

## Type Scale

Desktop:

| Element | Size | Line Height |
|---|---:|---:|
| Hero Display | 64–80px | 1.0–1.1 |
| H1 | 56–64px | 1.05 |
| H2 | 40–48px | 1.1 |
| H3 | 28–32px | 1.2 |
| H4 | 20–24px | 1.3 |
| Body Large | 18–20px | 1.6 |
| Body | 16–18px | 1.6 |
| Small | 14px | 1.5 |
| Label | 12–14px | 1.4 |

Mobile:

```text
Hero: 40–48px
H1: 40px
H2: 32px
H3: 24px
Body: 16px
```

## Font Weights

Recommended:

```text
400 — body
500 — labels
600 — card titles
700 — major headings
```

Avoid excessive use of bold text.

---

# 21. Color Direction

## Recommended Visual Direction

Use a restrained neutral base with one primary accent.

### Light Theme

```text
Background:
#F7F8FA

Primary Surface:
#FFFFFF

Secondary Surface:
#F1F3F5

Primary Text:
#111318

Secondary Text:
#5D6470

Border:
#E4E7EC
```

Accent options:

### Blue

```text
#2563EB
```

### Indigo

```text
#4F46E5
```

### Violet

```text
#7C3AED
```

### Emerald

```text
#059669
```

Choose one primary accent.

## Dark Theme

```text
Background:
#0B0D10

Primary Surface:
#111419

Secondary Surface:
#171B21

Primary Text:
#F5F7FA

Secondary Text:
#A5ADBA

Border:
#242A32
```

Accent colors should meet WCAG contrast requirements.

## Gradient Usage

Use gradients sparingly.

Good uses:

- Hero background glow
- Featured project background
- Hover effect
- Decorative orb

Avoid large saturated gradients behind text.

---

# 22. Spacing System

Use an 8-point spacing system.

```text
4px   — micro
8px   — XS
12px  — compact
16px  — S
24px  — M
32px  — L
48px  — XL
64px  — 2XL
80px  — 3XL
96px  — 4XL
128px — section
```

Recommended card padding:

```text
Desktop: 28–40px
Mobile: 20–24px
```

---

# 23. Border Radius

Recommended:

```text
Buttons: 10–14px
Input fields: 10–12px
Small cards: 16px
Large Bento cards: 20–28px
Pill tags: 999px
```

Avoid making every component extremely rounded.

---

# 24. Shadows

Use minimal shadows.

Default card:

```css
box-shadow:
  0 1px 2px rgba(0,0,0,.04),
  0 8px 30px rgba(0,0,0,.04);
```

Use borders as the primary card separator.

Avoid heavy floating-card shadows.

---

# 25. Buttons

## Primary Button

Characteristics:

- Solid accent background
- High contrast label
- 44–48px minimum height
- Medium font weight
- Icon optional

Example:

```text
[ View Projects → ]
```

## Secondary Button

Use:

- Transparent background
- Visible border
- Neutral text

## Tertiary CTA

Text-only:

```text
View Experience →
```

## Interaction States

Support:

- Default
- Hover
- Focus
- Active
- Disabled
- Loading

---

# 26. Cards

Every card should have a purpose.

Recommended card anatomy:

```text
Optional icon / visual
Label
Title
Description
Metadata
Action
```

Avoid unnecessary cards around simple text.

Use flat sections when grouping is not required.

---

# 27. Icons

Recommended icon libraries:

- Lucide
- Phosphor
- Heroicons

Icon style should be consistent.

Recommended icon sizes:

```text
16px — inline
20px — controls
24px — cards
32px+ — feature icons
```

Do not mix filled, outlined, and hand-drawn icon styles.

---

# 28. Imagery

Use:

- Authentic professional photography
- Real project screenshots
- Device mockups only where useful
- Custom illustration where relevant
- Architecture or flow diagrams for technical projects

Avoid:

- Generic office stock photos
- Random coding images
- Decorative imagery without contextual value

---

# 29. Motion & Animation

## Motion Philosophy

Animation should support comprehension, not entertainment.

## Recommended Motion

### Section Reveal

```text
Opacity: 0 → 1
Translate Y: 16px → 0
Duration: 400–600ms
```

### Card Hover

```text
Translate Y: 0 → -3px
Scale: 1 → 1.01
Duration: 180–240ms
```

### Image Hover

```text
Scale: 1 → 1.03
Duration: 300–450ms
```

### Button Arrow

```text
Translate X: 0 → 4px
```

### Navigation

Use smooth transitions for:

- Background
- Border
- Blur
- Active state

## Reduced Motion

Support:

```css
@media (prefers-reduced-motion: reduce) {
  /* Disable or minimize non-essential animation */
}
```

---

# 30. Scroll Experience

Recommended:

- Native or subtle smooth scrolling
- Section anchor navigation
- Optional scroll progress
- Sticky navigation
- Optional back-to-top control

Avoid:

- Scroll hijacking
- Excessive parallax
- Long forced animation sequences
- Delayed content access

---

# 31. Responsive Design

## Breakpoint Direction

Suggested breakpoints:

```text
Mobile: < 640px
Tablet: 640–1023px
Desktop: 1024–1439px
Large Desktop: ≥ 1440px
```

## Desktop

- 12-column grid
- Hero in 2 columns
- Multi-column Bento Grid
- Full navigation
- Larger typography

## Tablet

- Reduce column complexity
- Hero can remain 2 columns where space allows
- 2-column Bento cards
- Experience layouts should simplify

## Mobile

- Single-column structure
- Hero content first, visual second
- Bento Grid becomes stacked cards
- Reduce oversized decorative graphics
- Navigation becomes menu
- Buttons may become full-width
- Maintain 20–24px side padding

## Mobile Content Priority

Order:

1. Identity
2. Role
3. Value proposition
4. CTA
5. Professional Overview
6. Projects
7. Experience
8. Skills
9. Supporting information

---

# 32. Accessibility

Target:

**WCAG 2.2 AA**

Requirements:

- Semantic HTML
- Correct heading hierarchy
- Minimum body text size of 16px
- Keyboard navigation
- Visible focus states
- ARIA labels where needed
- Alternative text for meaningful images
- Decorative images ignored by assistive technology
- Accessible forms
- Sufficient color contrast
- Reduced-motion support
- Avoid conveying meaning through color alone

Recommended focus style:

```css
outline: 2px solid var(--accent);
outline-offset: 3px;
```

---

# 33. Content Design Guidelines

## Writing Style

Use:

- Short paragraphs
- Action-oriented language
- Specific accomplishments
- Clear professional terminology
- Measurable impact

Avoid:

- Long autobiographical paragraphs
- Buzzword-heavy descriptions
- Generic statements such as:
  - "Hardworking"
  - "Passionate"
  - "Team player"

Instead demonstrate these traits through experience and achievements.

---

# 34. Professional Overview Content Template

Recommended reusable format:

```text
I am a [role] with [experience level] specializing in [primary areas].

My experience includes [key technologies / disciplines / industries], with a
strong focus on [primary professional value].

I have contributed to [type of products / systems / organizations], working
across [relevant responsibilities].

My approach combines [strength 1], [strength 2], and [strength 3] to create
solutions that are scalable, maintainable, and user-centered.
```

Use real facts when replacing placeholders.

---

# 35. Project Card Content Template

```text
Project Name

Category / Role

One sentence describing the main problem or outcome.

Technology:
React · Next.js · PostgreSQL

[View Case Study →]
```

---

# 36. Experience Card Content Template

```text
Role
Company
Start Date — End Date

Short summary describing the role and scope.

Key Impact:
• Achievement
• Achievement
• Achievement

Technologies:
Technology · Technology · Technology
```

---

# 37. Interaction Design

## Hover

Desktop only where applicable.

Use hover to communicate interactivity through:

- Slight border change
- Small movement
- Icon animation
- Background tint

Never require hover to reveal essential information.

## Click/Tap Feedback

Provide immediate response.

Example:

```text
Button press:
scale(0.98)
```

Use sparingly.

---

# 38. Theme Support

Optional but recommended:

- Light theme
- Dark theme
- System preference

Theme selector:

```text
System / Light / Dark
```

Persist theme preference locally.

Dark mode should be intentionally designed rather than simply color-inverted.

---

# 39. Suggested Homepage Wireframe

```text
┌────────────────────────────────────────────────────────────┐
│ NAVIGATION                                                 │
├────────────────────────────────────────────────────────────┤
│                                                            │
│ HERO                                                       │
│ Name + Role + Value Proposition + CTA + Visual             │
│                                                            │
├────────────────────────────────────────────────────────────┤
│ PROFESSIONAL OVERVIEW                                      │
│ Large Bento Summary + Metrics + Focus                      │
├────────────────────────────────────────────────────────────┤
│ ABOUT ME                                                   │
│ Portrait + Narrative                                       │
├────────────────────────────────────────────────────────────┤
│ SKILLS & TECHNOLOGIES                                      │
│ Bento Skill Categories                                     │
├────────────────────────────────────────────────────────────┤
│ WORK EXPERIENCE                                            │
│ Timeline / Experience Cards                                │
├────────────────────────────────────────────────────────────┤
│ FEATURED PROJECTS                                          │
│ Large Project + Supporting Projects                        │
├────────────────────────────────────────────────────────────┤
│ EDUCATION & CERTIFICATIONS                                 │
│ Cards / Timeline                                           │
├────────────────────────────────────────────────────────────┤
│ ACHIEVEMENTS                                               │
│ Bento Cards                                                │
├────────────────────────────────────────────────────────────┤
│ CONTACT                                                    │
│ Large CTA Panel                                            │
├────────────────────────────────────────────────────────────┤
│ FOOTER                                                     │
└────────────────────────────────────────────────────────────┘
```

---

# 40. Suggested Desktop Composition

```text
NAV
──────────────────────────────────────────────────────────────

HERO
┌──────────────────────────────────┬───────────────────────────┐
│ Intro                            │ Portrait / Visual         │
│ Large heading                    │                           │
│ Supporting copy                  │                           │
│ CTA CTA                          │                           │
└──────────────────────────────────┴───────────────────────────┘

PROFESSIONAL OVERVIEW
┌──────────────────────────────────┬─────────────┬─────────────┐
│ Overview                         │ Years       │ Projects    │
│                                  ├─────────────┴─────────────┤
│                                  │ Current Focus             │
└──────────────────────────────────┴───────────────────────────┘

ABOUT
┌────────────────────────┬─────────────────────────────────────┐
│ Image                  │ Narrative                           │
└────────────────────────┴─────────────────────────────────────┘

SKILLS
┌───────────────────┬───────────────────┬───────────────────────┐
│ Frontend          │ Backend           │ Database              │
├───────────────────┼───────────────────┼───────────────────────┤
│ Cloud / DevOps    │ Design / UX       │ Tools                 │
└───────────────────┴───────────────────┴───────────────────────┘

EXPERIENCE
──────────────────────────────────────────────────────────────
2026      Experience Card
2025      Experience Card
2024      Experience Card

PROJECTS
┌───────────────────────────────────┬──────────────────────────┐
│ Featured Project                  │ Project                  │
│                                   ├──────────────────────────┤
│                                   │ Project                  │
└───────────────────────────────────┴──────────────────────────┘

EDUCATION + CERTIFICATIONS

ACHIEVEMENTS

CONTACT CTA

FOOTER
```

---

# 41. Recommended Visual Hierarchy

Each section should follow:

```text
Eyebrow
↓
Section Title
↓
Short Context
↓
Primary Content
↓
Optional CTA
```

Example:

```text
EXPERIENCE

Where I've contributed

A selection of roles where I helped build and improve digital products.

[Experience cards]
```

---

# 42. Performance Considerations

Target strong Core Web Vitals.

Recommendations:

- Optimize hero images
- Use modern image formats
- Lazy-load below-the-fold media
- Avoid heavy animation libraries when CSS is enough
- Prefer server-rendered or statically generated content where appropriate
- Minimize JavaScript for decorative interactions
- Preload only critical fonts
- Use `font-display: swap`
- Avoid layout shifts

---

# 43. SEO Requirements

Recommended metadata:

```text
<title>[Name] — [Professional Role]</title>

<meta
  name="description"
  content="[Name] is a [role] specializing in [skills / professional focus]."
/>
```

Add:

- Open Graph metadata
- Social preview image
- Canonical URL
- Structured data
- Accessible page titles

Optional schema:

```text
Person
WebSite
CreativeWork
```

---

# 44. Recommended Design Tokens

```css
:root {
  --bg: #f7f8fa;
  --surface: #ffffff;
  --surface-muted: #f1f3f5;

  --text-primary: #111318;
  --text-secondary: #5d6470;

  --border: #e4e7ec;

  --accent: #2563eb;
  --accent-hover: #1d4ed8;

  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 24px;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --space-24: 96px;
  --space-32: 128px;
}
```

---

# 45. Suggested Component States

All interactive components should define:

```text
Default
Hover
Focus
Active
Disabled
Loading
Error
Success
```

For forms:

```text
Empty
Filled
Focused
Invalid
Valid
Disabled
```

---

# 46. Empty / Missing Content Strategy

The portfolio must still feel complete if some content types are unavailable.

Examples:

If no certifications:

- Remove the subsection.
- Do not display empty cards.

If only two projects:

- Use larger project cards.
- Do not create placeholder projects.

If no professional photo:

- Use a monogram or abstract branded visual.

Never publish fake portfolio content to make the layout appear full.

---

# 47. Developer Implementation Priorities

## Phase 1 — Foundation

- Set up Next.js / React application
- Create global tokens
- Configure typography
- Create page grid
- Add responsive container
- Create navigation

## Phase 2 — Core Portfolio

- Hero
- Professional Overview
- About
- Skills
- Experience
- Projects

## Phase 3 — Supporting Content

- Education
- Certifications
- Achievements
- Contact
- Footer

## Phase 4 — Interaction

- Scroll behavior
- Section reveal
- Card hover
- Navigation states
- Theme switching

## Phase 5 — Quality

- Accessibility
- Performance
- SEO
- Cross-browser testing
- Mobile polish

---

# 48. Recommended Content Data Structure

A frontend developer should separate portfolio content from presentation.

Example:

```ts
interface ProfessionalOverview {
  summary: string;
  currentFocus: string;
  strengths: string[];
  metrics: {
    label: string;
    value: string;
  }[];
}
```

```ts
interface Experience {
  company: string;
  role: string;
  startDate: string;
  endDate?: string;
  location?: string;
  summary: string;
  achievements: string[];
  technologies: string[];
}
```

```ts
interface Project {
  title: string;
  slug: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  repositoryUrl?: string;
  caseStudyUrl?: string;
  featured?: boolean;
}
```

This makes future portfolio updates much easier.

---

# 49. Final Recommended Design Direction

The strongest visual direction for this portfolio is:

**Modern Editorial Minimalism + Professional Bento Grid**

Key characteristics:

- Neutral background
- Strong black/white contrast
- One professional accent color
- Large typography
- Minimal navigation
- Spacious layout
- Bento Grid for professional data
- Large project visuals
- Subtle border system
- Soft background gradients
- Controlled micro-interactions
- High-quality project imagery
- Clear CTA hierarchy

The result should look contemporary without being trend-dependent.

---

# 50. Final UX Principles

The implementation should follow these rules:

1. **Professional information comes before decoration.**
2. **The visitor should understand the profile within seconds.**
3. **Professional Overview must communicate value, not just biography.**
4. **Projects should provide proof of ability.**
5. **Experience should communicate impact rather than responsibilities alone.**
6. **Bento Grid should organize information, not exist only for visual style.**
7. **Whitespace should be treated as an intentional design element.**
8. **Animations should be subtle and purposeful.**
9. **Every important interaction must work on touch devices.**
10. **Accessibility is part of the design, not a final add-on.**
11. **The page must remain visually strong without excessive effects.**
12. **Contact and professional links should always be easy to find.**

---

# 51. Definition of Done

The portfolio UI/UX can be considered complete when:

- [ ] Hero clearly communicates identity and role.
- [ ] Professional Overview provides a strong career snapshot.
- [ ] About section adds personal-professional context.
- [ ] Skills are grouped logically.
- [ ] Experience communicates responsibility and impact.
- [ ] Projects demonstrate real work.
- [ ] Education and certifications are easy to scan.
- [ ] Achievements highlight differentiators.
- [ ] Contact CTA is prominent.
- [ ] Social links are accessible.
- [ ] Navigation is responsive.
- [ ] Bento layouts adapt correctly on mobile.
- [ ] Typography maintains clear hierarchy.
- [ ] Spacing is consistent.
- [ ] Animations respect reduced-motion preferences.
- [ ] Color contrast meets WCAG AA.
- [ ] All content is keyboard accessible.
- [ ] Page performs well on mobile networks.
- [ ] Metadata and SEO basics are implemented.
- [ ] No placeholder or invented professional data remains in production.

---

## Final Design Summary

The portfolio should feel like a combination of:

- A professional profile
- A modern product website
- A visual résumé
- A project showcase
- A personal professional brand

The **Professional Overview** acts as the central summary layer, while **Experience**, **Projects**, **Skills**, and **Achievements** provide supporting evidence.

The overall experience should be calm, deliberate, high-quality, and easy to navigate—allowing recruiters, hiring managers, clients, and collaborators to quickly understand both professional capability and personality.
