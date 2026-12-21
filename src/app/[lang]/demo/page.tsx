import { PageShell } from "@/components/site/PageShell";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { readLanguage } from "@/i18n/readLanguage";

/** Placeholder until Step 9 builds this page. */
export default async function DemoPage({ params }: PageProps<"/[lang]/demo">) {
  const lang = await readLanguage(params);

  return (
    <PageShell lang={lang}>
      <Section tone="water">
        <Container>
          <Heading level={1} size="demo" className="max-w-[13.5em]">
            See what your next supplier payment would cost
          </Heading>
        </Container>
      </Section>
    </PageShell>
  );
}
