import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa6";
import { HiOutlineArrowsRightLeft, HiOutlineBuildingOffice2, HiOutlineCubeTransparent, HiOutlineSquares2X2 } from "react-icons/hi2";
import { SiCss, SiDocker, SiDotnet, SiGitlab, SiHtml5, SiJavascript, SiJenkins, SiJquery, SiKubernetes, SiLaravel, SiMysql, SiNextdotjs, SiNodedotjs, SiPhp, SiPostgresql, SiRabbitmq, SiReact, SiSpring, SiTypescript, SiWordpress } from "react-icons/si";

type Brand = { icon: IconType; color: string };

const brands: Record<string, Brand> = {
  "Agile Delivery": { icon: HiOutlineSquares2X2, color: "#7c3aed" }, AJAX: { icon: SiJavascript, color: "#f7df1e" },
  "C# / .NET": { icon: SiDotnet, color: "#512bd4" }, "Clean Architecture": { icon: HiOutlineBuildingOffice2, color: "#7c3aed" },
  CSS: { icon: SiCss, color: "#663399" }, Docker: { icon: SiDocker, color: "#2496ed" }, GitLab: { icon: SiGitlab, color: "#fc6d26" },
  HTML: { icon: SiHtml5, color: "#e34f26" }, "HTML / CSS": { icon: SiHtml5, color: "#e34f26" }, Java: { icon: FaJava, color: "#ed8b00" },
  JavaScript: { icon: SiJavascript, color: "#f7df1e" }, "JavaScript / AJAX / jQuery": { icon: SiJavascript, color: "#f7df1e" },
  Jenkins: { icon: SiJenkins, color: "#d24939" }, jQuery: { icon: SiJquery, color: "#0769ad" }, Kubernetes: { icon: SiKubernetes, color: "#326ce5" },
  Laravel: { icon: SiLaravel, color: "#ff2d20" }, Microservices: { icon: HiOutlineCubeTransparent, color: "#8b5cf6" }, MySQL: { icon: SiMysql, color: "#4479a1" },
  "Next.js": { icon: SiNextdotjs, color: "#111111" }, "Node.js": { icon: SiNodedotjs, color: "#5fa04e" }, PHP: { icon: SiPhp, color: "#777bb4" },
  "PHP / Laravel": { icon: SiLaravel, color: "#ff2d20" }, PostgreSQL: { icon: SiPostgresql, color: "#4169e1" }, RabbitMQ: { icon: SiRabbitmq, color: "#ff6600" },
  React: { icon: SiReact, color: "#149eca" }, "React.js": { icon: SiReact, color: "#149eca" }, "Software Architecture": { icon: HiOutlineBuildingOffice2, color: "#7c3aed" },
  Spring: { icon: SiSpring, color: "#6db33f" }, "Spring Boot": { icon: SiSpring, color: "#6db33f" }, "Spring Framework / Spring Boot": { icon: SiSpring, color: "#6db33f" },
  "System Integration": { icon: HiOutlineArrowsRightLeft, color: "#0ea5e9" }, TypeScript: { icon: SiTypescript, color: "#3178c6" },
  "Web Design": { icon: SiCss, color: "#663399" }, WordPress: { icon: SiWordpress, color: "#21759b" },
};

const fallback: Brand = { icon: HiOutlineCubeTransparent, color: "#7c3aed" };

export function getTechnologyBrand(name: string): Brand { return brands[name] ?? fallback; }

export function TechnologyBrandIcon({ name, className }: { name: string; className?: string }) {
  const brand = getTechnologyBrand(name);
  const Icon = brand.icon;
  return <Icon className={className} style={{ color: brand.color }} aria-hidden="true" />;
}
