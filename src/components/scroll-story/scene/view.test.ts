import { Matrix4, PerspectiveCamera, Vector3 } from "three";
import { describe, expect, it } from "vitest";
import { ports } from "./shapes";
import { aimCamera, chapterViews, placeBoard, viewAt, type Size } from "./view";

function screenPoint(position: number, [x, y]: readonly [number, number], size: Size) {
  const camera = new PerspectiveCamera();
  aimCamera(camera, size);
  const board = new Matrix4();
  placeBoard(board, viewAt(position), size);
  const point = new Vector3(x, y, 0).applyMatrix4(board).project(camera);
  return {
    x: ((point.x + 1) / 2) * size.width,
    y: ((1 - point.y) / 2) * size.height,
  };
}

const desktop = { width: 1440, height: 860 };

describe("the story camera", () => {
  it("uses the design's view at every chapter", () => {
    chapterViews.forEach((view, index) => expect(viewAt(index)).toEqual(view));
    expect(viewAt(0.5).turn).toBe(-10);
    expect(viewAt(9)).toEqual(chapterViews[3]);
  });

  it("puts the point it looks at where the design has it", () => {
    chapterViews.forEach(({ x, y }, index) => {
      const point = screenPoint(index, [x, y], desktop);
      expect(point.x).toBeCloseTo(1440 * 0.67, 3);
      expect(point.y).toBeCloseTo(860 * 0.56, 3);
    });
  });

  it("keeps the payment on the screen in every chapter, on desktop and phones", () => {
    for (const size of [
      desktop,
      { width: 390, height: 664 },
      { width: 320, height: 568 },
    ]) {
      const start = screenPoint(0, ports.jakarta, size);
      const end = screenPoint(3, ports.shenzhen, size);
      for (const point of [start, end]) {
        expect(point.x).toBeGreaterThan(0);
        expect(point.x).toBeLessThan(size.width);
        expect(point.y).toBeGreaterThan(size.height * 0.3);
        expect(point.y).toBeLessThan(size.height * 0.85);
      }
    }
  });
});
