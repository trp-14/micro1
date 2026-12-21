import { PageShell } from "@/components/site/PageShell";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { readLanguage } from "@/i18n/readLanguage";

/** Placeholder until Step 7 builds this page. */
export default async function PricingPage({ params }: PageProps<"/[lang]/pricing">) {
  const lang = await readLanguage(params);

  return (
    <PageShell lang={lang} current="pricing" tone="sand">
      <Section tone="sand">
        <Container>
          <Heading level={1} size="page" className="max-w-[13.5em]">
            Pay 0.5% per payment, with no other fees
          </Heading>
        </Container>
      </Section>
    </PageShell>
  );
}
