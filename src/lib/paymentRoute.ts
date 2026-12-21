/** The map's drawing space, which the route path and curves share. */
export const mapSize = { width: 1200, height: 420 };

/** The payment route from Jakarta to Shenzhen. */
export const routePath = "M130 300C330 90 520 380 700 230S1000 60 1080 140";

type Point = readonly [x: number, y: number];

/** The same route as two cubic curves, so a position on it can be calculated. */
const curves: readonly (readonly [Point, Point, Point, Point])[] = [
  [
    [130, 300],
    [330, 90],
    [520, 380],
    [700, 230],
  ],
  [
    [700, 230],
    [880, 80],
    [1000, 60],
    [1080, 140],
  ],
];

/** Where each stage sits: 0 to 1 is the first curve, 1 to 2 is the second. */
export const stops = [0, 0.75, 1.35, 2] as const;

export const lastStage = stops.length - 1;

/** Turns a route position (0 to 2) into a place on the map, in percent. */
export function pointAt(position: number): { x: number; y: number } {
  const clamped = Math.min(Math.max(position, 0), curves.length);
  const index = clamped >= 1 ? 1 : 0;
  const [start, control1, control2, end] = curves[index]!;
  const t = clamped - index;
  const u = 1 - t;

  const along = (axis: 0 | 1) =>
    u ** 3 * start[axis] +
    3 * u ** 2 * t * control1[axis] +
    3 * u * t ** 2 * control2[axis] +
    t ** 3 * end[axis];

  return {
    x: (along(0) / mapSize.width) * 100,
    y: (along(1) / mapSize.height) * 100,
  };
}

/**
 * Places the marker. Its layer is as large as the map, so moving the layer by a percentage
 * of its own size puts the marker at that percentage of the map. No measuring needed.
 */
export function markerTransform(position: number): string {
  const { x, y } = pointAt(position);
  return `translate(${x}%, ${y}%)`;
}

/** Hides the part of the route that the payment has not reached. */
export function trailClip(position: number): string {
  return `inset(0 ${100 - pointAt(position).x}% 0 0)`;
}
