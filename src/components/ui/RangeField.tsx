"use client";

import { useId } from "react";

const sizes = {
  default: "text-amount-small font-stretch-[112%]",
  large: "text-amount font-stretch-[112%] tracking-[-0.02em]",
};

/** A slider with its label, current value and limits. The parent keeps the value. */
export function RangeField({
  label,
  value,
  onChange,
  formatValue,
  min,
  max,
  step,
  minLabel,
  maxLabel,
  size = "default",
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  /** Turns the number into the text people see and hear. */
  formatValue: (value: number) => string;
  min: number;
  max: number;
  step: number;
  minLabel: string;
  maxLabel: string;
  size?: keyof typeof sizes;
}) {
  const id = useId();
  const text = formatValue(value);

  return (
    <div className="@container">
      <label htmlFor={id} className="block font-semibold">
        {label}
      </label>
      {/* The slider already announces this text, so it is hidden here to avoid repeating it. */}
      <div aria-hidden="true" className={`font-semibold tabular-nums ${sizes[size]}`}>
        {text}
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={text}
        onChange={(event) => onChange(Number(event.target.value))}
        className={`h-11 w-full cursor-pointer accent-route ${size === "large" ? "mt-2" : "mt-1"}`}
      />
      <div
        className={`flex justify-between text-note ${size === "large" ? "" : "text-muted"}`}
      >
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}
