import { Button } from "@/components/ui/Button";
import { Columns } from "@/components/ui/Columns";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { TextLink } from "@/components/ui/TextLink";
import type { HomeContent } from "@/content/home";
import type { Language } from "@/i18n/languages";
import { PaymentMap } from "./PaymentMap";

export function Hero({ lang, content }: { lang: Language; content: HomeContent }) {
  const { hero, payment } = content;
  const finalStage = payment.stages.length - 1;

  return (
    <section className="overflow-hidden bg-water">
      <Container className="relative z-1 pt-16">
        <Heading level={1} size="home" className="max-w-[13.5em]">
          {hero.heading}
        </Heading>
        <Columns gap="close" align="end" className="mt-8">
          <p className="max-w-[32em] text-lead leading-[1.5]">{hero.intro}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={`/${lang}/demo`}>{hero.bookDemo}</Button>
            <TextLink href={`/${lang}/pricing`} spacing="roomy">
              {hero.seePricing}
            </TextLink>
          </div>
        </Columns>
      </Container>

      <PaymentMap content={payment} />

      <div className="border-t-[1.5px] border-ink bg-white">
        <Container className="pt-6 pb-8">
          <p className="mb-3 flex min-h-11 items-center text-small">
            <span>
              {payment.sampleLabel} <strong>{payment.sampleAmount}</strong>{" "}
              {payment.sampleRest}
            </span>
          </p>
          <ol className="grid grid-cols-1 desktop:grid-cols-4 desktop:gap-5">
            {payment.stages.map((stage, index) => (
              <li key={stage.name} className="flex flex-col pb-3.5">
                <span className="mb-3.5 block h-1 bg-route" />
                <span
                  className={`text-medium leading-[1.55] font-semibold font-stretch-[108%] ${index === finalStage ? "text-route-dark" : ""}`}
                >
                  {stage.name}
                </span>
                <span className="text-small text-muted">
                  {stage.time}. {stage.note}
                </span>
              </li>
            ))}
          </ol>
        </Container>
      </div>
    </section>
  );
}
