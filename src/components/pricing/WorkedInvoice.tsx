import { DataList, DataRow } from "@/components/ui/DataRow";
import type { PricingContent } from "@/content/pricing";
import type { Language } from "@/i18n/languages";
import { formatMoney } from "@/lib/format";
import { amountRange, arusRate, comparePrices } from "@/lib/priceComparison";

/** The sample payment from Home, line by line. It uses the same calculation, so the two always agree. */
export function WorkedInvoice({
  lang,
  content,
}: {
  lang: Language;
  content: PricingContent["invoice"];
}) {
  const amount = amountRange.initial;
  const { arusFee, arusReceives } = comparePrices(amount);
  const idr = (value: number) => formatMoney("IDR", value, lang);

  return (
    <DataList>
      <DataRow variant="onInk" label={content.youSend} value={idr(amount)} />
      <DataRow variant="onInk" label={content.fee} value={`- ${idr(arusFee)}`} />
      <DataRow
        variant="onInk"
        label={content.leftToConvert}
        value={idr(amount - arusFee)}
      />
      <DataRow variant="onInk" label={content.rate} value={idr(arusRate)} />
      <DataRow
        variant="totalOnInk"
        label={content.supplierGets}
        value={formatMoney("CNY", arusReceives, lang)}
      />
    </DataList>
  );
}
