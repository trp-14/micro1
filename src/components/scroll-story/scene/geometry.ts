import {
  BufferGeometry,
  CircleGeometry,
  CubicBezierCurve,
  CurvePath,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Shape,
  Vector2,
} from "three";
import { routeCurves } from "./shapes";

/** Reads an outline such as "M0 0C1 1 2 2 3 3Z". The design's outlines use only these commands. */
export function readOutline(outline: string): Shape {
  const numbers = (outline.match(/-?[\d.]+/g) ?? []).map(Number);
  const shape = new Shape();
  shape.moveTo(numbers[0]!, numbers[1]!);
  for (let i = 2; i + 5 < numbers.length; i += 6) {
    const [a, b, c, d, e, f] = numbers.slice(i, i + 6);
    shape.bezierCurveTo(a!, b!, c!, d!, e!, f!);
  }
  return shape;
}

/** A slab with this outline. Material 0 colors its top, and material 1 its sides. */
export function slab(outline: string, bottom: number, top: number) {
  const geometry = new ExtrudeGeometry(readOutline(outline), {
    depth: top - bottom,
    bevelEnabled: false,
    curveSegments: 6,
  });
  return geometry.translate(0, 0, bottom);
}

const route = new CurvePath<Vector2>();
for (const [ax, ay, bx, by, cx, cy, dx, dy] of routeCurves) {
  route.add(
    new CubicBezierCurve(
      new Vector2(ax, ay),
      new Vector2(bx, by),
      new Vector2(cx, cy),
      new Vector2(dx, dy),
    ),
  );
}

/** A point on the route. 0 is Jakarta, 1 is Shenzhen, and equal steps are equal distances. */
export function routePoint(share: number): Vector2 {
  return route.getPointAt(Math.min(Math.max(share, 0), 1));
}

const ribbonSteps = 160;

/** The drawn route, a flat ribbon. Draw fewer triangles to show only part of it. */
export function routeRibbon(width: number) {
  const positions: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= ribbonSteps; i++) {
    const { x, y } = routePoint(i / ribbonSteps);
    const direction = route.getTangentAt(i / ribbonSteps);
    const sideX = (-direction.y * width) / 2;
    const sideY = (direction.x * width) / 2;
    positions.push(x + sideX, y + sideY, 0, x - sideX, y - sideY, 0);
    if (i < ribbonSteps) {
      const at = i * 2;
      index.push(at, at + 1, at + 2, at + 1, at + 3, at + 2);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setIndex(index);
  return geometry;
}

export function drawRibbon(ribbon: BufferGeometry, share: number) {
  ribbon.setDrawRange(0, Math.round(share * ribbonSteps) * 6);
}

/** The planned route: small dots, all in one geometry. */
export function routeDots(spacing: number, radius: number) {
  const count = Math.floor(route.getLength() / spacing);
  const dot = new CircleGeometry(radius, 8);
  const corners = dot.getAttribute("position");
  const corner = dot.getIndex()!;
  const positions: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= count; i++) {
    const { x, y } = routePoint(i / count);
    const start = positions.length / 3;
    for (let c = 0; c < corners.count; c++) {
      positions.push(x + corners.getX(c), y + corners.getY(c), 0);
    }
    for (let c = 0; c < corner.count; c++) index.push(start + corner.getX(c));
  }
  dot.dispose();
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setIndex(index);
  return geometry;
}
