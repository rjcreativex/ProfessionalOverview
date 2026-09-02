import type { Metadata } from "next";
import { Poppins } from "next/font/google";

import "@/styles/globals.css";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { createMetadata } from "@/lib/metadata";
import { IS_INDEXABLE_DEPLOYMENT, SITE_LANGUAGE } from "@/lib/constants";
import { profile } from "@/content/profile";

import styles from "./layout.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

const rootDescription = profile?.summary ?? "A professional portfolio presenting experience, capabilities, and selected work.";
const rootSiteName = profile?.name ?? "Professional Portfolio";

export const metadata: Metadata = {
  ...createMetadata({ title: profile ? `${profile.name} — ${profile.role}` : rootSiteName, description: rootDescription, siteName: rootSiteName }),
  title: {
    default: profile ? `${profile.name} — ${profile.role}` : rootSiteName,
    template: `%s | ${rootSiteName}`,
  },
  robots: {
    index: IS_INDEXABLE_DEPLOYMENT,
    follow: IS_INDEXABLE_DEPLOYMENT,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={SITE_LANGUAGE}>
      <body className={`${poppins.variable} ${poppins.className}`}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <div id="page-top-sentinel" className={styles.sentinel} aria-hidden="true" />
        <SiteHeader />
        <main id="main-content" className={styles.main} tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
