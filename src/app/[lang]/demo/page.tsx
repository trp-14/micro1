import type { Metadata } from "next";
import Link from "next/link";
import { DemoRequestPanel } from "@/components/demo/DemoRequestPanel";
import { Logo } from "@/components/site/Logo";
import { PageContent } from "@/components/site/PageContent";
import { SkipLink } from "@/components/site/SkipLink";
import { Columns } from "@/components/ui/Columns";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Panel } from "@/components/ui/Panel";
import { demoContent } from "@/content/demo";
import { siteContent } from "@/content/site";
import { readLanguage } from "@/i18n/readLanguage";
import { pageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/demo">): Promise<Metadata> {
  return pageMetadata(await readLanguage(params), "demo");
}

/** Has no menu or footer, so the form is the only thing to do here. */
export default async function DemoPage({ params }: PageProps<"/[lang]/demo">) {
  const lang = await readLanguage(params);
  const content = demoContent[lang];
  const site = siteContent[lang];

  return (
    <div className="min-h-dvh bg-water">
      <SkipLink lang={lang} />
      <header>
        <Container className="flex items-center justify-between gap-6 py-[18px]">
          <Logo href={`/${lang}`} label={site.homeLabel} />
          <Link
            href={`/${lang}`}
            className="py-2.5 text-small font-medium underline underline-offset-4 hover:text-route-dark"
          >
            {site.backToHome}
          </Link>
        </Container>
      </header>

      <PageContent>
        <Container className="pt-10 pb-16 desktop:pt-16 desktop:pb-24">
          <Columns gap="wide">
            <div>
              <Heading level={1} size="demo">
                {content.heading}
              </Heading>
              <p className="mt-6 max-w-[30em] text-medium">{content.intro}</p>
              <ol className="mt-10 max-w-[32em]">
                {content.agenda.map((item) => (
                  <li
                    key={item.topic}
                    className="flex gap-5 border-t border-line-on-water py-4 first:border-t-[1.5px] first:border-ink"
                  >
                    <strong className="flex-[0_0_72px] font-bold">{item.time}</strong>
                    <span>{item.topic}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <Panel padding="form" className="min-h-[560px]">
                <DemoRequestPanel content={content} />
              </Panel>
              <p className="mt-5 text-small text-muted-on-water">{site.conceptNote}</p>
            </div>
          </Columns>
        </Container>
      </PageContent>
    </div>
  );
}
