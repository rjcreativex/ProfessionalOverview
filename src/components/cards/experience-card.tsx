import { BentoCard } from "@/components/cards/bento-card";
import { TechnologyTags } from "@/components/ui/technology-tags";
import { OverviewIcon } from "@/components/ui/overview-icon";
import { formatPortfolioDate } from "@/lib/dates";
import type { Experience } from "@/types/portfolio";

import styles from "./experience-card.module.css";

export function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <BentoCard as="article" className={styles.card} aria-labelledby={`${experience.id}-role`}>
      <header className={styles.header}>
        <span className={styles.roleIcon} aria-hidden="true"><OverviewIcon name="briefcase" /></span>
        <div className={styles.headingGroup}>
          <h3 id={`${experience.id}-role`}>{experience.role}</h3>
          <p className={styles.company}>{experience.company}</p>
        </div>
        {experience.arrangement ? <span className={styles.arrangement}>{experience.arrangement}</span> : null}
      </header>

      <p className={styles.mobileDate}>
        <time dateTime={experience.startDate}>{formatPortfolioDate(experience.startDate)}</time>
        <span aria-hidden="true"> — </span>
        {experience.endDate ? <time dateTime={experience.endDate}>{formatPortfolioDate(experience.endDate)}</time> : <span>Present</span>}
      </p>

      {experience.location ? <p className={styles.location}>{experience.location}</p> : null}
      <p className={styles.summary}>{experience.summary}</p>

      {experience.achievements.length > 0 ? (
        <ul className={styles.achievements}>
          {experience.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
        </ul>
      ) : null}

      <TechnologyTags technologies={experience.technologies} label={`${experience.role} technologies`} />
    </BentoCard>
  );
}
