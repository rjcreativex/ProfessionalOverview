import type { SocialLink } from "@/types/portfolio";
import { assertValidSocialLinks } from "@/lib/validation";

export const socialLinks: readonly SocialLink[] = [];

assertValidSocialLinks(socialLinks);
