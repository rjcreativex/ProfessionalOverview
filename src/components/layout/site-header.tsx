import Link from "next/link";

import { Container } from "./container";
import { NavigationLogo } from "./navigation-logo";
import { ActiveSectionNavigation } from "@/components/navigation/active-section-nav";
import { HeaderScrollState } from "@/components/navigation/header-scroll-state";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { about, professionalOverview, profile } from "@/content/profile";
import { skillCategories } from "@/content/skills";
import { experiences } from "@/content/experience";
import { projects } from "@/content/projects";
import { PRIMARY_NAVIGATION } from "@/lib/navigation";
import { ROUTES } from "@/lib/routes";

import styles from "./site-header.module.css";

export function SiteHeader() {
  const navigationItems = professionalOverview
    ? PRIMARY_NAVIGATION
    : PRIMARY_NAVIGATION.filter((item) => item.href !== "#overview");
  const availableNavigationItems = navigationItems.filter((item) => {
    if (item.href === "#about") return about !== null;
    if (item.href === "#skills") return skillCategories.length > 0;
    if (item.href === "#experience") return experiences.length > 0;
    if (item.href === "#projects") return projects.some((project) => project.featured);
    if (item.href === "#contact") return true;
    return true;
  });

  return (
    <header id="site-header" className={styles.header} data-scrolled="false">
      <HeaderScrollState />
      <Container>
        <nav className={styles.navigation} aria-label="Primary navigation">
          <Link className={styles.brand} href={ROUTES.home} aria-label="Portfolio home">
            <NavigationLogo />
            <span>{profile?.name ?? "Portfolio"}</span>
          </Link>
          <div className={styles.desktopActions}>
            <ActiveSectionNavigation items={availableNavigationItems} />
            {profile?.resumePath ? <Link className={styles.resumeCta} href={ROUTES.resume}>Résumé</Link> : null}
          </div>
          <MobileNav items={availableNavigationItems} resumeHref={profile?.resumePath ? ROUTES.resume : undefined} />
        </nav>
      </Container>
    </header>
  );
}
