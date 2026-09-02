import type { About, Profile, ProfessionalOverview } from "@/types/portfolio";

// Public identity is intentionally null until verified profile data is supplied.
export const profile: Profile | null = null;

// Truthful implementation-preview content keeps the approved layouts visible
// until verified personal career content replaces it.
export const professionalOverview: ProfessionalOverview = {
  summary:
    "This content-ready portfolio system is built to present a professional identity, career evidence, and selected work with clarity. Its architecture separates verified content from presentation so future updates remain straightforward.",
  currentFocus:
    "Preparing the portfolio for verified career content while preserving accessibility, responsive behavior, and fast static delivery.",
  strengths: [
    "Server-rendered architecture",
    "Accessible interaction design",
    "Responsive content systems",
    "Maintainable TypeScript models",
  ],
  metrics: [
    { label: "Accessibility target", value: "AA" },
    { label: "Desktop grid", value: "12" },
  ],
};

export const about: About = {
  narrative: [
    "This visible preview demonstrates how the About section will balance a personal story with professional context.",
    "The final narrative can describe background, motivation, work philosophy, and collaboration style without repeating the career positioning in the Professional Overview.",
  ],
  values: [
    { title: "Clarity", description: "Make important professional information easy to scan." },
    { title: "Craft", description: "Balance visual polish with accessibility and performance." },
    { title: "Collaboration", description: "Present the working approach in concrete, human terms." },
    { title: "Growth", description: "Keep the content model ready for an evolving career." },
  ],
};
