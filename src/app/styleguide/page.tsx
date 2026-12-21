import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Columns } from "@/components/ui/Columns";
import { Container } from "@/components/ui/Container";
import { DataList, DataRow } from "@/components/ui/DataRow";
import { DataTable } from "@/components/ui/DataTable";
import { Faq } from "@/components/ui/Faq";
import { Heading } from "@/components/ui/Heading";
import { Panel } from "@/components/ui/Panel";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { RangeFieldDemo } from "./RangeFieldDemo";

const mainColors = [
  "ink",
  "white",
  "water",
  "water-mid",
  "water-deep",
  "sand",
  "route",
  "route-dark",
  "muted",
  "line",
  "line-strong",
  "line-dark",
  "field",
  "success",
];

const secondaryColors = [
  "muted-on-water",
  "muted-on-ink",
  "line-on-water",
  "step-idle",
  "bar-track",
  "error-surface",
  "error-ink",
];

const headings = [
  ["home", "Know the cost before you pay"],
  ["page", "Create, approve and follow"],
  ["campaign", "Before Lunar New Year"],
  ["demo", "See what it would cost"],
  ["closing", "Bring one real invoice"],
  ["chapter", "Two people approve it"],
  ["section", "Where you can pay"],
  ["teaser", "An importer stops chasing slips"],
  ["article", "They moved one supplier first"],
  ["question", "Where is the money now?"],
  ["panel", "New payment"],
  ["item", "The final invoice"],
] as const;

function Swatches({ names }: { names: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-4 desktop:grid-cols-7">
      {names.map((name) => (
        <li key={name} className="text-note">
          <span
            className="mb-2 block h-16 rounded-panel border border-line"
            style={{ background: `var(--color-${name})` }}
          />
          {name}
        </li>
      ))}
    </ul>
  );
}

function Example({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-14">
      <Heading level={2} size="item" className="mb-6">
        {title}
      </Heading>
      {children}
    </div>
  );
}

export default function StyleguidePage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main>
      <Section>
        <Container>
          <Heading level={1} size="page">
            Styleguide
          </Heading>
          <p className="mt-6 max-w-[34em] text-lead">
            Every shared component in one place. This page exists only in development.
          </p>

          <Example title="Main colors">
            <Swatches names={mainColors} />
          </Example>
          <Example title="Secondary colors">
            <Swatches names={secondaryColors} />
          </Example>

          <Example title="Heading">
            <div className="grid gap-6">
              {headings.map(([size, text]) => (
                <div key={size} data-heading={size}>
                  <p className="text-note text-muted">{size}</p>
                  <Heading level={3} size={size}>
                    {text}
                  </Heading>
                </div>
              ))}
            </div>
          </Example>

          <Example title="Button">
            <div className="flex flex-wrap items-center gap-6">
              <Button href="#">Book a demo</Button>
              <Button href="#" size="compact">
                Compact
              </Button>
              <Button variant="payment">Approve payment</Button>
              <Button variant="outline" size="medium">
                Start again
              </Button>
            </div>
            <div className="mt-6 max-w-[24em]">
              <Button type="submit" size="field">
                Field size, full width
              </Button>
            </div>
          </Example>

          <Example title="TextLink">
            <TextLink href="#">See pricing</TextLink>
          </Example>

          <Example title="Columns">
            <Columns ratio="narrowWide">
              <p className="border-t border-line-strong pt-4">Narrow column</p>
              <p className="border-t border-line-strong pt-4">Wide column</p>
            </Columns>
          </Example>

          <Example title="RangeField">
            <RangeFieldDemo />
          </Example>

          <Example title="DataTable, list">
            <DataTable
              caption="Sample arrival times by country"
              columns={[
                { header: "Country", width: "36%" },
                { header: "Currency", width: "24%" },
                { header: "Usually arrives", width: "40%", align: "right" },
              ]}
              rows={[
                ["China", "CNY", "Same day"],
                ["Thailand", "THB", "Next working day"],
              ]}
            />
          </Example>

          <Example title="Faq">
            <Faq
              name="styleguide-faq"
              items={[
                {
                  question: "Does my supplier need an Arus account?",
                  answer:
                    "No. They receive the money in their usual bank account, plus a link to follow the payment.",
                },
                {
                  question: "Can I pay many suppliers at once?",
                  answer:
                    "Yes. Upload a spreadsheet, check the total cost, then approve the whole batch or remove single payments.",
                },
              ]}
            />
          </Example>
        </Container>
      </Section>

      <Section tone="sand">
        <Container>
          <Heading level={2} size="item" className="mb-6">
            Panel and DataRow on sand
          </Heading>
          <div className="grid gap-8 desktop:grid-cols-2">
            <Panel>
              <Heading level={3} size="panel" className="mb-[18px]">
                New payment
              </Heading>
              <DataList>
                <DataRow label="Invoice" value="INV-2026-118.pdf" />
                <DataRow
                  label="Finance staff"
                  value="Approved at 08:51"
                  valueTone="success"
                />
                <DataRow label="Supplier gets" value="CNY 182,417" valueTone="payment" />
              </DataList>
            </Panel>
            <Panel padding="table">
              <DataTable
                variant="comparison"
                caption="Sample price comparison"
                columns={[
                  { header: "To Shenzhen", width: "32%" },
                  {
                    header: <span className="text-route-dark">Arus</span>,
                    width: "34%",
                    align: "right",
                  },
                  { header: "Sample bank", width: "34%", align: "right" },
                ]}
                rows={[
                  ["Fee", "IDR 2,062,500", "IDR 350,000"],
                  ["Arrives", "Same day", "2 to 4 days"],
                ]}
              />
            </Panel>
          </div>
        </Container>
      </Section>

      <Section tone="ink">
        <Container>
          <Heading level={2} size="item" className="mb-6">
            On ink, with a white focus ring
          </Heading>
          <DataList>
            <DataRow variant="onInk" label="You send" value="IDR 412,500,000" />
            <DataRow variant="totalOnInk" label="Supplier gets" value="CNY 182,417" />
          </DataList>
          <div className="mt-8">
            <Button href="#" variant="sand" size="large">
              Sand button
            </Button>
          </div>
        </Container>
      </Section>

      <Section tone="route">
        <Container>
          <Heading level={2} size="item" className="mb-6">
            On route, with a white focus ring
          </Heading>
          <Button href="#" variant="light" size="large">
            Light button
          </Button>
        </Container>
      </Section>
    </main>
  );
}
