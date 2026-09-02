import type { About, Profile, ProfessionalOverview } from "@/types/portfolio";

export const profile: Profile = {
  name: "Ryan Joseph L. Alegre",
  role: "Advanced App Engineering Specialist",
  headline: "Building scalable enterprise applications from architecture to delivery.",
  summary:
    "Full-stack software engineer experienced in enterprise application development, system integration, application modernization, and cloud-native delivery. I turn business requirements into maintainable solutions that improve performance, efficiency, and user experience.",
  email: "ryanjosephlarios@gmail.com",
  phone: "+63 908 674 5789",
  location: "Blk 27 Lot 53, Birmingham Village, Pulo, Cabuyao, Laguna, Philippines",
  image: {
    src: "/images/profile/ryan-joseph-alegre-square.png",
    alt: "Portrait of Ryan Joseph L. Alegre",
    width: 1418,
    height: 1418,
  },
};

export const professionalOverview: ProfessionalOverview = {
  summary:
    "Advanced App Engineering Specialist with experience designing, developing, and optimizing scalable enterprise applications and digital solutions. My background spans full-stack development, system integration, cloud technologies, application modernization, and agile delivery.",
  currentFocus:
    "Delivering dependable enterprise solutions with Spring Boot microservices, container platforms, and modern web technologies while supporting team growth through knowledge sharing.",
  strengths: [
    "Enterprise application architecture",
    "Full-stack product delivery",
    "Cloud-native microservices",
    "Cross-functional collaboration",
  ],
  metrics: [
    { label: "Professional roles", value: "4" },
    { label: "Career started", value: "2021" },
  ],
};

export const about: About = {
  narrative: [
    "I am a software engineer from Cabuyao, Laguna, with a Bachelor of Science in Information Technology focused on web development. Since 2021, I have progressed through organizational web design, full-stack development, mid-level software engineering, and advanced application engineering roles.",
    "I contribute throughout the project lifecycle—from planning and system design through implementation and client delivery. My approach combines clean architecture, practical engineering standards, close collaboration with product owners and cross-functional teams, and knowledge sharing with junior engineers.",
  ],
  values: [
    { title: "Quality", description: "Build maintainable solutions using clean architecture and sound coding practices." },
    { title: "Collaboration", description: "Keep technical decisions aligned with product owners, clients, and delivery teams." },
    { title: "Ownership", description: "Contribute across the full lifecycle, from planning to dependable production delivery." },
    { title: "Growth", description: "Share knowledge, support junior engineers, and continuously improve how teams deliver." },
  ],
};
