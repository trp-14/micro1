import type { Metadata } from "next";
import { PageShell } from "@/components/site/PageShell";
import { WeekComparison } from "@/components/story/WeekComparison";
import { Columns } from "@/components/ui/Columns";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { customerStoryContent } from "@/content/customerStory";
import { readLanguage } from "@/i18n/readLanguage";
import { pageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/customer-story">): Promise<Metadata> {
  return pageMetadata(await readLanguage(params), "customer-story");
}

export default async function CustomerStoryPage({
  params,
}: PageProps<"/[lang]/customer-story">) {
  const lang = await readLanguage(params);
  const { hero, week, sections, productLink } = customerStoryContent[lang];

  return (
    <PageShell lang={lang} current="customer-story">
      <Section tone="water" spacing="hero">
        <Container>
          <Heading level={1} size="page" className="max-w-[13em]">
            {hero.heading}
          </Heading>
          <p className="mt-7 max-w-[34em] text-lead">{hero.intro}</p>
          <WeekComparison lang={lang} content={week} />
        </Container>
      </Section>

      <Section spacing="article">
        <Container>
          {sections.map((section) => (
            <Columns
              key={section.heading}
              ratio="narrowWide"
              className="border-t-[1.5px] border-ink py-10"
            >
              <Heading level={2} size="article">
                {section.heading}
              </Heading>
              <div className="grid max-w-[34em] gap-[18px] text-medium leading-[1.6]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Columns>
          ))}
          <div className="border-t-[1.5px] border-ink pt-8 text-medium">
            <TextLink href={`/${lang}/product`} spacing="roomy">
              {productLink}
            </TextLink>
          </div>
        </Container>
      </Section>
    </PageShell>
  );
}
