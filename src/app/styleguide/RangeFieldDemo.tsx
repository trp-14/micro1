"use client";

import { useState } from "react";
import { RangeField } from "@/components/ui/RangeField";

const formatMillions = (value: number) =>
  `IDR ${(value * 1_000_000).toLocaleString("en-US")}`;

/** Keeps the slider values, because RangeField leaves that to its parent. */
export function RangeFieldDemo() {
  const [average, setAverage] = useState(150);
  const [amount, setAmount] = useState(412.5);

  return (
    <div className="grid gap-10 desktop:grid-cols-2">
      <RangeField
        label="Average payment"
        value={average}
        onChange={setAverage}
        formatValue={formatMillions}
        min={10}
        max={1000}
        step={10}
        minLabel="IDR 10 million"
        maxLabel="IDR 1 billion"
      />
      <RangeField
        size="large"
        label="You send"
        value={amount}
        onChange={setAmount}
        formatValue={formatMillions}
        min={50}
        max={2000}
        step={12.5}
        minLabel="IDR 50 million"
        maxLabel="IDR 2 billion"
      />
    </div>
  );
}
