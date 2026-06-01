import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Plane,
  Stethoscope,
  Target,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type EducationProps = {
  messages: any;
  lang: Lang;
};

const educationCards = [
  {
    key: "EducationalProgram",
    href: "/education/program",
    icon: GraduationCap,
  },
  {
    key: "LearningOutcomes",
    href: "/education/expected-results",
    icon: Target,
  },
  {
    key: "NormativeDocuments",
    href: "/education/normative-documents",
    icon: FileText,
  },
  {
    key: "AssessmentProcedures",
    href: "/education/learning-assessment-procedures",
    icon: ClipboardCheck,
  },
  {
    key: "Practice",
    href: "/students/practice",
    icon: Stethoscope,
  },
  {
    key: "AcademicMobility",
    href: "/education/academic-mobility",
    icon: Plane,
  },
] as const;

export default function Education({ messages, lang }: EducationProps) {
  const dict = messages.Education;

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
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
              <BookOpen className="h-8 w-8" />
            </div>

            <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
              {dict.Intro.Title}
            </h2>

            <p className="max-w-3xl text-base leading-8 text-white/85 md:text-lg">
              {dict.Intro.Description}
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 xl:grid-cols-3">
            {educationCards.map((card) => {
              const Icon = card.icon;
              const item = dict.Cards[card.key];

              return (
                <Link
                  key={card.key}
                  href={`/${lang}${card.href}`}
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
    </div>
  );
}
