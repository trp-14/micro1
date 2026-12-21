import { Columns } from "@/components/ui/Columns";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import type { HomeContent } from "@/content/home";

export function OpenQuestions({
  id,
  content,
}: {
  id: string;
  content: HomeContent["questions"];
}) {
  return (
    <Section id={id}>
      <Container>
        <Heading level={2} size="section" className="max-w-[15em]">
          {content.heading}
        </Heading>
        <div className="mt-12">
          {content.items.map((item) => (
            <Columns
              key={item.question}
              gap="close"
              align="stretch"
              className="border-t border-line-strong py-7 first:border-t-[1.5px] first:border-ink"
            >
              <Heading level={3} size="question">
                {item.question}
              </Heading>
              <p className="max-w-[34em]">{item.answer}</p>
            </Columns>
          ))}
        </div>
      </Container>
    </Section>
  );
}
