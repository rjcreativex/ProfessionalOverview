import type { ComponentType } from "react";
import type { SectionHref } from "@/lib/routes";

export type NavigationItem = {
  label: string;
  href: SectionHref | `/${string}`;
};

export type SocialLink = {
  label: string;
  href: string;
  icon?: ComponentType<{ "aria-hidden"?: boolean; className?: string }>;
  external: boolean;
};

export type Profile = {
  name: string;
  role: string;
  headline: string;
  summary: string;
  email?: string;
  phone?: string;
  location?: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  availability?: string;
  resumePath?: string;
};

export type About = {
  narrative: string[];
  visual?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  values: Array<{
    title: string;
    description: string;
  }>;
};

export type Skill = {
  name: string;
  icon?: string;
  level?: "primary" | "advanced" | "working";
};

export type SkillCategory = {
  id: string;
  title: string;
  skills: Skill[];
};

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
  location?: string;
  arrangement?: "onsite" | "hybrid" | "remote";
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
  seo?: ProjectSEO;
  details?: {
    problem?: string;
    context?: string;
    role?: string;
    goals?: string[];
    process?: string;
    architecture?: string;
    implementation?: string;
    challenges?: string[];
    solution?: string;
    results?: string[];
    lessonsLearned?: string[];
  };
};

export type ProjectSEO = {
  title: string;
  description: string;
  image?: string;
};

export type Education = {
  institution: string;
  degree: string;
  field?: string;
  startYear?: string;
  endYear?: string;
  honors?: string[];
};

export type Certification = {
  name: string;
  issuer: string;
  issuedAt?: string;
  credentialUrl?: string;
};

export type Achievement = {
  title: string;
  description: string;
  year?: string;
  icon?: string;
  link?: string;
};
