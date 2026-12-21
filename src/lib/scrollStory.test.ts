import { describe, expect, it } from "vitest";
import { stops } from "@/lib/paymentRoute";
import { chapterMoves, chapterStops, routePositionAt } from "@/lib/scrollStory";

describe("the scroll story", () => {
  it("puts every chapter at its place on the route", () => {
    expect([0, 1, 2, 3].map(routePositionAt)).toEqual([...stops]);
  });

  it("moves along the route without going back", () => {
    let previous = -1;
    for (let position = 0; position <= 3; position += 0.05) {
      expect(routePositionAt(position)).toBeGreaterThan(previous);
      previous = routePositionAt(position);
    }
  });

  it("stays on the route when a position is out of range", () => {
    expect(routePositionAt(-1)).toBe(stops[0]);
    expect(routePositionAt(9)).toBe(stops[3]);
  });

  it("never moves the payment at a chapter's stop", () => {
    expect(chapterMoves).toHaveLength(3);
    for (const { start, end } of chapterMoves) {
      expect(end).toBeGreaterThan(start);
      for (const stop of chapterStops) expect(stop > start && stop < end).toBe(false);
    }
  });
});
