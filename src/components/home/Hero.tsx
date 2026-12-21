import { MapShapes } from "@/components/map/MapShapes";
import { Button } from "@/components/ui/Button";
import { Columns } from "@/components/ui/Columns";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { TextLink } from "@/components/ui/TextLink";
import type { HomeContent } from "@/content/home";
import type { Language } from "@/i18n/languages";
import { routePath } from "@/lib/paymentRoute";
import { PaymentTracker } from "./PaymentTracker";

export function Hero({ lang, content }: { lang: Language; content: HomeContent }) {
  const { hero, payment } = content;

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

      <PaymentTracker content={payment}>
        {/* Taller than the map, so the northern coast rises behind the heading. */}
        <svg
          viewBox="0 -380 1200 800"
          preserveAspectRatio="none"
          className="absolute top-[-90.476%] left-0 h-[190.476%] w-full"
        >
          <MapShapes />
          <path
            d={routePath}
            fill="none"
            strokeWidth="2"
            strokeDasharray="3 9"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="stroke-ink"
          />
        </svg>
      </PaymentTracker>
    </section>
  );
}
