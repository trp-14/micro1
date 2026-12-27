import type { Metadata } from "next";
import { ApprovalPanel } from "@/components/home/ApprovalPanel";
import { Hero } from "@/components/home/Hero";
import { OpenQuestions } from "@/components/home/OpenQuestions";
import { PriceComparison } from "@/components/home/PriceComparison";
import { MapBackdrop, RouteLine } from "@/components/map/MapParts";
import { ScrollStory } from "@/components/scroll-story/ScrollStory";
import { PageShell } from "@/components/site/PageShell";
import { Columns } from "@/components/ui/Columns";
import { Container } from "@/components/ui/Container";
import { Faq } from "@/components/ui/Faq";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { homeContent } from "@/content/home";
import { readLanguage } from "@/i18n/readLanguage";
import { pageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  return pageMetadata(await readLanguage(params), "");
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const lang = await readLanguage(params);
  const content = homeContent[lang];
  const { price, controls, story, faq } = content;

  return (
    <PageShell lang={lang}>
      <Hero lang={lang} content={content} />

      <ScrollStory
        content={content.scrollStory}
        places={{ from: content.payment.from, to: content.payment.to }}
        nextSection="open-questions"
        backdrop={<MapBackdrop />}
        route={<RouteLine />}
      />

      <OpenQuestions id="open-questions" content={content.questions} />

      <Section id="price" tone="sand">
        <Container>
          <PriceComparison
            lang={lang}
            content={price}
            intro={
              <>
                <Heading level={2} size="section">
                  {price.heading}
                </Heading>
                <p className="mt-5 max-w-[30em]">{price.intro}</p>
              </>
            }
          />
        </Container>
      </Section>

      <Section id="controls" tone="ink">
        <Container>
          <Columns ratio="wideNarrow" align="center">
            <div>
              <Heading level={2} size="section">
                {controls.heading}
              </Heading>
              <p className="mt-5 max-w-[34em] text-water">{controls.intro}</p>
              <ul className="mt-8 max-w-[34em]">
                {controls.points.map((point) => (
                  <li key={point} className="border-t border-line-dark py-3.5">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <ApprovalPanel content={controls.panel} />
          </Columns>
        </Container>
      </Section>

      <Section tone="water">
        <Container>
          <Columns ratio="wideNarrow" align="end">
            <Heading level={2} size="teaser">
              {story.heading}
            </Heading>
            <div>
              <p>{story.text}</p>
              <p className="mt-4 text-small text-muted-on-water">{story.note}</p>
              <div className="mt-2">
                <TextLink href={`/${lang}/customer-story`}>{story.link}</TextLink>
              </div>
            </div>
          </Columns>
        </Container>
      </Section>

      <Section id="questions">
        <Container>
          <Columns ratio="narrowWide">
            <Heading level={2} size="section">
              {faq.heading}
            </Heading>
            <Faq name="home-faq" items={faq.items} />
          </Columns>
        </Container>
      </Section>
    </PageShell>
  );
}
