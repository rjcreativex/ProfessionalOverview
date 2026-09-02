import { describe, expect, it } from "vitest";

import { navigationPath } from "@/lib/navigation";

describe("navigationPath", () => {
  it("qualifies section links with the homepage route", () => {
    expect(navigationPath("#overview")).toBe("/#overview");
    expect(navigationPath("#contact")).toBe("/#contact");
  });

  it("preserves non-section routes", () => {
    expect(navigationPath("/projects")).toBe("/projects");
  });
});
