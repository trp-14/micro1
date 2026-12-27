"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { Vector3, type PerspectiveCamera } from "three";
import { createModel, markerHeight, portHeight } from "./createModel";
import { ports } from "./shapes";
import { aimCamera, eyeDistance, placeBoard, placement, viewAt } from "./view";

/** Frames slower than this, on average over a stretch of scrolling, end the scene. */
const slowestFrame = 45;
const framesToJudge = 45;
/** Very slow frames are judged after this many milliseconds, before there are enough of them. */
const longestJudging = 3000;
/** When nobody asks for a frame for this long, the visitor has stopped scrolling. */
const pause = 250;

export type RouteSceneProps = {
  /** The chapter position from 0 to 3. The scene reads it on every frame. */
  positionRef: RefObject<number>;
  /** The scene puts its "draw a frame" function here, so nothing renders while nothing moves. */
  requestFrameRef: RefObject<(() => void) | null>;
  places: { from: string; to: string };
  status: string;
  onReady: () => void;
  /** The scene runs slowly, or the browser took the graphics card away. */
  onUnusable: () => void;
};

type LabelRefs = Record<
  "jakartaRef" | "shenzhenRef" | "paymentRef",
  RefObject<HTMLDivElement | null>
>;

/** The map as a paper model. City names and the status are HTML, so they stay sharp and face the visitor. */
export function RouteScene({ places, status, ...scene }: RouteSceneProps) {
  const jakartaRef = useRef<HTMLDivElement>(null);
  const shenzhenRef = useRef<HTMLDivElement>(null);
  const paymentRef = useRef<HTMLDivElement>(null);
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
        <Model
          {...scene}
          jakartaRef={jakartaRef}
          shenzhenRef={shenzhenRef}
          paymentRef={paymentRef}
        />
      </Canvas>
      <div ref={jakartaRef} className={cityClass}>
        <span className="block -translate-x-full -translate-y-full pr-[18px] pb-1">
          {places.from}
        </span>
      </div>
      <div ref={shenzhenRef} className={cityClass}>
        <span className="block -translate-x-full -translate-y-full pr-[18px] pb-1">
          {places.to}
        </span>
      </div>
      <div
        ref={paymentRef}
        data-testid="scene-marker"
        className="absolute top-0 left-0 origin-top-left"
      >
        {/* On phones the status hangs left of its pole like a flag, clear of "Shenzhen". */}
        <div className="flex -translate-x-[calc(100%-2px)] -translate-y-full flex-col items-end desktop:-translate-x-1/2 desktop:items-center">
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
  jakartaRef,
  shenzhenRef,
  paymentRef,
  onReady,
  onUnusable,
}: Omit<RouteSceneProps, "places" | "status"> & LabelRefs) {
  const invalidate = useThree((state) => state.invalidate);
  const scene = useThree((state) => state.scene);
  const canvas = useThree((state) => state.gl.domElement);
  const modelRef = useRef<ReturnType<typeof createModel>>(null);
  const isReadyRef = useRef(false);
  const timingRef = useRef({ previous: 0, requested: 0, total: 0, count: 0 });

  useLayoutEffect(() => {
    const model = createModel();
    modelRef.current = model;
    scene.add(model.board);
    return () => {
      modelRef.current = null;
      scene.remove(model.board);
      model.dispose();
    };
  }, [scene]);

  useEffect(() => {
    requestFrameRef.current = () => {
      timingRef.current.requested ||= performance.now();
      invalidate();
    };
    invalidate();
    return () => {
      requestFrameRef.current = null;
    };
  }, [invalidate, requestFrameRef]);

  useEffect(() => {
    canvas.addEventListener("webglcontextlost", onUnusable);
    return () => canvas.removeEventListener("webglcontextlost", onUnusable);
  });

  useFrame(({ camera, size }) => {
    const model = modelRef.current;
    if (!model) return;
    const { board } = model;
    const view = viewAt(positionRef.current);
    aimCamera(camera as PerspectiveCamera, size);
    placeBoard(board.matrix, view, size);
    board.matrixWorldNeedsUpdate = true;
    const payment = model.movePayment(view.drawn);

    const zoom = placement(size).scale * view.zoom;
    function placeLabel(label: HTMLDivElement | null, x: number, y: number, z: number) {
      if (!label) return;
      const point = new Vector3(x, y, z).applyMatrix4(board.matrix);
      // Labels grow and shrink with the model, but never become too small to read.
      const nearness = eyeDistance / (eyeDistance - point.z);
      const labelScale = Math.min(Math.max(zoom * nearness, 0.8), 1.7);
      point.project(camera);
      const left = ((point.x + 1) / 2) * size.width;
      const top = ((1 - point.y) / 2) * size.height;
      label.style.transform = `translate(${left}px, ${top}px) scale(${labelScale})`;
    }
    placeLabel(jakartaRef.current, ...ports.jakarta, portHeight + 40);
    placeLabel(shenzhenRef.current, ...ports.shenzhen, portHeight);
    placeLabel(paymentRef.current, payment.x, payment.y, markerHeight);

    if (!isReadyRef.current) {
      isReadyRef.current = true;
      onReady();
      return;
    }

    // A pause in scrolling is not slowness, so what counts is when this frame was asked for.
    const now = performance.now();
    const timing = timingRef.current;
    const { previous, requested } = timing;
    timing.previous = now;
    timing.requested = 0;
    if (!requested || requested - previous > pause) return;
    // The limit keeps one long wait, such as a hidden tab, from deciding alone.
    timing.total += Math.min(now - previous, pause);
    timing.count++;
    if (timing.count < framesToJudge && timing.total < longestJudging) return;
    if (timing.total / timing.count > slowestFrame) onUnusable();
    timing.total = 0;
    timing.count = 0;
  });

  return null;
}
