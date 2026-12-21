import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { siteContent } from "@/content/site";
import type { Language } from "@/i18n/languages";

/** The closing call to action and the concept note. */
export function Footer({ lang }: { lang: Language }) {
  const content = siteContent[lang];

  return (
    <>
      <Section tone="route" spacing="closing" label={content.bookDemo}>
        <Container className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <Heading level={2} size="closing" className="max-w-[12.5em]">
            {content.closingHeading}
          </Heading>
          <Button href={`/${lang}/demo`} variant="light" size="large">
            {content.bookDemo}
          </Button>
        </Container>
      </Section>
      <footer>
        <Container className="flex flex-wrap justify-between gap-x-8 gap-y-3 py-9 text-small text-muted">
          <p>{content.conceptNote}</p>
          <p>{content.credit}</p>
        </Container>
      </footer>
    </>
  );
}
