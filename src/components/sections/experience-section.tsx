import { Section } from "@/components/layout/section";
import { ExperienceTimeline } from "@/components/sections/experience/experience-timeline";
import type { Experience } from "@/types/portfolio";
import { SECTION_IDS } from "@/lib/routes";

export function ExperienceSection({ experiences }: { experiences: readonly Experience[] }) {
  if (experiences.length === 0) return null;

  return (
    <Section id={SECTION_IDS.experience} eyebrow="Career" title="Work Experience" description="Roles, responsibilities, and outcomes across the professional journey.">
      <ExperienceTimeline experiences={experiences} />
    </Section>
  );
}
