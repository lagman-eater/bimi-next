import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowLeft,
  BadgeCheck,
  FileText,
  Target,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type Props = {
  messages: any;
  lang: Lang;
};

const resultsPdfHref =
  "/pdf/education/expected-results/Цели и результаты обучения  БММИ.pdf";

export default function ExpectedResults({ messages, lang }: Props) {
  const dict = messages.Education.ExpectedResults;

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/${lang}/education`}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur transition-all duration-200 hover:bg-primary/5"
            >
              <ArrowLeft className="h-4 w-4" />
              {dict.BackButton}
            </Link>

            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Link href={`/${lang}`} className="hover:text-primary">
                {dict.Breadcrumbs.Home}
              </Link>
              <span>/</span>
              <Link href={`/${lang}/education`} className="hover:text-primary">
                {dict.Breadcrumbs.Education}
              </Link>
              <span>/</span>
              <span className="font-semibold text-primary">
                {dict.Breadcrumbs.Current}
              </span>
            </div>
          </div>

          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
              {dict.Hero.Eyebrow}
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
              {dict.Hero.Title}
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
              {dict.Hero.Description}
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto mb-8 max-w-6xl rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-md shadow-[#304C9C]/20 md:p-8">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15">
              <Target className="h-8 w-8" />
            </div>

            <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
              {dict.Intro.Title}
            </h2>

            <p className="max-w-4xl text-base leading-8 text-white/85 md:text-lg">
              {dict.Intro.Description}
            </p>
          </div>

          <div className="mx-auto mb-8 grid max-w-6xl gap-5 md:grid-cols-3">
            {dict.Results.map(
              (
                item: {
                  Title: string;
                  Description: string;
                },
                index: number
              ) => (
                <article
                  key={index}
                  className="rounded-[2rem] border border-border bg-background p-6 shadow-sm"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <BadgeCheck className="h-7 w-7" />
                  </div>

                  <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground">
                    {item.Title}
                  </h3>

                  <p className="text-sm leading-7 text-muted-foreground">
                    {item.Description}
                  </p>
                </article>
              )
            )}
          </div>

          <div className="mx-auto max-w-6xl rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                <FileText className="h-8 w-8" />
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#304C9C] text-white">
                <ArrowDownToLine className="h-6 w-6" />
              </div>
            </div>

            <h2 className="mb-3 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              {dict.Document.Title}
            </h2>

            <p className="mb-6 max-w-3xl text-base leading-8 text-muted-foreground">
              {dict.Document.Description}
            </p>

            <Link
              href={resultsPdfHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#304C9C] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#263f86] hover:shadow-lg"
            >
              {dict.Document.Button}
              <FileText className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}