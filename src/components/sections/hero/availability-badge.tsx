import { Badge } from "@/components/ui/badge";

export function AvailabilityBadge({ availability, preview = false }: { availability?: string; preview?: boolean }) {
  if (!availability) return null;
  return <Badge tone={preview ? "accent" : "success"}>{availability}</Badge>;
}
