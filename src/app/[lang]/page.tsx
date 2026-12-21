import { PageShell } from "@/components/site/PageShell";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { readLanguage } from "@/i18n/readLanguage";

/** Placeholder until Step 4 builds this page. */
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const lang = await readLanguage(params);

  return (
    <PageShell lang={lang}>
      <Section tone="water">
        <Container>
          <Heading level={1} size="home" className="max-w-[13.5em]">
            Know the cost and arrival time before you pay a supplier
          </Heading>
        </Container>
      </Section>
    </PageShell>
  );
}
