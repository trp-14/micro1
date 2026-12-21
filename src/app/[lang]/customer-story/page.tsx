import { PageShell } from "@/components/site/PageShell";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { readLanguage } from "@/i18n/readLanguage";

/** Placeholder until Step 8 builds this page. */
export default async function CustomerStoryPage({
  params,
}: PageProps<"/[lang]/customer-story">) {
  const lang = await readLanguage(params);

  return (
    <PageShell lang={lang} current="customer-story">
      <Section tone="water">
        <Container>
          <Heading level={1} size="page" className="max-w-[13.5em]">
            Friday afternoons are no longer for matching bank slips
          </Heading>
        </Container>
      </Section>
    </PageShell>
  );
}
