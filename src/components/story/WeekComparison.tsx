"use client";

import { useState } from "react";
import { Panel } from "@/components/ui/Panel";
import type { CustomerStoryContent } from "@/content/customerStory";
import type { Language } from "@/i18n/languages";
import { formatNumber } from "@/lib/format";
import { barLength, totalHours, workWeek, type Week } from "@/lib/workWeek";

type Props = { lang: Language; content: CustomerStoryContent["week"] };

/** Switches between a week before Arus and a week with it. */
export function WeekComparison({ lang, content }: Props) {
  const [week, setWeek] = useState<Week>("before");

  return (
    <Panel padding="wide" className="mt-14">
      <p className="mb-2 hidden font-semibold noscript:block">{content.before}</p>
      <div className="flex flex-wrap items-center justify-between gap-5">
        <WeekTotal lang={lang} content={content} week={week} />
        <div
          role="group"
          aria-label={content.switchLabel}
          className="relative grid grid-cols-[repeat(2,minmax(0,132px))] rounded-control border-[1.5px] border-ink noscript:hidden"
        >
          {/* Only the sliding background is clipped, so focus rings stay whole. */}
          <span
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden rounded-[4.5px]"
          >
            <span
              className={`block h-full w-1/2 bg-ink transition-[translate] duration-400 ease-standard ${week === "before" ? "translate-x-0" : "translate-x-full"}`}
            />
          </span>
          {(["before", "withArus"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === week}
              onClick={() => setWeek(option)}
              className={`relative min-h-[46px] text-small font-semibold transition-[color] duration-300 focus-visible:z-10 ${option === week ? "text-white" : "text-ink"}`}
            >
              {content[option]}
            </button>
          ))}
        </div>
      </div>
      <WeekDays lang={lang} content={content} week={week} />

      {/* The switch needs JavaScript, so without it the second week is shown below. */}
      <noscript>
        <div className="mt-10">
          <p className="mb-2 font-semibold text-route-dark">{content.withArus}</p>
          <WeekTotal lang={lang} content={content} week="withArus" />
          <WeekDays lang={lang} content={content} week="withArus" />
        </div>
      </noscript>
    </Panel>
  );
}

function WeekTotal({ lang, content, week }: Props & { week: Week }) {
  return (
    <p aria-live="polite" className="text-panel font-semibold font-stretch-[110%]">
      {formatNumber(totalHours(week), lang)} {content.hours} {content.totalAfter}
    </p>
  );
}

function WeekDays({ lang, content, week }: Props & { week: Week }) {
  return (
    <ul className="mt-6">
      {workWeek.map((entry) => {
        const day = content.days[entry.day];
        const hours = entry[week];
        return (
          <li
            key={entry.day}
            className="grid grid-cols-1 items-center gap-x-7 gap-y-2 border-t border-line py-[15px] desktop:grid-cols-[110px_minmax(0,1fr)_minmax(0,340px)]"
          >
            <strong className="font-semibold">{day.name}</strong>
            <span aria-hidden="true" className="block h-[22px] bg-bar-track">
              <span
                className={`block h-full origin-left transition-[scale,background-color] duration-[600ms,400ms] ease-standard ${week === "before" ? "bg-ink" : "bg-route"}`}
                style={{ scale: `${barLength(hours)} 1` }}
              />
            </span>
            <span>
              {hours > 0 && `${describeHours(hours, content, lang)}. `}
              {day[week]}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function describeHours(hours: number, content: Props["content"], lang: Language) {
  if (hours === 0.5) return content.halfHour;
  if (hours === 1) return content.oneHour;
  return `${formatNumber(hours, lang)} ${content.hours}`;
}
