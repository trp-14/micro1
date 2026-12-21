import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

/** Placeholder until Step 4 builds the Home page. */
export default function HomePage() {
  return (
    <main>
      <Section tone="water">
        <Container>
          <Heading level={1} size="home" className="max-w-[13.5em]">
            Know the cost and arrival time before you pay a supplier
          </Heading>
          <p className="mt-8 text-lead">
            Arus is a concept project, not a real payment service.
          </p>
        </Container>
      </Section>
    </main>
  );
}
