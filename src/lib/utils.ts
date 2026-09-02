import { SITE_URL } from "@/lib/constants";

export function joinClassNames(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(" ");
}

export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE_URL).toString();
}
