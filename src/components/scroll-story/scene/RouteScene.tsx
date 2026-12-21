"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { Vector3, type PerspectiveCamera } from "three";
import { createModel, markerHeight, portHeight } from "./createModel";
import { ports } from "./shapes";
import { aimCamera, placeBoard, placement, viewAt } from "./view";

/** Frames slower than this, on average over a stretch of scrolling, end the scene. */
const slowestFrame = 45;
const framesToJudge = 45;

export type RouteSceneProps = {
  /** The chapter position from 0 to 3. The scene reads it on every frame. */
  positionRef: RefObject<number>;
  /** The scene puts its "draw a frame" function here, so nothing renders while nothing moves. */
  requestFrameRef: RefObject<(() => void) | null>;
  places: { from: string; to: string };
  status: string;
  onReady: () => void;
  onTooSlow: () => void;
};

type Labels = Record<
  "jakarta" | "shenzhen" | "payment",
  RefObject<HTMLDivElement | null>
>;

/** The map as a paper model. City names and the status are HTML, so they stay sharp and face the visitor. */
export function RouteScene({ places, status, ...scene }: RouteSceneProps) {
  const labels: Labels = {
    jakarta: useRef<HTMLDivElement>(null),
    shenzhen: useRef<HTMLDivElement>(null),
    payment: useRef<HTMLDivElement>(null),
  };
  const [isPhone] = useState(() => window.matchMedia("(max-width: 760px)").matches);
  const cityClass =
    "absolute top-0 left-0 origin-top-left text-[1.1875rem] leading-6 font-bold whitespace-nowrap font-stretch-[112%]";

  return (
    <>
      <Canvas
        flat
        frameloop="demand"
        dpr={[1, isPhone ? 1.5 : 2]}
        gl={{ antialias: true, alpha: true }}
        camera={{ manual: true }}
        resize={{ scroll: false }}
      >
        <Model {...scene} labels={labels} />
      </Canvas>
      <div ref={labels.jakarta} className={cityClass}>
        <span className="block -translate-x-full -translate-y-full pr-[18px] pb-1">
          {places.from}
        </span>
      </div>
      <div ref={labels.shenzhen} className={cityClass}>
        <span className="block -translate-x-full -translate-y-full pr-[18px] pb-1">
          {places.to}
        </span>
      </div>
      <div
        ref={labels.payment}
        data-testid="scene-marker"
        className="absolute top-0 left-0 origin-top-left"
      >
        <div className="flex -translate-x-1/2 -translate-y-full flex-col items-center">
          <div className="rounded-panel bg-route px-3.5 py-2.5 leading-[22px] font-semibold whitespace-nowrap text-white">
            {status}
          </div>
          <div className="h-[70px] w-1 bg-route" />
        </div>
      </div>
    </>
  );
}

function Model({
  positionRef,
  requestFrameRef,
  labels,
  onReady,
  onTooSlow,
}: Omit<RouteSceneProps, "places" | "status"> & { labels: Labels }) {
  const invalidate = useThree((state) => state.invalidate);
  const scene = useThree((state) => state.scene);
  const [model] = useState(createModel);
  const isReadyRef = useRef(false);
  const timingRef = useRef({ previous: 0, total: 0, count: 0 });

  useLayoutEffect(() => {
    scene.add(model.board);
    return () => {
      scene.remove(model.board);
      model.dispose();
    };
  }, [scene, model]);

  useEffect(() => {
    requestFrameRef.current = () => invalidate();
    invalidate();
    return () => {
      requestFrameRef.current = null;
    };
  }, [invalidate, requestFrameRef]);

  useFrame(({ camera, size }) => {
    const view = viewAt(positionRef.current);
    aimCamera(camera as PerspectiveCamera, size);
    placeBoard(model.board.matrix, view, size);
    model.board.matrixWorldNeedsUpdate = true;
    const payment = model.movePayment(view.drawn);

    // Labels follow the model, but never become too small to read.
    const zoom = placement(size).scale * view.zoom;
    const labelScale = Math.min(Math.max(zoom, 0.8), 1.25);
    function placeLabel(label: HTMLDivElement | null, x: number, y: number, z: number) {
      if (!label) return;
      const point = new Vector3(x, y, z).applyMatrix4(model.board.matrix).project(camera);
      const left = ((point.x + 1) / 2) * size.width;
      const top = ((1 - point.y) / 2) * size.height;
      label.style.transform = `translate(${left}px, ${top}px) scale(${labelScale})`;
    }
    placeLabel(labels.jakarta.current, ...ports.jakarta, portHeight + 40);
    placeLabel(labels.shenzhen.current, ...ports.shenzhen, portHeight);
    placeLabel(labels.payment.current, payment.x, payment.y, markerHeight);

    if (!isReadyRef.current) {
      isReadyRef.current = true;
      onReady();
      return;
    }

    // Only frames drawn right after each other count. A pause in scrolling is not slowness.
    const now = performance.now();
    const timing = timingRef.current;
    const elapsed = now - timing.previous;
    timing.previous = now;
    if (elapsed > 250) return;
    timing.total += elapsed;
    timing.count++;
    if (timing.count < framesToJudge) return;
    if (timing.total / timing.count > slowestFrame) onTooSlow();
    timing.total = 0;
    timing.count = 0;
  });

  return null;
}
