import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Building2,
  CheckCircle2,
  ClipboardList,
  FileText,
  GraduationCap,
  MonitorPlay,
  Repeat2,
  Stethoscope,
  UsersRound,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type AcademicMobilityProps = {
  messages: any;
  lang: Lang;
};

function resolveFileHref(href: string) {
  return encodeURI(href);
}

export default function AcademicMobility({
  messages,
  lang,
}: AcademicMobilityProps) {
  const dict = messages.International.AcademicMobility;

  const studentMobilityCards = [
    {
      key: "Clinical",
      icon: Stethoscope,
    },
    {
      key: "Internal",
      icon: Building2,
    },
    {
      key: "ShortTerm",
      icon: GraduationCap,
    },
    {
      key: "Online",
      icon: MonitorPlay,
    },
  ] as const;

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="mx-auto max-w-5xl">
            <Link
              href={`/${lang}/international`}
              className="mb-8 inline-flex items-center gap-2 rounded-2xl border border-primary/20 bg-background px-5 py-3 text-sm font-bold text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/5 hover:shadow-md"
            >
              <ArrowLeft className="h-4 w-4" />
              {dict.BackButton}
            </Link>

            <p className="mb-5 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
              {dict.Hero.Eyebrow}
            </p>

            <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
              {dict.Hero.Title}
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
              {dict.Hero.Description}
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
            {dict.Stats.map((item: any) => (
              <div
                key={item.Label}
                className="rounded-[2rem] border border-border bg-background p-6 text-center shadow-sm"
              >
                <div className="text-4xl font-extrabold text-primary">
                  {item.Value}
                </div>

                <p className="mt-2 text-sm font-semibold leading-6 text-muted-foreground">
                  {item.Label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-border bg-background shadow-sm">
            <div className="grid lg:grid-cols-[0.38fr_0.62fr]">
              <div className="bg-[#304C9C] p-6 text-white md:p-8">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                  <UsersRound className="h-7 w-7" />
                </div>

                <h2 className="text-3xl font-extrabold tracking-tight">
                  {dict.Faculty.Title}
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/75 md:text-base">
                  {dict.Faculty.Description}
                </p>
              </div>

              <div className="p-6 md:p-8">
                <h3 className="mb-4 text-xl font-bold text-foreground">
                  {dict.Faculty.ParticipationTitle}
                </h3>

                <div className="grid gap-3 md:grid-cols-2">
                  {dict.Faculty.ParticipationItems.map((item: string) => (
                    <div
                      key={item}
                      className="flex min-w-0 gap-3 rounded-2xl bg-primary/5 p-4 text-sm leading-6 text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <span className="min-w-0 break-words [overflow-wrap:anywhere]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <h3 className="mb-4 mt-8 text-xl font-bold text-foreground">
                  {dict.Faculty.FundingTitle}
                </h3>

                <div className="grid gap-3 md:grid-cols-2">
                  {dict.Faculty.FundingItems.map((item: string) => (
                    <div
                      key={item}
                      className="flex min-w-0 gap-3 rounded-2xl border border-primary/15 bg-background p-4 text-sm leading-6 text-muted-foreground"
                    >
                      <ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <span className="min-w-0 break-words [overflow-wrap:anywhere]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="mx-auto max-w-6xl rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Building2 className="h-7 w-7" />
            </div>

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              {dict.KMSI.Location}
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground">
              {dict.KMSI.Title}
            </h2>

            <p className="mt-5 text-base leading-8 text-muted-foreground">
              {dict.KMSI.Description}
            </p>

            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {dict.KMSI.Items.map((item: string) => (
                <div
                  key={item}
                  className="flex min-w-0 gap-3 rounded-2xl bg-primary/5 p-4 text-sm leading-6 text-muted-foreground"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="min-w-0 break-words [overflow-wrap:anywhere]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm leading-7 text-muted-foreground">
              {dict.KMSI.Result}
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 max-w-4xl">
              <p className="mb-4 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
                {dict.Students.Eyebrow}
              </p>

              <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
                {dict.Students.Title}
              </h2>

              <p className="mt-5 text-base leading-8 text-muted-foreground">
                {dict.Students.Description}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {studentMobilityCards.map((card) => {
                const Icon = card.icon;
                const item = dict.Students.Cards[card.key];

                return (
                  <article
                    key={card.key}
                    className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8"
                  >
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-7 w-7" />
                    </div>

                    <h3 className="text-2xl font-bold tracking-tight text-foreground">
                      {item.Title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">
                      {item.Description}
                    </p>

                    {item.Items && (
                      <ul className="mt-5 space-y-3">
                        {item.Items.map((listItem: string) => (
                          <li
                            key={listItem}
                            className="flex gap-3 text-sm leading-7 text-muted-foreground"
                          >
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                            <span>{listItem}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.42fr_0.58fr]">
            <aside className="rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-lg shadow-[#304C9C]/20 md:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <FileText className="h-7 w-7" />
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight">
                {dict.Document.Title}
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/75 md:text-base">
                {dict.Document.Description}
              </p>
            </aside>

            <section className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <BookOpenCheck className="h-7 w-7" />
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                {dict.Document.CardTitle}
              </h3>

              <p className="mt-4 text-base leading-8 text-muted-foreground">
                {dict.Document.CardDescription}
              </p>

              <Link
                href={resolveFileHref(dict.Document.Href)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#304C9C] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#263f86] hover:shadow-lg hover:shadow-[#304C9C]/25"
              >
                {dict.OpenButton}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}