import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowLeft,
  BadgeCheck,
  Building2,
  FileText,
  Globe2,
  GraduationCap,
  Handshake,
  Hospital,
  Plane,
  Stethoscope,
  Users,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type AcademicMobilityProps = {
  messages: any;
  lang: Lang;
};

const baseHref = "/pdf/education/academic-mobility";

const documents = [
  {
    key: "StrategicPlan",
    href: `${baseHref}/Стратегический план.pdf`,
    icon: FileText,
  },
  {
    key: "AcademicMobilityRegulation",
    href: `${baseHref}/положение об академ мобильности.pdf`,
    icon: Plane,
  },
  {
    key: "CooperationAgreement",
    href: `${baseHref}/Договор.pdf`,
    icon: Handshake,
  },
  {
    key: "AstrakhanAgreement",
    href: `${baseHref}/Соглашение о сотруд-ве с Астраханским мед университетом МЗ РФ (1).pdf`,
    icon: Globe2,
  },
  {
    key: "PracticeRegulation",
    href: `${baseHref}/положение об учебно-производственной практике.pdf`,
    icon: Stethoscope,
  },
] as const;

const mobilityBlocks = [
  {
    key: "Clinical",
    icon: Hospital,
  },
  {
    key: "Internal",
    icon: Building2,
  },
  {
    key: "ShortTerm",
    icon: Globe2,
  },
  {
    key: "Teachers",
    icon: Users,
  },
] as const;

export default function AcademicMobility({
  messages,
  lang,
}: AcademicMobilityProps) {
  const dict = messages.Education.AcademicMobility;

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
              <Link
                href={`/${lang}`}
                className="transition-colors hover:text-primary"
              >
                {dict.Breadcrumbs.Home}
              </Link>
              <span>/</span>
              <Link
                href={`/${lang}/education`}
                className="transition-colors hover:text-primary"
              >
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
              <Plane className="h-8 w-8" />
            </div>

            <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
              {dict.Intro.Title}
            </h2>

            <p className="max-w-3xl text-base leading-8 text-white/85 md:text-lg">
              {dict.Intro.Description}
            </p>
          </div>

          <div className="mx-auto mb-8 grid max-w-6xl gap-5 md:grid-cols-2">
            {mobilityBlocks.map((block) => {
              const Icon = block.icon;
              const item = dict.Blocks[block.key];

              return (
                <section
                  key={block.key}
                  className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-7 w-7" />
                  </div>

                  <h2 className="mb-3 text-2xl font-bold tracking-tight text-foreground">
                    {item.Title}
                  </h2>

                  <p className="text-sm leading-7 text-muted-foreground md:text-base">
                    {item.Description}
                  </p>
                </section>
              );
            })}
          </div>

          <section className="mx-auto max-w-6xl rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <GraduationCap className="h-7 w-7" />
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  {dict.Documents.Title}
                </h2>

                <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground md:text-base">
                  {dict.Documents.Description}
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {documents.map((document) => {
                const Icon = document.icon;
                const item = dict.Documents.Items[document.key];

                return (
                  <Link
                    key={document.key}
                    href={document.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
                  >
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-7 w-7" />
                      </div>

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#304C9C] text-white shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5">
                        <ArrowDownToLine className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground group-hover:text-primary">
                      {item.Title}
                    </h3>

                    <p className="mb-6 text-sm leading-7 text-muted-foreground">
                      {item.Description}
                    </p>

                    <div className="inline-flex items-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 group-hover:bg-[#263f86]">
                      {dict.Documents.Button}
                      <BadgeCheck className="h-4 w-4" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
