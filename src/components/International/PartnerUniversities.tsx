import Link from "next/link";
import {
  ArrowLeft,
  BookOpenCheck,
  Building2,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  HeartPulse,
  Hospital,
  Stethoscope,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type PartnerUniversitiesProps = {
  messages: any;
  lang: Lang;
};

export default function PartnerUniversities({
  messages,
  lang,
}: PartnerUniversitiesProps) {
  const dict = messages.International.PartnerUniversities;
  const medicalDict = messages.International.PartnerUniversities.MedicalClinicalCooperation;
  const examsDict = messages.International.PartnerUniversities.InternationalExams;

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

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
          <div className="mx-auto max-w-6xl space-y-6">
            {dict.Partners.map((partner: any) => (
              <article
                key={partner.Title}
                className="overflow-hidden rounded-[2rem] border border-border bg-background shadow-sm"
              >
                <div className="grid gap-0 lg:grid-cols-[0.38fr_0.62fr]">
                  <div className="bg-[#304C9C] p-6 text-white md:p-8">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                      <Building2 className="h-7 w-7" />
                    </div>

                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/65">
                      {partner.Country}
                    </p>

                    <h2 className="mt-3 text-2xl font-extrabold tracking-tight md:text-3xl">
                      {partner.Title}
                    </h2>

                    <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-white/75">
                      <CalendarDays className="h-4 w-4" />
                      <span>{partner.Date}</span>
                    </div>
                  </div>

                  <div className="p-6 md:p-8">
                    <p className="text-base leading-8 text-muted-foreground">
                      {partner.Description}
                    </p>

                    <div className="mt-6 grid gap-3 md:grid-cols-2">
                      {partner.Items.map((item: string) => (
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

                    {partner.Events && (
                      <div className="mt-6 rounded-2xl border border-primary/15 bg-background p-5">
                        <h3 className="mb-4 text-lg font-bold text-foreground">
                          {partner.EventsTitle}
                        </h3>

                        <div className="space-y-4">
                          {partner.Events.map((event: string) => (
                            <div
                              key={event}
                              className="flex gap-3 text-sm leading-7 text-muted-foreground"
                            >
                              <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                              <span>{event}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <p className="mt-6 text-sm leading-7 text-muted-foreground">
                      {partner.Result}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-border bg-background shadow-sm">
            <div className="bg-[#304C9C] p-6 text-white md:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <Hospital className="h-7 w-7" />
              </div>

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/65">
                {medicalDict.Partner.Label}
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight">
                {medicalDict.Partner.Title}
              </h2>

              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-white/75">
                <CalendarDays className="h-4 w-4" />
                <span>{medicalDict.Partner.Date}</span>
              </div>
            </div>

            <div className="grid gap-6 p-6 md:p-8 lg:grid-cols-2">
              <section>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <HeartPulse className="h-7 w-7" />
                </div>

                <h3 className="mb-5 text-2xl font-bold tracking-tight text-foreground">
                  {medicalDict.Medical.Title}
                </h3>

                <ul className="space-y-3">
                  {medicalDict.Medical.Items.map((item: string) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-7 text-muted-foreground"
                    >
                      <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <CheckCircle2 className="h-7 w-7" />
                </div>

                <h3 className="mb-5 text-2xl font-bold tracking-tight text-foreground">
                  {medicalDict.Academic.Title}
                </h3>

                <ul className="space-y-3">
                  {medicalDict.Academic.Items.map((item: string) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-7 text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.42fr_0.58fr]">
            <aside className="rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-lg shadow-[#304C9C]/20 md:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <BookOpenCheck className="h-7 w-7" />
              </div>

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/65">
                {examsDict.Partner.Label}
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight">
                {examsDict.Partner.Title}
              </h2>

              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-white/75">
                <CalendarDays className="h-4 w-4" />
                <span>{examsDict.Partner.Date}</span>
              </div>

              <p className="mt-6 text-sm leading-7 text-white/75">
                {examsDict.Partner.Description}
              </p>
            </aside>

            <section className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <GraduationCap className="h-7 w-7" />
              </div>

              <h3 className="mb-5 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                {examsDict.Training.Title}
              </h3>

              <div className="grid gap-3 md:grid-cols-2">
                {examsDict.Training.Items.map((item: string) => (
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

              <p className="mt-6 text-base leading-8 text-muted-foreground">
                {examsDict.Training.Result}
              </p>
            </section>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-primary/5 p-6 md:p-8">
            <p className="text-base leading-8 text-muted-foreground md:text-lg">
              {dict.BottomText}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
