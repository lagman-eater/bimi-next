import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers3,
  Stethoscope,
  Users,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type Props = {
  messages: any;
  lang: Lang;
};

type ProgramDocument = {
  title: Record<Lang, string>;
  href: string;
  external?: boolean;
};

const programPdfHref = "/pdf/education/educational-program/ООП ВПО.pdf";

const workingPlans: ProgramDocument[] = [
  {
    title: {
      ru: "РУП 2021–2022 учебный год",
      en: "Working Curriculum 2021–2022 academic year",
      kg: "2021–2022-окуу жылы үчүн жумушчу окуу планы",
    },
    href: "https://drive.google.com/file/d/1kcfCwc9W3El_rMJOteyxUsE9dvRSkp_X/view?usp=sharing",
    external: true,
  },
  {
    title: {
      ru: "РУП 2022–2023 учебный год",
      en: "Working Curriculum 2022–2023 academic year",
      kg: "2022–2023-окуу жылы үчүн жумушчу окуу планы",
    },
    href: "https://drive.google.com/file/d/1MUstRp1yhIURmD1lzkRONRzSFcbUaVIH/view?usp=sharing",
    external: true,
  },
  {
    title: {
      ru: "РУП 2023–2024 учебный год",
      en: "Working Curriculum 2023–2024 academic year",
      kg: "2023–2024-окуу жылы үчүн жумушчу окуу планы",
    },
    href: "https://drive.google.com/file/d/1EyX73df5Afa21GjXbPM5SA089Q9O4X1z/view?usp=sharing",
    external: true,
  },
  {
    title: {
      ru: "РУП 2024–2025 учебный год",
      en: "Working Curriculum 2024–2025 academic year",
      kg: "2024–2025-окуу жылы үчүн жумушчу окуу планы",
    },
    href: "https://drive.google.com/file/d/1EnlTI2VsCHMMBDYARc_gqkFG5iebvCu4/view?usp=sharing",
    external: true,
  },
  {
    title: {
      ru: "РУП 2025–2026 учебный год",
      en: "Working Curriculum 2025–2026 academic year",
      kg: "2025–2026-окуу жылы үчүн жумушчу окуу планы",
    },
    href: "https://drive.google.com/file/d/1bJZ-kwljB5rbyZMJSxLnkH3xC9LL8Gt1/view?usp=sharing",
    external: true,
  },
];

const semesterPlans: ProgramDocument[] = [
  {
    title: {
      ru: "СРУП 2025–2026 учебный год, 1-е полугодие",
      en: "Semester Curriculum 2025–2026 academic year, 1st semester",
      kg: "2025–2026-окуу жылы үчүн семестрдик окуу планы, 1-жарым жылдык",
    },
    href: "https://drive.google.com/file/d/1-1jg3oCO8A8jxBAS9lbQcXr-tawBzVVu/view?usp=sharing",
    external: true,
  },
  {
    title: {
      ru: "СРУП 2025–2026 учебный год, 2-е полугодие",
      en: "Semester Curriculum 2025–2026 academic year, 2nd semester",
      kg: "2025–2026-окуу жылы үчүн семестрдик окуу планы, 2-жарым жылдык",
    },
    href: "https://drive.google.com/file/d/1pZInN8jGKq4XR75RwCFPRPe0rj-YAnpf/view?usp=sharing",
    external: true,
  },
];

function resolveFileHref(href: string) {
  return encodeURI(href);
}

function DocumentLinkCard({
  document,
  lang,
  buttonLabel,
}: {
  document: ProgramDocument;
  lang: Lang;
  buttonLabel: string;
}) {
  return (
    <Link
      href={resolveFileHref(document.href)}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-w-0 flex-col rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
          <FileText className="h-7 w-7" />
        </div>

        <ExternalLink className="h-5 w-5 shrink-0 text-muted-foreground transition-colors duration-200 group-hover:text-primary" />
      </div>

      <h3 className="mb-6 flex-1 text-lg font-bold leading-7 text-foreground group-hover:text-primary">
        {document.title[lang]}
      </h3>

      <div className="inline-flex w-fit items-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 group-hover:bg-[#263f86]">
        {buttonLabel}
        <ExternalLink className="h-4 w-4" />
      </div>
    </Link>
  );
}

export default function EducationProgram({ messages, lang }: Props) {
  const dict = messages.Education.EducationProgram;

  const facts = [
    {
      icon: Stethoscope,
      title: dict.Facts.Specialty.Title,
      description: dict.Facts.Specialty.Description,
    },
    {
      icon: GraduationCap,
      title: dict.Facts.Qualification.Title,
      description: dict.Facts.Qualification.Description,
    },
    {
      icon: CalendarDays,
      title: dict.Facts.Duration.Title,
      description: dict.Facts.Duration.Description,
    },
    {
      icon: Users,
      title: dict.Facts.Admission.Title,
      description: dict.Facts.Admission.Description,
    },
  ];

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
              <BookOpen className="h-8 w-8" />
            </div>

            <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
              {dict.Intro.Title}
            </h2>

            <p className="max-w-4xl text-base leading-8 text-white/85 md:text-lg">
              {dict.Intro.Description}
            </p>
          </div>

          <div className="mx-auto mb-8 grid max-w-6xl gap-5 md:grid-cols-2 xl:grid-cols-4">
            {facts.map((fact, index) => {
              const Icon = fact.icon;

              return (
                <article
                  key={index}
                  className="rounded-[2rem] border border-border bg-background p-6 shadow-sm"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-7 w-7" />
                  </div>

                  <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground">
                    {fact.title}
                  </h3>

                  <p className="text-sm leading-7 text-muted-foreground">
                    {fact.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mx-auto mb-8 max-w-6xl rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                <FileText className="h-8 w-8" />
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#304C9C] text-white">
                <FileText className="h-6 w-6" />
              </div>
            </div>

            <h2 className="mb-3 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              {dict.Document.Title}
            </h2>

            <p className="mb-6 max-w-3xl text-base leading-8 text-muted-foreground">
              {dict.Document.Description}
            </p>

            <Link
              href={resolveFileHref(programPdfHref)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#304C9C] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#263f86] hover:shadow-lg"
            >
              {dict.Document.Button}
              <FileText className="h-4 w-4" />
            </Link>
          </div>

          <section className="mx-auto max-w-6xl">
            <div className="mb-8 rounded-[2rem] bg-primary/5 p-6 md:p-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Layers3 className="h-7 w-7" />
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
                {dict.Plans.Title}
              </h2>

              <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">
                {dict.Plans.Description}
              </p>
            </div>

            <div className="mb-10">
              <h3 className="mb-5 text-2xl font-bold tracking-tight text-foreground">
                {dict.Plans.WorkingPlansTitle}
              </h3>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {workingPlans.map((document) => (
                  <DocumentLinkCard
                    key={document.href}
                    document={document}
                    lang={lang}
                    buttonLabel={dict.Document.Button}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-5 text-2xl font-bold tracking-tight text-foreground">
                {dict.Plans.SemesterPlansTitle}
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                {semesterPlans.map((document) => (
                  <DocumentLinkCard
                    key={document.href}
                    document={document}
                    lang={lang}
                    buttonLabel={dict.Document.Button}
                  />
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
