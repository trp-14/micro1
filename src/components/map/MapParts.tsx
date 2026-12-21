import type { CSSProperties, Ref } from "react";
import { routePath } from "@/lib/paymentRoute";
import { MapShapes } from "./MapShapes";

/*
 * The parts of the flat map, shared by the hero and the scroll story. Each one fills or
 * is placed inside a relative box that stands for the map's 1200 by 420 space.
 */

/** Land, water and the planned route. Taller than the map, so the northern coast can rise above it. */
export function MapBackdrop() {
  return (
    <svg
      viewBox="0 -380 1200 800"
      preserveAspectRatio="none"
      className="absolute top-[-90.476%] left-0 h-[190.476%] w-full"
    >
      <MapShapes />
      <path
        d={routePath}
        fill="none"
        strokeWidth="2"
        strokeDasharray="3 9"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-ink"
      />
    </svg>
  );
}

/** The whole route in magenta. Clip its parent to show only the part already travelled. */
export function RouteLine() {
  return (
    <svg viewBox="0 0 1200 420" preserveAspectRatio="none" className="size-full">
      <path
        d={routePath}
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-route"
      />
    </svg>
  );
}

const portClass = "absolute -m-2 size-4 rounded-full border-3 border-ink bg-white";

export function MapPlaces({ from, to }: { from: string; to: string }) {
  return (
    <>
      <div className={`${portClass} top-[71.4%] left-[10.83%]`} />
      <div className={`${portClass} top-[33.3%] left-[90%]`} />
      <div className="absolute top-[71.4%] left-[10.83%] translate-x-[34px] translate-y-[6px] font-bold font-stretch-[112%]">
        {from}
      </div>
      <div className="absolute top-[33.3%] left-[90%] translate-x-[calc(-100%-4px)] translate-y-[58px] font-bold font-stretch-[112%] desktop:translate-x-[calc(-100%-22px)] desktop:translate-y-[10px]">
        {to}
      </div>
    </>
  );
}

/** The payment and its status. Move it by setting `markerTransform` on the ref. */
export function PaymentMarker({
  ref,
  status,
  style,
  testId,
  labelClassName = "-translate-x-1/2",
}: {
  ref: Ref<HTMLDivElement>;
  status: string;
  style: CSSProperties;
  testId: string;
  labelClassName?: string;
}) {
  return (
    <div
      ref={ref}
      data-testid={testId}
      className="pointer-events-none absolute inset-0"
      style={style}
    >
      <div className="absolute -top-[13px] -left-[13px] size-[26px] rounded-full border-4 border-white bg-route" />
      <div
        className={`absolute top-0 left-0 translate-y-[calc(-100%-24px)] rounded-panel bg-route px-3 py-2 text-note leading-[1.2] font-semibold whitespace-nowrap text-white ${labelClassName}`}
      >
        {status}
      </div>
    </div>
  );
}
