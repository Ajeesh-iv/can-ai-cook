import { describe, it, expect } from "vitest";
import { cleanEnv } from "@/lib/utils";

describe("cleanEnv", () => {
  it("strips accidental surrounding quotes and whitespace", () => {
    expect(cleanEnv('"sb_publishable_aM0fQAaAcYhbK2YPMwsemQ_XYslsVaF"')).toBe(
      "sb_publishable_aM0fQAaAcYhbK2YPMwsemQ_XYslsVaF"
    );
    expect(cleanEnv("  'https://abiplkyokhohzqfdjiuy.supabase.co'  ")).toBe(
      "https://abiplkyokhohzqfdjiuy.supabase.co"
    );
    expect(cleanEnv("https://abiplkyokhohzqfdjiuy.supabase.co")).toBe(
      "https://abiplkyokhohzqfdjiuy.supabase.co"
    );
    expect(cleanEnv(undefined)).toBe("");
  });
});
