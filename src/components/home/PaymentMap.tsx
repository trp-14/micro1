import { MapShapes, routePath } from "@/components/map/MapShapes";
import type { HomeContent } from "@/content/home";

const portClass = "absolute -m-2 size-4 rounded-full border-3 border-ink bg-white";

/** The payment route, shown in its finished state. Step 5 adds the movement. */
export function PaymentMap({ content }: { content: HomeContent["payment"] }) {
  const finalStage = content.stages.at(-1);

  return (
    <div
      role="img"
      aria-label={content.mapLabel}
      className="relative mt-6 h-65 overflow-hidden desktop:h-105 desktop:overflow-visible"
    >
      {/* Taller than the map, so the northern coast rises behind the heading. */}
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

      <div className="absolute inset-0 [clip-path:inset(0_10%_0_0)]">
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
      </div>

      <div className={`${portClass} top-[71.4%] left-[10.83%]`} />
      <div className={`${portClass} top-[33.3%] left-[90%]`} />
      <div className="absolute top-[71.4%] left-[10.83%] translate-x-[34px] translate-y-[6px] font-bold font-stretch-[112%]">
        {content.from}
      </div>
      <div className="absolute top-[33.3%] left-[90%] translate-x-[calc(-100%-4px)] translate-y-[58px] font-bold font-stretch-[112%] desktop:translate-x-[calc(-100%-22px)] desktop:translate-y-[10px]">
        {content.to}
      </div>

      <div className="absolute top-[33.3%] left-[90%] size-0">
        <div className="absolute -top-[13px] -left-[13px] size-[26px] rounded-full border-4 border-white bg-route" />
        <div className="absolute bottom-6 left-0 -translate-x-1/2 rounded-panel bg-route px-3 py-2 text-note leading-[1.2] font-semibold whitespace-nowrap text-white">
          {finalStage?.name}
        </div>
      </div>
    </div>
  );
}
