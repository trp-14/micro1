"use client";

import { useState } from "react";
import { Columns } from "@/components/ui/Columns";
import { DataList, DataRow } from "@/components/ui/DataRow";
import { Panel } from "@/components/ui/Panel";
import { RangeField } from "@/components/ui/RangeField";
import type { PricingContent } from "@/content/pricing";
import type { Language } from "@/i18n/languages";
import { formatMoney } from "@/lib/format";
import { averagePaymentRange, monthlyPrice, paymentCountRange } from "@/lib/monthlyPrice";

/** Two sliders and the monthly cost they add up to. */
export function PriceCalculator({
  lang,
  content,
}: {
  lang: Language;
  content: PricingContent["calculator"];
}) {
  const [count, setCount] = useState(paymentCountRange.initial);
  const [average, setAverage] = useState(averagePaymentRange.initial);
  const price = monthlyPrice(count, average);
  const idr = (value: number) => formatMoney("IDR", value, lang);

  return (
    <Panel padding="large" className="mt-14">
      <Columns align="center">
        <div className="grid gap-8">
          <RangeField
            label={content.count.label}
            value={count}
            onChange={setCount}
            formatValue={(value) =>
              `${value} ${value === 1 ? content.count.one : content.count.many}`
            }
            min={paymentCountRange.min}
            max={paymentCountRange.max}
            step={paymentCountRange.step}
            minLabel={content.count.minLabel}
            maxLabel={content.count.maxLabel}
          />
          <RangeField
            label={content.average.label}
            value={average}
            onChange={setAverage}
            formatValue={idr}
            min={averagePaymentRange.min}
            max={averagePaymentRange.max}
            step={averagePaymentRange.step}
            minLabel={content.average.minLabel}
            maxLabel={content.average.maxLabel}
          />
        </div>

        <div className="@container">
          <p className="font-semibold">{content.monthlyCost}</p>
          <p
            aria-live="polite"
            className="text-total font-semibold tracking-[-0.03em] text-route-dark tabular-nums font-stretch-[112%]"
          >
            {idr(price.monthlyCost)}
          </p>
          <div className="mt-7">
            <DataList>
              <DataRow label={content.totalSent} value={idr(price.totalSent)} />
              <DataRow label={content.feePerPayment} value={idr(price.feePerPayment)} />
            </DataList>
          </div>
        </div>
      </Columns>
    </Panel>
  );
}
