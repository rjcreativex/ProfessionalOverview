type OverviewIconName = "architecture" | "briefcase" | "calendar" | "capabilities" | "focus" | "education" | "certificate";

export function OverviewIcon({ name, className }: { name: OverviewIconName; className?: string }) {
  const commonProps = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "briefcase") {
    return <svg {...commonProps}><path d="M9 7V5.75A1.75 1.75 0 0 1 10.75 4h2.5A1.75 1.75 0 0 1 15 5.75V7M4 10.5h16M9.5 13h5M5.25 7h13.5A1.25 1.25 0 0 1 20 8.25v10.5A1.25 1.25 0 0 1 18.75 20H5.25A1.25 1.25 0 0 1 4 18.75V8.25A1.25 1.25 0 0 1 5.25 7Z" /></svg>;
  }

  if (name === "calendar") {
    return <svg {...commonProps}><path d="M7 3.75v3M17 3.75v3M4.5 9h15M5.75 5.5h12.5A1.25 1.25 0 0 1 19.5 6.75v11.5a1.25 1.25 0 0 1-1.25 1.25H5.75a1.25 1.25 0 0 1-1.25-1.25V6.75A1.25 1.25 0 0 1 5.75 5.5Z" /><path d="m9 14 2 2 4-4" /></svg>;
  }

  if (name === "capabilities") {
    return <svg {...commonProps}><path d="m12 3.5 3.25 1.88v3.75L12 11 8.75 9.13V5.38L12 3.5ZM6 13l3.25 1.88v3.75L6 20.5l-3.25-1.87v-3.75L6 13Zm12 0 3.25 1.88v3.75L18 20.5l-3.25-1.87v-3.75L18 13ZM12 11v3.25M8.75 16.75h6.5" /></svg>;
  }

  if (name === "focus") {
    return <svg {...commonProps}><circle cx="12" cy="12" r="7.5" /><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></svg>;
  }

  if (name === "education") {
    return <svg {...commonProps}><path d="m3 9 9-5 9 5-9 5-9-5Z" /><path d="M6.5 11v5.25C8 17.4 9.84 18 12 18s4-.6 5.5-1.75V11M21 9v6" /></svg>;
  }

  if (name === "certificate") {
    return <svg {...commonProps}><path d="M7 3.5h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z" /><path d="m9.5 15.5-1 5 3.5-2 3.5 2-1-5M9 8.5l2 2 4-4" /></svg>;
  }

  return <svg {...commonProps}><path d="m12 3 7.5 4.25L12 11.5 4.5 7.25 12 3Z" /><path d="m4.5 11.5 7.5 4.25 7.5-4.25M4.5 15.75 12 20l7.5-4.25" /></svg>;
}
