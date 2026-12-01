import { describe, expect, it } from "vitest";
import { CAREERS } from "@/content/careers";

describe("smoke test", () => {
  it("resolves @/ alias and runs vitest", () => {
    expect(Array.isArray(CAREERS)).toBe(true);
    expect(CAREERS.length).toBeGreaterThan(0);
  });
});
