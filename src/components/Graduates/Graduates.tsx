// src/components/Graduates/Graduates.tsx

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  ClipboardList,
  GraduationCap,
  Medal,
  Users,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type GraduatesProps = {
  messages: any;
  lang: Lang;
};

const sectionCards = [
  {
    key: "BestGraduates",
    href: "best-graduates",
    icon: Medal,
  },
  {
    key: "Questionnaire",
    href: "questionnaire",
    icon: ClipboardList,
  },
  {
    key: "EmploymentAnalysis",
    href: "employment-analysis",
    icon: BarChart3,
  },
] as const;

export default function Graduates({ messages, lang }: GraduatesProps) {
  const dict = messages.Graduates;

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="mb-5 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
                {dict.Hero.Eyebrow}
              </p>

              <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
                {dict.Hero.Title}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                {dict.Hero.Description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href={`/${lang}/graduates/best-graduates`}
                  className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-[#304C9C] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#263f86] hover:shadow-lg hover:shadow-[#304C9C]/25"
                >
                  {dict.Hero.Button}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href={`/${lang}/graduates/questionnaire`}
                  className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-primary/20 bg-background px-6 py-3 text-sm font-bold text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/5 hover:shadow-md"
                >
                  {dict.Hero.SecondaryButton}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-primary/10 blur-2xl" />

              <div className="relative overflow-hidden rounded-[2rem] border border-border bg-background shadow-xl">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/graduates/_MG_7953.jpg"
                    alt={dict.Hero.ImageAlt}
                    fill
                    priority
                    className="object-cover object-center"
                  />
                </div>
              </div>

              <div className="absolute -bottom-5 left-5 right-5 rounded-[1.5rem] bg-[#304C9C] p-5 text-white shadow-lg shadow-[#304C9C]/20">
                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-1 h-6 w-6 shrink-0" />
                  <p className="text-sm font-semibold leading-6 md:text-base">
                    {dict.Statement.Title}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 pt-10 md:pt-14">
        <div className="container mx-auto">
          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-4 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
              {dict.Intro.Eyebrow}
            </p>

            <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
              {dict.Intro.Title}
            </h2>

            <div className="mx-auto mt-6 max-w-4xl space-y-5 text-base leading-8 text-muted-foreground md:text-lg">
              {dict.Intro.Paragraphs.map((paragraph: string, index: number) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
            {sectionCards.map((card) => {
              const Icon = card.icon;
              const item = dict.Cards[card.key];

              return (
                <Link
                  key={card.key}
                  href={`/${lang}/graduates/${card.href}`}
                  className="group rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-7 w-7" />
                    </div>

                    <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
                  </div>

                  <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground group-hover:text-primary">
                    {item.Title}
                  </h3>

                  <p className="mb-6 text-sm leading-7 text-muted-foreground">
                    {item.Description}
                  </p>

                  <div className="inline-flex items-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 group-hover:bg-[#263f86]">
                    {item.Button}
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Graduation cohorts */}
      <section className="px-4 pb-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">
            {dict.Cohorts.Title}
          </h2>

          <p className="mt-4 text-muted-foreground">
            {dict.Cohorts.Description}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {dict.EmploymentAnalysis.Statistics.Table.Rows.map(
              (row: { Year: string; Total: string }) => (
                <article
                  key={row.Year}
                  className="rounded-2xl border border-border bg-background p-5 shadow-sm"
                >
                  <GraduationCap className="mb-4 h-7 w-7 text-primary" />

                  <h3 className="font-bold">
                    {row.Year}
                  </h3>

                  <p className="mt-3 text-3xl font-extrabold text-primary">
                    {row.Total}
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {dict.Cohorts.CountLabel}
                  </p>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      {/* Graduation gallery */}
      <section
        id="graduation-gallery"
        className="px-4 pb-20"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">
            {dict.Gallery.Title}
          </h2>

          <p className="mt-4 text-muted-foreground">
            {dict.Gallery.Description}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["_MG_7950.jpg","_MG_7953.jpg","_MG_8038.jpg","_MG_8102.jpg","_MG_8061.jpg","_MG_7574.jpg","_MG_7755.jpg","_MG_7931.jpg"].map((name, index) => (
              <a
                key={name}
                href={`/images/graduates/${name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-primary/5"
              >
                <Image
                  src={`/images/graduates/${name}`}
                  alt={`${dict.Gallery.ImageAlt} ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
