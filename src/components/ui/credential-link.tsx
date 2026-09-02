import { ExternalLink } from "@/components/ui/external-link";

export function CredentialLink({ href }: { href: string }) {
  return <ExternalLink href={href}>View credential</ExternalLink>;
}
