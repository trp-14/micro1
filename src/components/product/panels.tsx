import { DataList, DataRow } from "@/components/ui/DataRow";
import { DataTable } from "@/components/ui/DataTable";
import { Heading } from "@/components/ui/Heading";
import type { HomeContent } from "@/content/home";
import type { ProductContent } from "@/content/product";

function PanelHeading({ children }: { children: string }) {
  return (
    <Heading level={2} size="panel" className="mb-[18px]">
      {children}
    </Heading>
  );
}

export function CreatePanel({ content }: { content: ProductContent["createPanel"] }) {
  return (
    <>
      <PanelHeading>{content.heading}</PanelHeading>
      <DataList>
        {content.rows.map((row) => (
          <DataRow key={row.label} {...row} />
        ))}
        <DataRow {...content.result} valueTone="payment" valueSize="large" />
      </DataList>
    </>
  );
}

export function ApprovePanel({ content }: { content: ProductContent["approvePanel"] }) {
  return (
    <>
      <PanelHeading>{content.heading}</PanelHeading>
      <DataList>
        {content.approvals.map((row) => (
          <DataRow key={row.label} {...row} valueTone="success" />
        ))}
        <DataRow {...content.limit} />
      </DataList>
      <p className="border-t border-line pt-4">{content.note}</p>
    </>
  );
}

/** Uses the same stages as the map on Home, so the two always agree. */
export function FollowPanel({
  content,
  stages,
}: {
  content: ProductContent["followPanel"];
  stages: HomeContent["payment"]["stages"];
}) {
  return (
    <>
      <PanelHeading>{content.heading}</PanelHeading>
      <ol>
        {stages.map((stage) => (
          <li
            key={stage.name}
            className="grid grid-cols-[18px_56px_minmax(0,1fr)] items-start gap-3.5 py-[11px]"
          >
            <span aria-hidden="true" className="mt-1.5 size-4 rounded-full bg-route" />
            <span className="tabular-nums">{stage.time}</span>
            <span>
              <strong className="font-semibold">{stage.name}</strong>
              <br />
              <span className="text-small text-muted">{stage.note}</span>
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}

export function ClosePanel({ content }: { content: ProductContent["closePanel"] }) {
  const { columns } = content;

  return (
    <>
      <PanelHeading>{content.heading}</PanelHeading>
      <DataTable
        variant="compact"
        caption={content.tableCaption}
        columns={[
          { header: columns.invoice, width: "36%" },
          { header: columns.date, width: "26%" },
          { header: columns.sent, width: "38%", align: "right" },
        ]}
        rows={content.payments}
      />
      <p className="flex justify-between border-t-[1.5px] border-ink px-2 py-4 font-bold">
        <span>{content.total.label}</span> <span>{content.total.value}</span>
      </p>
      <p className="px-2 text-small text-muted">{content.note}</p>
    </>
  );
}
