import { Matrix4, type PerspectiveCamera } from "three";

type View = {
  /** The board point that sits at the center of the view. */
  x: number;
  y: number;
  zoom: number;
  /** Degrees the board leans back, and turns. */
  tilt: number;
  turn: number;
  /** How much of the route is drawn, from 0 to 1. */
  drawn: number;
};

/** The camera for each chapter, from the design's four frames. */
export const chapterViews: readonly View[] = [
  { x: 497, y: 500, zoom: 1.45, tilt: 56, turn: -20, drawn: 0.04 },
  { x: 645, y: 399, zoom: 0.92, tilt: 34, turn: 0, drawn: 0.36 },
  { x: 705, y: 339, zoom: 1.5, tilt: 62, turn: 22, drawn: 0.68 },
  { x: 813, y: 288, zoom: 1.4, tilt: 50, turn: 12, drawn: 1 },
];

/** The view at a chapter position from 0 to 3, blended between chapters. */
export function viewAt(position: number): View {
  const last = chapterViews.length - 1;
  const clamped = Math.min(Math.max(position, 0), last);
  const index = Math.min(Math.floor(clamped), last - 1);
  const from = chapterViews[index]!;
  const to = chapterViews[index + 1]!;
  const blend = (key: keyof View) =>
    from[key] + (to[key] - from[key]) * (clamped - index);
  return {
    x: blend("x"),
    y: blend("y"),
    zoom: blend("zoom"),
    tilt: blend("tilt"),
    turn: blend("turn"),
    drawn: blend("drawn"),
  };
}

export type Size = { width: number; height: number };

/** The design's distance between the eye and the screen, in pixels. */
export const eyeDistance = 1500;

/** Where the model sits on the screen, and how large it is compared with the design. */
export function placement({ width, height }: Size) {
  const isPhone = width <= 760;
  const fit = isPhone
    ? 0.52 * Math.min(width / 390, height / 760)
    : Math.min(width / 1440, height / 860);
  return {
    left: width * (isPhone ? 0.5 : 0.67),
    top: height * (isPhone ? 0.66 : 0.56),
    scale: Math.min(Math.max(fit, isPhone ? 0.4 : 0.62), 1.4),
    eyeX: width * 0.6,
    eyeY: height * 0.4,
  };
}

/** Points the camera straight at the screen, with the vanishing point off center as in the design. */
export function aimCamera(camera: PerspectiveCamera, size: Size) {
  const { eyeX, eyeY } = placement(size);
  const near = 100;
  const far = 5000;
  const ratio = near / eyeDistance;
  camera.position.set(0, 0, eyeDistance);
  camera.projectionMatrix.makePerspective(
    -eyeX * ratio,
    (size.width - eyeX) * ratio,
    eyeY * ratio,
    (eyeY - size.height) * ratio,
    near,
    far,
  );
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  camera.updateMatrixWorld();
}

const step = new Matrix4();
const degrees = Math.PI / 180;

/** Turns board coordinates (y down) into the 3D world (y up) for a view. */
export function placeBoard(matrix: Matrix4, view: View, size: Size) {
  const { left, top, scale, eyeX, eyeY } = placement(size);
  const zoom = scale * view.zoom;
  matrix
    .makeScale(1, -1, 1)
    .multiply(step.makeTranslation(left - eyeX, top - eyeY, 0))
    .multiply(step.makeScale(zoom, zoom, zoom))
    .multiply(step.makeRotationX(view.tilt * degrees))
    .multiply(step.makeRotationZ(view.turn * degrees))
    .multiply(step.makeTranslation(-view.x, -view.y, 0));
}
