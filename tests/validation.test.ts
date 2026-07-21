import { describe, expect, it } from "vitest";
import { validateIdea } from "@/lib/validation";

describe("validateIdea", () => {
  it("accepts a well-formed idea and trims whitespace", () => {
    const result = validateIdea({
      title: "  Plus de bancs publics  ",
      description: "Installer davantage de bancs dans les parcs de la ville.",
      category: "Environnement",
    });
    expect(result.ok).toBe(true);
    expect(result.value).toEqual({
      title: "Plus de bancs publics",
      description: "Installer davantage de bancs dans les parcs de la ville.",
      category: "Environnement",
    });
  });

  it("rejects a title that is too short", () => {
    const result = validateIdea({
      title: "Hi",
      description: "Une description suffisamment longue pour passer.",
      category: "Santé",
    });
    expect(result.ok).toBe(false);
    expect(result.errors.title).toBeDefined();
  });

  it("rejects a description that is too short", () => {
    const result = validateIdea({
      title: "Un titre correct",
      description: "court",
      category: "Santé",
    });
    expect(result.ok).toBe(false);
    expect(result.errors.description).toBeDefined();
  });

  it("rejects an unknown category", () => {
    const result = validateIdea({
      title: "Un titre correct",
      description: "Une description suffisamment longue pour passer.",
      category: "Licornes",
    });
    expect(result.ok).toBe(false);
    expect(result.errors.category).toBeDefined();
  });

  it("reports missing category", () => {
    const result = validateIdea({
      title: "Un titre correct",
      description: "Une description suffisamment longue pour passer.",
      category: "",
    });
    expect(result.ok).toBe(false);
    expect(result.errors.category).toBeDefined();
  });
});
