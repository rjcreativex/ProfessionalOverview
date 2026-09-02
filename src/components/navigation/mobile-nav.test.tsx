import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MobileNav } from "@/components/navigation/mobile-nav";
import type { NavigationItem } from "@/types/portfolio";

const ITEMS: readonly NavigationItem[] = [
  { label: "Overview", href: "#overview" },
  { label: "Projects", href: "#projects" },
];

describe("MobileNav", () => {
  it("opens accessibly and closes with Escape while restoring trigger focus", () => {
    render(<MobileNav items={ITEMS} resumeHref="/resume" />);
    const trigger = screen.getByRole("button", { name: "Open navigation" });

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Overview" })).toHaveFocus();
    expect(screen.getByRole("link", { name: "Résumé" })).toHaveAttribute("href", "/resume");

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("link", { name: "Overview" })).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});
