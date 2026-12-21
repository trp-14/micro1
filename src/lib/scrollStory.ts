import { stops } from "@/lib/paymentRoute";

/**
 * When the story pins and follows scrolling. Every other visitor gets the still version.
 * The `story` variant in globals.css uses the same conditions, so change both together.
 */
export const storyMedia =
  "(scripting: enabled) and (prefers-reduced-motion: no-preference) and (min-height: 35rem)";

/** Where each chapter rests, as a share of the scroll distance. Chapter buttons scroll here. */
export const chapterStops = [0.05, 0.35, 0.65, 0.95] as const;

/** The payment stays still this far before and after each stop, so there is time to read. */
const rest = 0.05;

/** The parts of the scroll distance where the payment moves on to the next chapter. */
export const chapterMoves = chapterStops.slice(1).map((stop, index) => ({
  chapter: index + 1,
  start: chapterStops[index]! + rest,
  end: stop - rest,
}));

/** Turns a chapter position (0 to 3, with fractions while moving) into a route position. */
export function routePositionAt(chapterPosition: number): number {
  const position = Math.min(Math.max(chapterPosition, 0), stops.length - 1);
  const index = Math.min(Math.floor(position), stops.length - 2);
  const from = stops[index]!;
  const to = stops[index + 1]!;
  return from + (to - from) * (position - index);
}
