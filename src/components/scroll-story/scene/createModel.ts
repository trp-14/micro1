import {
  CircleGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  type BufferGeometry,
  type Material,
} from "three";
import { drawRibbon, routeDots, routePoint, routeRibbon, slab } from "./geometry";
import { islands, islet, levels, ports } from "./shapes";

/** Heights on the board, from the design. */
export const portHeight = 32;
const routeHeight = 33;
export const markerHeight = 36;

/** Builds the paper model of the map. `dispose` frees everything it put on the graphics card. */
export function createModel() {
  const tokens = getComputedStyle(document.documentElement);
  const geometries = new Set<BufferGeometry>();
  const materials = new Map<string, Material>();

  // Flat colors straight from tokens.css. The darker sides give the model its depth.
  function material(token: string) {
    const known = materials.get(token);
    if (known) return known;
    const created = new MeshBasicMaterial({
      color: tokens.getPropertyValue(token).trim(),
      side: DoubleSide,
    });
    materials.set(token, created);
    return created;
  }

  function mesh(geometry: BufferGeometry, look: Material | Material[]) {
    geometries.add(geometry);
    return new Mesh(geometry, look);
  }

  const board = new Group();
  board.matrixAutoUpdate = false;

  for (const { offset, outlines } of islands) {
    outlines.forEach((outline, index) => {
      const { bottom, top, face, side } = levels[index]!;
      const level = mesh(slab(outline, bottom, top), [material(face), material(side)]);
      level.position.set(offset[0], offset[1], 0);
      board.add(level);
    });
  }

  const shallow = mesh(slab(islet.outline, 0, 8), [
    material("--color-water-deep"),
    material("--color-step-idle"),
  ]);
  shallow.position.set(islet.offset[0], islet.offset[1], 0);
  const land = mesh(slab(islet.outline, 8, 22), [
    material("--color-sand"),
    material("--color-land-low-side"),
  ]);
  const inset = islet.center * (1 - islet.landScale);
  land.scale.set(islet.landScale, islet.landScale, 1);
  land.position.set(islet.offset[0] + inset, islet.offset[1] + inset, 0);
  board.add(shallow, land);

  const dots = mesh(routeDots(14, 2.2), material("--color-ink"));
  dots.position.z = routeHeight - 0.5;
  const ribbon = routeRibbon(8);
  const drawn = mesh(ribbon, material("--color-route"));
  drawn.position.z = routeHeight;
  board.add(dots, drawn);

  /** A disc with a ring around it, lying flat on the board. */
  function disc(radius: number, ring: number, outer: string, inner: string) {
    const group = new Group();
    const center = mesh(new CircleGeometry(radius - ring, 32), material(inner));
    center.position.z = 0.6;
    group.add(mesh(new CircleGeometry(radius, 32), material(outer)), center);
    return group;
  }

  for (const [x, y] of Object.values(ports)) {
    const port = disc(9, 4, "--color-ink", "--color-white");
    port.position.set(x, y, routeHeight + 0.5);
    board.add(port);
  }
  const marker = disc(14, 5, "--color-white", "--color-route");
  board.add(marker);

  return {
    board,
    /** Draws the route up to a share of its length and puts the payment there. */
    movePayment(share: number) {
      const point = routePoint(share);
      drawRibbon(ribbon, share);
      marker.position.set(point.x, point.y, markerHeight);
      return point;
    },
    dispose() {
      for (const geometry of geometries) geometry.dispose();
      for (const look of materials.values()) look.dispose();
    },
  };
}
