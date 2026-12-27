import type { Metadata } from "next";
import { PriceCalculator } from "@/components/pricing/PriceCalculator";
import { WorkedInvoice } from "@/components/pricing/WorkedInvoice";
import { PageShell } from "@/components/site/PageShell";
import { Columns } from "@/components/ui/Columns";
import { Container } from "@/components/ui/Container";
import { DataTable } from "@/components/ui/DataTable";
import { Faq } from "@/components/ui/Faq";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { pricingContent } from "@/content/pricing";
import { readLanguage } from "@/i18n/readLanguage";
import { formatMoney } from "@/lib/format";
import { pageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/pricing">): Promise<Metadata> {
  return pageMetadata(await readLanguage(params), "pricing");
}

export default async function PricingPage({ params }: PageProps<"/[lang]/pricing">) {
  const lang = await readLanguage(params);
  const { hero, calculator, extras, invoice, faq } = pricingContent[lang];
  const free = formatMoney("IDR", 0, lang);

  return (
    <PageShell lang={lang} current="pricing" tone="sand">
      <Section tone="sand" spacing="hero">
        <Container>
          <Heading level={1} size="page" className="max-w-[12em]">
            {hero.heading}
          </Heading>
          <p className="mt-7 max-w-[32em] text-lead">{hero.intro}</p>
          <PriceCalculator lang={lang} content={calculator} />
        </Container>
      </Section>

      <Section>
        <Container>
          <Columns ratio="narrowWide">
            <div>
              <Heading level={2} size="section">
                {extras.heading}
              </Heading>
              <p className="mt-5 max-w-[28em]">{extras.text}</p>
            </div>
            <DataTable
              caption={extras.tableCaption}
              columns={[
                { header: extras.columns.situation, width: "66%" },
                { header: extras.columns.youPay, width: "34%", align: "right" },
              ]}
              rows={extras.situations.map((situation) => [situation, free])}
            />
          </Columns>
        </Container>
      </Section>

      <Section tone="ink">
        <Container>
          <Columns align="center">
            <div>
              <Heading level={2} size="section">
                {invoice.heading}
              </Heading>
              <p className="mt-5 max-w-[30em] text-water">{invoice.text}</p>
              <p className="mt-4 text-small text-muted-on-ink">{invoice.note}</p>
            </div>
            <WorkedInvoice lang={lang} content={invoice} />
          </Columns>
        </Container>
      </Section>

      <Section>
        <Container>
          <Columns ratio="narrowWide">
            <Heading level={2} size="section">
              {faq.heading}
            </Heading>
            <Faq name="price-faq" items={faq.items} />
          </Columns>
        </Container>
      </Section>
    </PageShell>
  );
}
