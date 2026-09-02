import { ExperienceCard } from "@/components/cards/experience-card";
import { formatPortfolioDate } from "@/lib/dates";
import type { Experience } from "@/types/portfolio";

import styles from "../experience-section.module.css";

export function ExperienceTimeline({ experiences }: { experiences: readonly Experience[] }) {
  return (
    <ol className={styles.timeline}>
      {experiences.map((experience) => (
        <li className={styles.item} key={experience.id}>
          <p className={styles.date} aria-label="Employment dates">
            <time dateTime={experience.startDate}>{formatPortfolioDate(experience.startDate)}</time>
            <span aria-hidden="true"> — </span>
            {experience.endDate ? <time dateTime={experience.endDate}>{formatPortfolioDate(experience.endDate)}</time> : <span>Present</span>}
          </p>
          <ExperienceCard experience={experience} />
        </li>
      ))}
    </ol>
  );
}
