import { DataList, DataRow } from "@/components/ui/DataRow";
import { Panel } from "@/components/ui/Panel";
import type { ProductContent } from "@/content/product";

/** What a supplier sees when they open the payment link. */
export function SupplierView({ content }: { content: ProductContent["supplier"] }) {
  return (
    <Panel padding="none" className="overflow-hidden">
      <svg
        viewBox="0 0 440 150"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-[150px] w-full bg-water"
      >
        <path d="M0 60C60 55 110 90 105 150H0Z" className="fill-water-deep" />
        <path
          d="M-5 90C30 86 60 110 58 155H-5Z"
          strokeWidth="1.5"
          className="fill-sand stroke-ink"
        />
        <path d="M445 -5H320C325 60 380 105 445 110Z" className="fill-water-deep" />
        <path
          d="M445 -5H375C372 30 400 62 445 66Z"
          strokeWidth="1.5"
          className="fill-sand stroke-ink"
        />
        <path
          d="M50 104C130 20 210 150 290 80S350 30 382 30"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          className="stroke-route"
        />
      </svg>
      <div className="p-7">
        <p className="text-small text-muted">{content.received}</p>
        <p className="mb-[18px] text-[2.25rem] leading-[1.2] font-semibold tracking-[-0.02em] font-stretch-[112%]">
          {content.amount}
        </p>
        <DataList>
          <DataRow {...content.status} valueTone="success" />
          <DataRow {...content.invoice} />
        </DataList>
      </div>
    </Panel>
  );
}
