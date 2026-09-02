import type { Experience } from "@/types/portfolio";

export const experiences: readonly Experience[] = [
  {
    id: "accenture-advanced-app-engineering-specialist",
    company: "Accenture",
    role: "Advanced App Engineering Specialist",
    startDate: "2026-05",
    summary:
      "Design and deliver scalable enterprise applications and digital solutions across full project lifecycles, from planning and architecture through implementation and client delivery.",
    achievements: [
      "Build and support enterprise solutions using Spring Boot microservices, Docker, Kubernetes, and React.js.",
      "Apply clean architecture and coding best practices while aligning technical work with product owners and cross-functional teams.",
      "Support junior engineers through mentoring and knowledge sharing to improve delivery quality and reliability.",
    ],
    technologies: ["Java", "Spring Boot", "Microservices", "React.js", "Docker", "Kubernetes"],
  },
  {
    id: "opsolutions-software-engineer",
    company: "OPSolutions PH",
    role: "Software Engineer / Mid Level",
    startDate: "2024-05",
    endDate: "2026-04",
    summary:
      "Contributed to end-to-end project delivery, including planning, system design, implementation, and maintenance of scalable enterprise applications.",
    achievements: [
      "Developed Spring Boot microservices and React.js applications supported by Docker, Kubernetes, and RabbitMQ.",
      "Promoted clean architecture and engineering best practices across the codebase.",
      "Collaborated with product owners and cross-functional teams and shared knowledge with junior engineers.",
    ],
    technologies: ["Java", "Spring Boot", "Microservices", "React.js", "RabbitMQ", "Docker", "Kubernetes"],
  },
  {
    id: "ibiden-full-stack-developer",
    company: "IBIDEN Philippines",
    role: "Full Stack Developer",
    startDate: "2021-12",
    endDate: "2024-05",
    summary:
      "Developed and maintained end-to-end web application systems, taking projects from prototype through production deployment and supporting Japan-based digital transformation initiatives.",
    achievements: [
      "Built backend functionality with Java, Spring Boot, PHP, Laravel, PostgreSQL, and MySQL.",
      "Turned UI/UX prototypes into responsive, production-ready interfaces in collaboration with designers and clients.",
      "Improved application functionality, performance, scalability, cross-browser compatibility, and visual consistency.",
    ],
    technologies: ["Java", "Spring Boot", "PHP", "Laravel", "WordPress", "React.js", "PostgreSQL", "MySQL", "AJAX", "jQuery", "HTML", "CSS"],
  },
  {
    id: "gardenia-organizational-development",
    company: "Gardenia Philippines",
    role: "Organizational Development — Web Design Focus",
    startDate: "2021-06",
    endDate: "2021-11",
    summary:
      "Supported organizational development goals by designing, developing, and optimizing digital experiences for internal and external audiences.",
    achievements: [
      "Created web experiences that communicated the organization’s mission, values, and strategic initiatives.",
      "Applied modern web design practices to support employee engagement and organizational effectiveness.",
    ],
    technologies: ["Web Design", "HTML", "CSS"],
  },
];
