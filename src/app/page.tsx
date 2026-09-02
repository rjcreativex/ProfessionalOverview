import { AboutSection } from "@/components/sections/about-section";
import { AchievementsSection } from "@/components/sections/achievements-section";
import { ContactSection } from "@/components/sections/contact-section";
import { EducationSection } from "@/components/sections/education-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { FeaturedProjectsSection } from "@/components/sections/featured-projects-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProfessionalOverviewSection } from "@/components/sections/professional-overview-section";
import { ProfileSection } from "@/components/sections/profile-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { professionalOverview } from "@/content/profile";
import { about } from "@/content/profile";
import { skillCategories } from "@/content/skills";
import { experiences } from "@/content/experience";
import { projects } from "@/content/projects";
import { education } from "@/content/education";
import { certifications } from "@/content/certifications";
import { achievements } from "@/content/achievements";
import { socialLinks } from "@/content/social-links";
import { profile } from "@/content/profile";
import { StructuredData } from "@/components/seo/structured-data";
import { SITE_URL } from "@/lib/constants";
import { isEmailAddress, isHttpsUrl } from "@/lib/validation";

export default function HomePage() {
  const configuredEmail = process.env.CONTACT_EMAIL;
  const contactEmail = configuredEmail && isEmailAddress(configuredEmail) ? configuredEmail : profile.email;
  const formEnabled = Boolean(process.env.CONTACT_FORM_ENDPOINT && isHttpsUrl(process.env.CONTACT_FORM_ENDPOINT));

  return (
    <>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "WebSite", name: profile?.name ?? "Professional Portfolio", url: SITE_URL }} />
      {profile ? <StructuredData data={{ "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: profile.role, url: SITE_URL, sameAs: socialLinks.filter((link) => link.external).map((link) => link.href) }} /> : null}
      <HeroSection />
      <ProfileSection profile={profile} />
      <ProfessionalOverviewSection overview={professionalOverview} />
      <AboutSection about={about} />
      <SkillsSection categories={skillCategories} />
      <ExperienceSection experiences={experiences} />
      <FeaturedProjectsSection projects={projects} />
      <EducationSection education={education} certifications={certifications} />
      <AchievementsSection achievements={achievements} />
      <ContactSection email={contactEmail} phone={profile.phone} location={profile.location} links={socialLinks} availability={profile.availability} formEnabled={formEnabled} />
    </>
  );
}
