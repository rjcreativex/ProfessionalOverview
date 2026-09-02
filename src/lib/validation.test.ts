import { describe, expect, it } from "vitest";

import { assertUniqueProjectSlugs, isEmailAddress, isHttpsUrl, isProjectSlug } from "@/lib/validation";

describe("portfolio validation", () => {
  it("accepts readable lowercase kebab-case slugs", () => {
    expect(isProjectSlug("professional-portfolio-system")).toBe(true);
    expect(isProjectSlug("Project_Final")).toBe(false);
  });

  it("rejects duplicate project routes", () => {
    expect(() => assertUniqueProjectSlugs(["design-system", "design-system"])).toThrow(/Duplicate/);
  });

  it("validates public email and provider URLs", () => {
    expect(isEmailAddress("hello@example.com")).toBe(true);
    expect(isEmailAddress("not-an-email")).toBe(false);
    expect(isHttpsUrl("https://provider.example.com/messages")).toBe(true);
    expect(isHttpsUrl("http://provider.example.com/messages")).toBe(false);
  });
});
