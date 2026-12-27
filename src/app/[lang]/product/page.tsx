import type { Metadata } from "next";
import {
  ApprovePanel,
  ClosePanel,
  CreatePanel,
  FollowPanel,
} from "@/components/product/panels";
import { SupplierView } from "@/components/product/SupplierView";
import { Walkthrough } from "@/components/product/Walkthrough";
import { PageShell } from "@/components/site/PageShell";
import { Columns } from "@/components/ui/Columns";
import { Container } from "@/components/ui/Container";
import { DataTable } from "@/components/ui/DataTable";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { homeContent } from "@/content/home";
import { productContent } from "@/content/product";
import { readLanguage } from "@/i18n/readLanguage";
import { pageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/product">): Promise<Metadata> {
  return pageMetadata(await readLanguage(params), "product");
}

export default async function ProductPage({ params }: PageProps<"/[lang]/product">) {
  const lang = await readLanguage(params);
  const content = productContent[lang];
  const { hero, steps, supplier, coverage } = content;
  const { stages } = homeContent[lang].payment;

  return (
    <PageShell lang={lang} current="product">
      <Section tone="water" spacing="heroShort">
        <Container>
          <Heading level={1} size="page" className="max-w-[13em]">
            {hero.heading}
          </Heading>
          <p className="mt-7 max-w-[32em] text-lead">{hero.intro}</p>
          <Walkthrough
            steps={[
              { ...steps.create, panel: <CreatePanel content={content.createPanel} /> },
              {
                ...steps.approve,
                panel: <ApprovePanel content={content.approvePanel} />,
              },
              {
                ...steps.follow,
                panel: <FollowPanel content={content.followPanel} stages={stages} />,
              },
              { ...steps.close, panel: <ClosePanel content={content.closePanel} /> },
            ]}
          />
        </Container>
      </Section>

      <Section tone="sand">
        <Container>
          <Columns ratio="wideNarrow" align="center">
            <div>
              <Heading level={2} size="section">
                {supplier.heading}
              </Heading>
              <p className="mt-5 max-w-[32em]">{supplier.text}</p>
              <p className="mt-4 max-w-[32em]">{supplier.privacy}</p>
            </div>
            <SupplierView content={supplier} />
          </Columns>
        </Container>
      </Section>

      <Section>
        <Container>
          <Columns ratio="narrowWide">
            <div>
              <Heading level={2} size="section">
                {coverage.heading}
              </Heading>
              <p className="mt-5 max-w-[28em]">{coverage.text}</p>
              <p className="mt-4 text-small text-muted">{coverage.note}</p>
            </div>
            <DataTable
              caption={coverage.tableCaption}
              columns={[
                { header: coverage.columns.country, width: "36%" },
                { header: coverage.columns.currency, width: "24%" },
                { header: coverage.columns.arrives, width: "40%", align: "right" },
              ]}
              rows={coverage.countries}
            />
          </Columns>
        </Container>
      </Section>
    </PageShell>
  );
}
