import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: readonly SkillCategory[] = [
  {
    id: "backend-enterprise",
    title: "Backend & Enterprise",
    skills: [
      { name: "Java", level: "primary" },
      { name: "Spring Framework / Spring Boot", level: "primary" },
      { name: "Microservices", level: "primary" },
      { name: "C# / .NET", level: "advanced" },
      { name: "PHP / Laravel", level: "advanced" },
      { name: "RabbitMQ", level: "working" },
    ],
  },
  {
    id: "frontend-web",
    title: "Frontend & Web",
    skills: [
      { name: "React.js", level: "primary" },
      { name: "Node.js", level: "advanced" },
      { name: "WordPress", level: "advanced" },
      { name: "JavaScript / AJAX / jQuery", level: "advanced" },
      { name: "HTML / CSS", level: "primary" },
    ],
  },
  {
    id: "cloud-delivery",
    title: "Cloud & Delivery",
    skills: [
      { name: "Docker", level: "primary" },
      { name: "Kubernetes", level: "primary" },
      { name: "GitLab", level: "advanced" },
      { name: "Jenkins", level: "advanced" },
      { name: "Agile Delivery", level: "advanced" },
    ],
  },
  {
    id: "data-architecture",
    title: "Data & Architecture",
    skills: [
      { name: "Software Architecture", level: "primary" },
      { name: "Clean Architecture", level: "primary" },
      { name: "System Integration", level: "advanced" },
      { name: "PostgreSQL", level: "advanced" },
      { name: "MySQL", level: "advanced" },
    ],
  },
];
