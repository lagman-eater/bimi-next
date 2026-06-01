import Link from "next/link";
import { ArrowRight, Building2, Globe2, Repeat2 } from "lucide-react";

type Lang = "en" | "ru" | "kg";

type InternationalProps = {
  messages: any;
  lang: Lang;
};

const sectionCards = [
  {
    key: "PartnerUniversities",
    href: "partner-universities",
    icon: Building2,
  },
  {
    key: "AcademicMobility",
    href: "academic-mobility",
    icon: Repeat2,
  },
] as const;

export default function International({ messages, lang }: InternationalProps) {
  const dict = messages.International.Main;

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

      <section className="px-4 pb-16">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
            {sectionCards.map((card) => {
              const Icon = card.icon;
              const item = dict.Cards[card.key];

              return (
                <Link
                  key={card.key}
                  href={`/${lang}/international/${card.href}`}
                  className="group rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md md:p-8"
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-7 w-7" />
                    </div>

                    <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
                  </div>

                  <h2 className="mb-3 text-2xl font-bold tracking-tight text-foreground group-hover:text-primary">
                    {item.Title}
                  </h2>

                  <p className="mb-6 text-sm leading-7 text-muted-foreground md:text-base">
                    {item.Description}
                  </p>

                  <div className="inline-flex items-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 group-hover:bg-[#263f86]">
                    {dict.MoreButton}
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-[#304C9C] p-8 text-white shadow-lg shadow-[#304C9C]/20 md:p-10">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <Globe2 className="h-7 w-7" />
            </div>

            <h2 className="max-w-3xl text-2xl font-extrabold tracking-tight md:text-4xl">
              {dict.Cta.Title}
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75 md:text-base">
              {dict.Cta.Description}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}