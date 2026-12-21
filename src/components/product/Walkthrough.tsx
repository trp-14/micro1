"use client";

import { useId, useState, type ReactNode } from "react";
import { Columns } from "@/components/ui/Columns";
import { Panel } from "@/components/ui/Panel";

export type WalkthroughStep = { name: string; text: string; panel: ReactNode };

/**
 * Steps on one side and the chosen step's panel on the other. Every panel shares one
 * grid cell, so the tallest sets the height and nothing below moves. Without
 * JavaScript, all texts and panels are shown one after another.
 */
export function Walkthrough({ steps }: { steps: WalkthroughStep[] }) {
  const [current, setCurrent] = useState(0);
  const panelsId = useId();

  return (
    <Columns ratio="narrowWide" className="mt-16">
      <ol>
        {steps.map((step, index) => {
          const isCurrent = index === current;
          return (
            <li key={step.name}>
              <button
                type="button"
                onClick={() => setCurrent(index)}
                aria-current={isCurrent ? "step" : undefined}
                aria-controls={panelsId}
                className="block w-full border-t-[1.5px] border-ink py-[18px] text-left"
              >
                <span
                  className={`block text-panel font-semibold font-stretch-[110%] transition-colors duration-300 ${isCurrent ? "text-route-dark" : "text-ink"}`}
                >
                  {step.name}
                </span>
                <span
                  className={`grid transition-[grid-template-rows] duration-400 ease-standard noscript:grid-rows-[1fr] ${isCurrent ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <span
                    className={`min-h-0 overflow-hidden transition-[visibility] duration-400 noscript:visible ${isCurrent ? "visible" : "invisible"}`}
                  >
                    <span className="block max-w-[30em] pt-2">{step.text}</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <Panel className="overflow-hidden">
        <div id={panelsId} className="grid grid-cols-1">
          {steps.map((step, index) => (
            <div
              key={step.name}
              className={`col-start-1 row-start-1 min-w-0 transition-[opacity,translate,visibility] duration-[350ms,450ms,350ms] ease-standard noscript:visible noscript:row-auto noscript:translate-x-0 noscript:pb-9 noscript:opacity-100 ${panelState(index, current)}`}
            >
              {step.panel}
            </div>
          ))}
        </div>
      </Panel>
    </Columns>
  );
}

/** Earlier panels wait on the left and later ones on the right. `invisible` also hides them from screen readers. */
function panelState(index: number, current: number) {
  if (index === current) return "visible translate-x-0 opacity-100";
  return `invisible opacity-0 ${index < current ? "-translate-x-8" : "translate-x-8"}`;
}
