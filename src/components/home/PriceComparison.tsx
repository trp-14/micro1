"use client";

import { useState, type ReactNode } from "react";
import { Columns } from "@/components/ui/Columns";
import { DataTable } from "@/components/ui/DataTable";
import { Panel } from "@/components/ui/Panel";
import { RangeField } from "@/components/ui/RangeField";
import type { HomeContent } from "@/content/home";
import type { Language } from "@/i18n/languages";
import { formatMoney } from "@/lib/format";
import {
  amountRange,
  arusRate,
  bankFee,
  bankRate,
  comparePrices,
} from "@/lib/priceComparison";

/** The amount slider and the table that follows it. `intro` sits above the slider. */
export function PriceComparison({
  lang,
  content,
  intro,
}: {
  lang: Language;
  content: HomeContent["price"];
  intro: ReactNode;
}) {
  const [amount, setAmount] = useState(amountRange.initial);
  const result = comparePrices(amount);
  const idr = (value: number) => formatMoney("IDR", value, lang);
  const cny = (value: number) => formatMoney("CNY", value, lang);

  return (
    <Columns ratio="narrowWide">
      <div>
        {intro}
        <div className="mt-10">
          <RangeField
            size="large"
            label={content.amountLabel}
            value={amount}
            onChange={setAmount}
            formatValue={idr}
            min={amountRange.min}
            max={amountRange.max}
            step={amountRange.step}
            minLabel={content.minLabel}
            maxLabel={content.maxLabel}
          />
        </div>
      </div>

      <Panel padding="table">
        <DataTable
          variant="comparison"
          emphasizeLastRow
          caption={content.tableCaption}
          columns={[
            { header: content.destination, width: "32%" },
            {
              header: <span className="text-route-dark">{content.arus}</span>,
              width: "34%",
              align: "right",
            },
            { header: content.bank, width: "34%", align: "right" },
          ]}
          rows={[
            [content.fee, idr(result.arusFee), idr(bankFee)],
            [content.rate, idr(arusRate), idr(bankRate)],
            [content.arrives, content.arusArrives, content.bankArrives],
            [
              content.supplierGets,
              <span key="arus" className="text-route-dark">
                {cny(result.arusReceives)}
              </span>,
              cny(result.bankReceives),
            ],
          ]}
        />
        <p
          aria-live="polite"
          className="mt-4 border-t-[1.5px] border-ink px-3 pt-4 text-medium leading-[1.55] font-semibold"
        >
          {content.differenceBefore} {cny(result.difference)} {content.differenceAfter}
        </p>
        <p className="px-3 pt-2 pb-1 text-note text-muted">{content.note}</p>
      </Panel>
    </Columns>
  );
}
