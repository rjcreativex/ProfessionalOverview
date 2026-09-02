import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: readonly SkillCategory[] = [
  {
    id: "frontend-foundation",
    title: "Frontend Foundation",
    skills: [
      { name: "Next.js", level: "primary" },
      { name: "React", level: "primary" },
      { name: "TypeScript", level: "primary" },
    ],
  },
  {
    id: "design-system",
    title: "Design System",
    skills: [
      { name: "CSS Modules", level: "primary" },
      { name: "Design Tokens", level: "primary" },
      { name: "Responsive CSS Grid", level: "advanced" },
    ],
  },
  {
    id: "quality",
    title: "Quality & Delivery",
    skills: [
      { name: "WCAG 2.2", level: "advanced" },
      { name: "Core Web Vitals", level: "advanced" },
      { name: "Semantic HTML", level: "primary" },
    ],
  },
];
