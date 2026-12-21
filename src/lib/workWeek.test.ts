import { describe, expect, it } from "vitest";
import { barLength, totalHours, workWeek } from "@/lib/workWeek";

describe("the week comparison", () => {
  it("adds up to the totals in the design", () => {
    expect(totalHours("before")).toBe(9.5);
    expect(totalHours("withArus")).toBe(2);
  });

  it("draws both weeks on the same scale", () => {
    expect(workWeek.map((day) => barLength(day.before))).toEqual([
      0.25, 0.375, 0.25, 0.5, 1,
    ]);
    expect(workWeek.map((day) => barLength(day.withArus))).toEqual([
      0.125, 0, 0.125, 0, 0.25,
    ]);
  });
});
