import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  BarChart3,
  BriefcaseBusiness,
  ClipboardCheck,
  FileText,
  GraduationCap,
  LineChart,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type EmploymentAnalysisProps = {
  messages: any;
  lang: Lang;
};

const summaryStats = [
  {
    key: "Total",
    value: "185",
  },
  {
    key: "India",
    value: "182",
  },
  {
    key: "Pakistan",
    value: "2",
  },
  {
    key: "Bangladesh",
    value: "1",
  },
] as const;

export default function EmploymentAnalysis({
  messages,
  lang,
}: EmploymentAnalysisProps) {
  const dict = messages.Graduates.EmploymentAnalysis;

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/${lang}/graduates`}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur transition-all duration-200 hover:bg-primary/5"
            >
              <ArrowLeft className="h-4 w-4" />
              {dict.BackButton}
            </Link>

            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Link
                href={`/${lang}`}
                className="transition-colors hover:text-primary"
              >
                {dict.Breadcrumbs.Home}
              </Link>
              <span>/</span>
              <Link
                href={`/${lang}/graduates`}
                className="transition-colors hover:text-primary"
              >
                {dict.Breadcrumbs.Graduates}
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
          <div className="mx-auto mb-8 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {summaryStats.map((stat) => (
              <div
                key={stat.key}
                className="rounded-[2rem] border border-border bg-background p-6 text-center shadow-sm"
              >
                <p className="text-4xl font-extrabold tracking-tight text-primary">
                  {stat.value}
                </p>

                <p className="mt-2 text-sm font-semibold leading-6 text-muted-foreground">
                  {dict.SummaryStats[stat.key]}
                </p>
              </div>
            ))}
          </div>

          <div className="mx-auto max-w-6xl space-y-8">
            <section className="rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-md shadow-[#304C9C]/20 md:p-8">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15">
                <FileText className="h-8 w-8" />
              </div>

              <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
                {dict.Report.Title}
              </h2>

              <div className="space-y-5 text-base leading-8 text-white/85 md:text-lg">
                {dict.Report.Paragraphs.map(
                  (paragraph: string, index: number) => (
                    <p key={index}>{paragraph}</p>
                  )
                )}
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {dict.Report.Highlights.map(
                  (
                    item: {
                      Value: string;
                      Label: string;
                    },
                    index: number
                  ) => (
                    <div
                      key={index}
                      className="rounded-2xl bg-white/10 p-5 backdrop-blur"
                    >
                      <p className="text-3xl font-extrabold text-white">
                        {item.Value}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-white/75">
                        {item.Label}
                      </p>
                    </div>
                  )
                )}
              </div>
            </section>

            <section className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <BriefcaseBusiness className="h-7 w-7" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                    {dict.Monitoring.Title}
                  </h2>

                  <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground md:text-base">
                    {dict.Monitoring.Description}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {dict.Monitoring.Stages.map((stage: string, index: number) => (
                  <div
                    key={index}
                    className="flex gap-3 rounded-2xl bg-primary/5 p-5 text-sm leading-7 text-muted-foreground md:text-base"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-bold text-white">
                      {index + 1}
                    </div>
                    <span>{stage}</span>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-base leading-8 text-muted-foreground">
                {dict.Monitoring.Final}
              </p>
            </section>

            <section className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <BarChart3 className="h-7 w-7" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                    {dict.Statistics.Title}
                  </h2>

                  <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground md:text-base">
                    {dict.Statistics.Description}
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-border">
                <div className="hidden bg-primary/5 px-5 py-4 text-sm font-bold text-primary md:grid md:grid-cols-[1.2fr_1fr_1.3fr_0.5fr]">
                  <div>{dict.Statistics.Table.Headers.Year}</div>
                  <div>{dict.Statistics.Table.Headers.Total}</div>
                  <div>{dict.Statistics.Table.Headers.Passed}</div>
                  <div>{dict.Statistics.Table.Headers.Percent}</div>
                </div>

                <div className="divide-y divide-border bg-background">
                  {dict.Statistics.Table.Rows.map(
                    (
                      row: {
                        Year: string;
                        Total: string;
                        Passed: string;
                        Percent: string;
                      },
                      index: number
                    ) => (
                      <div
                        key={index}
                        className="grid gap-3 px-5 py-5 text-sm text-muted-foreground md:grid-cols-[1.2fr_1fr_1.3fr_0.5fr] md:items-center"
                      >
                        <div>
                          <p className="mb-1 text-xs font-bold uppercase tracking-wide text-primary md:hidden">
                            {dict.Statistics.Table.Headers.Year}
                          </p>
                          <p className="font-semibold text-foreground">
                            {row.Year}
                          </p>
                        </div>

                        <div>
                          <p className="mb-1 text-xs font-bold uppercase tracking-wide text-primary md:hidden">
                            {dict.Statistics.Table.Headers.Total}
                          </p>
                          {row.Total}
                        </div>

                        <div>
                          <p className="mb-1 text-xs font-bold uppercase tracking-wide text-primary md:hidden">
                            {dict.Statistics.Table.Headers.Passed}
                          </p>
                          {row.Passed}
                        </div>

                        <div>
                          <p className="mb-1 text-xs font-bold uppercase tracking-wide text-primary md:hidden">
                            {dict.Statistics.Table.Headers.Percent}
                          </p>
                          <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                            {row.Percent}
                          </span>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </section>

            {/* <section className="grid gap-5 md:grid-cols-3">
              {dict.BottomCards.map(
                (
                  card: {
                    Title: string;
                    Description: string;
                  },
                  index: number
                ) => {
                  const icons = [GraduationCap, BadgeCheck, LineChart];
                  const Icon = icons[index] || ClipboardCheck;

                  return (
                    <div
                      key={index}
                      className="rounded-[2rem] border border-border bg-background p-6 shadow-sm"
                    >
                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Icon className="h-7 w-7" />
                      </div>

                      <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground">
                        {card.Title}
                      </h3>

                      <p className="text-sm leading-7 text-muted-foreground">
                        {card.Description}
                      </p>
                    </div>
                  );
                }
              )}
            </section> */}
          </div>
        </div>
      </section>
    </div>
  );
}