import { describe, expect, it } from "vitest";
import { getNextVisibleCount, matchesStudyCard } from "@/features/prep-lab/prep-lab.utils";
import { prepCards } from "@/lib/prep-content";

describe("matchesStudyCard", () => {
  it("returns true when search is empty", () => {
    expect(matchesStudyCard(prepCards[0], "")).toBe(true);
  });

  it("matches across title and nested copy", () => {
    expect(matchesStudyCard(prepCards[0], "lexical scope")).toBe(true);
    expect(matchesStudyCard(prepCards[0], "private state")).toBe(true);
  });

  it("returns false when the term is not present", () => {
    expect(matchesStudyCard(prepCards[0], "kubernetes")).toBe(false);
  });
});

describe("getNextVisibleCount", () => {
  it("adds a batch without exceeding the total", () => {
    expect(getNextVisibleCount(6, 6, 20)).toBe(12);
  });

  it("caps the count at the total number of items", () => {
    expect(getNextVisibleCount(18, 6, 20)).toBe(20);
  });
});
