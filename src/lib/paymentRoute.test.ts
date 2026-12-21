import { describe, expect, it } from "vitest";
import { pointAt, stops } from "@/lib/paymentRoute";

describe("pointAt", () => {
  it("starts in Jakarta and ends in Shenzhen", () => {
    expect(pointAt(0).x).toBeCloseTo(10.83, 2);
    expect(pointAt(0).y).toBeCloseTo(71.43, 2);
    expect(pointAt(2).x).toBeCloseTo(90, 2);
    expect(pointAt(2).y).toBeCloseTo(33.33, 2);
  });

  it("joins the two curves without a jump", () => {
    expect(pointAt(0.9999).x).toBeCloseTo(pointAt(1).x, 1);
    expect(pointAt(0.9999).y).toBeCloseTo(pointAt(1).y, 1);
  });

  it("always moves right, so the drawn route can be revealed from the left", () => {
    let previous = -1;
    for (let position = 0; position <= 2; position += 0.01) {
      const { x } = pointAt(position);
      expect(x).toBeGreaterThan(previous);
      previous = x;
    }
  });

  it("stays on the route when a position is out of range", () => {
    expect(pointAt(-1)).toEqual(pointAt(stops[0]));
    expect(pointAt(3)).toEqual(pointAt(stops[3]));
  });
});
