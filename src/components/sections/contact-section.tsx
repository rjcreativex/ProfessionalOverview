import { BentoCard } from "@/components/cards/bento-card";
import { Section } from "@/components/layout/section";
import { ContactMethods } from "@/components/sections/contact/contact-methods";
import { ContactCTA } from "@/components/sections/contact/contact-cta";
import { ContactDetails } from "@/components/sections/contact/contact-details";
import { ContactForm } from "@/components/forms/contact-form";
import type { SocialLink } from "@/types/portfolio";
import { SECTION_IDS } from "@/lib/routes";

import styles from "./contact-section.module.css";

export function ContactSection({ email, phone, location, links, availability, formEnabled = false }: { email?: string; phone?: string; location?: string; links: readonly SocialLink[]; availability?: string; formEnabled?: boolean }) {
  return (
    <Section id={SECTION_IDS.contact} eyebrow="Connect" title="Let’s work together" description="Choose the channel that works best for you. I’m always open to thoughtful conversations about projects, roles, and collaboration.">
      <BentoCard className={styles.panel} variant="feature">
        <ContactCTA />
        <ContactMethods email={email} links={links} />
      </BentoCard>
      <ContactDetails email={email} phone={phone} location={location} links={links} availability={availability} />
      {formEnabled ? <div className={styles.formWrap}><ContactForm /></div> : null}
    </Section>
  );
}
