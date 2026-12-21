import { PageShell } from "@/components/site/PageShell";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { readLanguage } from "@/i18n/readLanguage";

/** Placeholder until Step 6 builds this page. */
export default async function ProductPage({ params }: PageProps<"/[lang]/product">) {
  const lang = await readLanguage(params);

  return (
    <PageShell lang={lang} current="product">
      <Section tone="water">
        <Container>
          <Heading level={1} size="page" className="max-w-[13.5em]">
            Create, approve and follow every payment in one place
          </Heading>
        </Container>
      </Section>
    </PageShell>
  );
}
