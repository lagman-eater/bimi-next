import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  FileCheck2,
  Mail,
  Plane,
  ShieldAlert,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type VisaProps = {
  messages: any;
  lang: Lang;
};

const contactEmail = "visa.bimi@gmail.com";

export default function Visa({ messages }: VisaProps) {
  const dict = messages.Abiturients.Visa;

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-5 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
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

      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.42fr_0.58fr]">
            <aside className="rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-lg shadow-[#304C9C]/20 md:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <Plane className="h-7 w-7" />
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight">
                {dict.VisaType.Title}
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/75 md:text-base">
                {dict.VisaType.Description}
              </p>
            </aside>

            <section className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <FileCheck2 className="h-7 w-7" />
              </div>

              <h2 className="mb-5 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                {dict.PrimaryVisa.Title}
              </h2>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-[2rem] bg-primary/5 p-5">
                  <h3 className="mb-4 text-lg font-bold text-foreground">
                    {dict.PrimaryVisa.FirstCourse.Title}
                  </h3>

                  <ul className="space-y-3">
                    {dict.PrimaryVisa.FirstCourse.Items.map((item: string) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-7 text-muted-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[2rem] bg-primary/5 p-5">
                  <h3 className="mb-4 text-lg font-bold text-foreground">
                    {dict.PrimaryVisa.Transfer.Title}
                  </h3>

                  <ul className="space-y-3">
                    {dict.PrimaryVisa.Transfer.Items.map((item: string) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-7 text-muted-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="mx-auto max-w-6xl rounded-[2rem] border border-amber-200 bg-amber-50 p-6 shadow-sm md:p-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <AlertTriangle className="h-7 w-7" />
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {dict.Verification.Title}
            </h2>

            <p className="mt-4 text-base leading-8 text-muted-foreground">
              {dict.Verification.Description}
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-border bg-background shadow-sm">
            <div className="bg-[#304C9C] p-6 text-white md:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <BadgeCheck className="h-7 w-7" />
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight">
                {dict.Extension.Title}
              </h2>

              <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75 md:text-base">
                {dict.Extension.Description}
              </p>
            </div>

            <div className="grid gap-3 p-6 md:grid-cols-2 md:p-8">
              {dict.Extension.Items.map((item: string, index: number) => (
                <div
                  key={item}
                  className="flex min-w-0 gap-3 rounded-2xl bg-primary/5 p-4 text-sm leading-6 text-muted-foreground"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <span className="min-w-0 break-words [overflow-wrap:anywhere]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
            <article className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <CalendarClock className="h-7 w-7" />
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                {dict.Deadline.Title}
              </h2>

              <p className="mt-4 text-base leading-8 text-muted-foreground">
                {dict.Deadline.Description}
              </p>
            </article>

            <article className="rounded-[2rem] border border-red-200 bg-red-50 p-6 shadow-sm md:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-700">
                <ShieldAlert className="h-7 w-7" />
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                {dict.WorkWarning.Title}
              </h2>

              <p className="mt-4 text-base leading-8 text-muted-foreground">
                {dict.WorkWarning.Description}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-lg shadow-[#304C9C]/20 md:p-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <Mail className="h-7 w-7" />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight">
              {dict.Contact.Title}
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75 md:text-base">
              {dict.Contact.Description}
            </p>

            <Link
              href={`mailto:${contactEmail}`}
              className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-[#304C9C] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/90"
            >
              {contactEmail}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}