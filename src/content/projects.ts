import type { Project } from "@/types/portfolio";
import { assertValidProjects } from "@/lib/validation";

export const projects: readonly Project[] = [
  {
    title: "Professional Portfolio System",
    slug: "professional-portfolio-system",
    category: "Web Application",
    description:
      "A content-first portfolio architecture built with reusable server-rendered sections, clean routes, and an accessible responsive design system.",
    outcome:
      "A production-ready foundation that can receive verified career content without rewriting presentation components.",
    image: {
      src: "/images/projects/portfolio-system.svg",
      alt: "Editorial portfolio interface showing a navigation bar, professional overview cards, and project layout",
      width: 1600,
      height: 1000,
    },
    technologies: ["Next.js", "React", "TypeScript", "CSS Modules"],
    featured: true,
    seo: {
      title: "Professional Portfolio System",
      description:
        "Case study for a fast, accessible, content-first professional portfolio built with Next.js.",
    },
    details: {
      problem:
        "Professional information needed a clear, maintainable presentation that could scale beyond a résumé-style page.",
      context:
        "The implementation follows an approved editorial and Bento-driven UI/UX specification.",
      role:
        "Architecture, component implementation, accessibility, responsive behavior, and production validation.",
      goals: [
        "Keep professional content separate from presentation.",
        "Use Server Components by default.",
        "Provide accessible and responsive interaction patterns.",
      ],
      process:
        "The system was built incrementally from design tokens and primitives through layouts, sections, routes, metadata, and quality safeguards.",
      architecture:
        "The App Router composes server-rendered sections from typed local content, with browser behavior isolated to small navigation and form boundaries.",
      implementation:
        "Reusable CSS Module components consume global design tokens, while static project routes and metadata are generated from the same project source.",
      challenges: [
        "Keeping the preview useful without inventing personal career claims.",
        "Maintaining strong responsive compositions as optional datasets appear or disappear.",
      ],
      solution:
        "A typed App Router application with reusable content-driven sections, CSS Modules, clean project routes, and minimal client JavaScript.",
      results: [
        "Static production rendering for public routes.",
        "Strict TypeScript, lint, and production build validation.",
        "Content models ready for verified career information.",
      ],
      lessonsLearned: [
        "Content validation and empty-state omission belong in the architecture from the beginning.",
        "Small semantic primitives preserve consistency without requiring a general UI framework.",
      ],
    },
  },
];

assertValidProjects(projects);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
