"use client";

import { useState } from "react";
import { Panel } from "@/components/ui/Panel";
import type { HomeContent } from "@/content/home";

const rowClass = "flex justify-between gap-4 border-t border-line py-3.5";

/** A sample payment that the visitor can approve, then undo. */
export function ApprovalPanel({
  content,
}: {
  content: HomeContent["controls"]["panel"];
}) {
  const [isApproved, setIsApproved] = useState(false);

  return (
    <Panel padding="small">
      <p className="text-small text-muted">{content.title}</p>
      <p className="text-[2rem] leading-[1.2] font-semibold tracking-[-0.02em] font-stretch-[112%]">
        {content.amount}
      </p>
      <dl className="mt-6">
        <div className={rowClass}>
          <dt>{content.staff}</dt>
          <dd className="font-bold text-success">{content.approved}</dd>
        </div>
        <div className={rowClass}>
          <dt>{content.manager}</dt>
          <dd
            aria-live="polite"
            className={`font-bold transition-colors duration-300 ${isApproved ? "text-success" : "text-route-dark"}`}
          >
            {isApproved ? content.approved : content.waiting}
          </dd>
        </div>
      </dl>
      <button
        type="button"
        onClick={() => setIsApproved(!isApproved)}
        className={`mt-3 min-h-13 w-full rounded-control border-[1.5px] font-semibold transition-[background-color,color,border-color] duration-300 ${isApproved ? "border-ink bg-white text-ink" : "border-route bg-route text-white"}`}
      >
        {isApproved ? content.undo : content.approve}
      </button>
    </Panel>
  );
}
