import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  FileText,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type Props = {
  messages: any;
  lang: Lang;
};

const documentHref =
  "/pdf/hrc/presentations/Анализ_регулирования_табачных_и_никотиносодержащих_изделий_в_Кыргызской.pdf";

function resolveFileHref(href: string) {
  return encodeURI(href);
}

export default function HRCPresentations({ messages }: Props) {
  const dict = messages.HRC.Presentations;

  return (
    <div className="overflow-hidden rounded-[2rem] bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-12 md:px-8 md:py-16">
        <div className="pointer-events-none absolute left-1/2 top-8 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative">
          <p className="mb-5 inline-flex rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur">
            {dict.Hero.Eyebrow}
          </p>

          <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
            {dict.Hero.Title}
          </h1>

          <p className="mt-6 max-w-4xl text-base leading-8 text-muted-foreground md:text-lg">
            {dict.Hero.Description}
          </p>
        </div>
      </section>

      <section className="px-4 pb-8 md:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {dict.Stats.map((item: any, index: number) => {
            const icons = [BarChart3, ShieldCheck, Stethoscope] as const;
            const Icon = icons[index] || BarChart3;

            return (
              <div
                key={item.Label}
                className="rounded-[2rem] border border-border bg-background p-5 text-center shadow-sm"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>

                <div className="text-2xl font-extrabold text-primary">
                  {item.Value}
                </div>

                <p className="mt-2 text-sm font-semibold leading-6 text-muted-foreground">
                  {item.Label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-4 pb-8 md:px-8">
        <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <BarChart3 className="h-7 w-7" />
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {dict.Analysis.Title}
          </h2>

          <div className="mt-5 space-y-5 text-base leading-8 text-muted-foreground">
            {dict.Analysis.Paragraphs.map((paragraph: string) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-12 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.42fr_0.58fr]">
          <aside className="rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-lg shadow-[#304C9C]/20 md:p-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <FileText className="h-7 w-7" />
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">
              {dict.Document.SectionTitle}
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/75 md:text-base">
              {dict.Document.SectionDescription}
            </p>
          </aside>

          <Link
            href={resolveFileHref(documentHref)}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md md:p-8"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                <FileText className="h-7 w-7" />
              </div>

              <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
            </div>

            <h3 className="mb-3 text-xl font-bold leading-7 text-foreground group-hover:text-primary md:text-2xl">
              {dict.Document.Title}
            </h3>

            <p className="mb-6 text-base leading-8 text-muted-foreground">
              {dict.Document.Description}
            </p>

            <div className="inline-flex items-center gap-2 rounded-2xl bg-[#304C9C] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 group-hover:bg-[#263f86]">
              {dict.Document.Button}
              <ArrowRight className="h-4 w-4" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
