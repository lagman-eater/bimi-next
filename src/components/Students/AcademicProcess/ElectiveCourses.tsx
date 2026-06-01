import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  HelpCircle,
  Lock,
} from "lucide-react";
import AcademicProcessBreadcrumbs from "./AcademicProcessBreadcrumbs";

type Lang = "en" | "ru" | "kg";

type ElectiveCoursesProps = {
  messages: any;
  lang: Lang;
};

type SemesterLink = {
  semester: number;
  href?: string;
};

const semesterLinks: SemesterLink[] = [
  {
    semester: 1,
    href: "https://forms.gle/1Fa5bZXsg9KrZigT9",
  },
  {
    semester: 2,
    href: "https://forms.gle/cKNCeuEGWFwQnBvK6",
  },
  {
    semester: 3,
    href: "https://forms.gle/BcXRnt3VsUy2DrYh9",
  },
  {
    semester: 4,
    href: "https://forms.gle/UezuNxp3CBXLV9r27",
  },
  {
    semester: 5,
    href: "https://forms.gle/bHmdyexNwrjkN4dQ8",
  },
  {
    semester: 6,
    href: "https://forms.gle/iHE1oN5RPx4f5NAs7",
  },
  {
    semester: 7,
    href: "https://forms.gle/XX9trM9BJrNKZSDDA",
  },
  {
    semester: 8,
  },
  {
    semester: 9,
  },
];

function isOddSemester(semester: number) {
  return semester % 2 !== 0;
}

export default function ElectiveCourses({
  messages,
  lang,
}: ElectiveCoursesProps) {
  const dict = messages.Students.ElectiveCourses;

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="mx-auto max-w-4xl text-center">
            <AcademicProcessBreadcrumbs
              lang={lang}
              items={[
                {
                  label: dict.Breadcrumbs.AcademicProcess,
                  href: `/${lang}/students/academic-process`,
                },
                {
                  label: dict.Breadcrumbs.Current,
                },
              ]}
            />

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
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-8">
              <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                  <GraduationCap className="h-8 w-8" />
                </div>

                <h2 className="mb-4 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  {dict.Intro.Title}
                </h2>

                <p className="text-base leading-8 text-muted-foreground md:text-lg">
                  {dict.Intro.Description}
                </p>
              </div>

              <div className="rounded-[2rem] border border-amber-200 bg-amber-50 p-6 shadow-sm md:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                    <AlertTriangle className="h-6 w-6" />
                  </div>

                  <h2 className="text-2xl font-bold tracking-tight text-amber-950">
                    {dict.Important.Title}
                  </h2>
                </div>

                <ul className="space-y-4">
                  {dict.Important.Items.map((item: string, index: number) => (
                    <li
                      key={index}
                      className="flex gap-3 text-sm leading-7 text-amber-950/80 md:text-base"
                    >
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-amber-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <HelpCircle className="h-6 w-6" />
                  </div>

                  <h2 className="text-2xl font-bold tracking-tight text-foreground">
                    {dict.Help.Title}
                  </h2>
                </div>

                <p className="text-base leading-8 text-muted-foreground">
                  {dict.Help.Description}
                </p>
              </div>
            </div>

            <div className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
                    {dict.Semesters.Eyebrow}
                  </p>

                  <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                    {dict.Semesters.Title}
                  </h2>
                </div>

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <ClipboardList className="h-7 w-7" />
                </div>
              </div>

              <div className="mb-6 grid gap-3 rounded-2xl bg-muted/40 p-4 sm:grid-cols-2">
                <div className="rounded-xl bg-[#304C9C]/10 px-4 py-3">
                  <p className="text-sm font-semibold text-[#304C9C]">
                    {dict.Semesters.OddLabel}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    1, 3, 5, 7, 9
                  </p>
                </div>

                <div className="rounded-xl bg-emerald-500/10 px-4 py-3">
                  <p className="text-sm font-semibold text-emerald-700">
                    {dict.Semesters.EvenLabel}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    2, 4, 6, 8
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {semesterLinks.map((item) => {
                  const odd = isOddSemester(item.semester);
                  const available = Boolean(item.href);

                  const cardClassName = odd
                    ? "border-[#304C9C]/20 bg-[#304C9C]/5 hover:border-[#304C9C]/40 hover:bg-[#304C9C]/10"
                    : "border-emerald-500/20 bg-emerald-500/5 hover:border-emerald-500/40 hover:bg-emerald-500/10";

                  const iconClassName = odd
                    ? "bg-[#304C9C] text-white"
                    : "bg-emerald-600 text-white";

                  if (!available) {
                    return (
                      <div
                        key={item.semester}
                        className="rounded-2xl border border-border bg-muted/40 p-5 opacity-75"
                      >
                        <div className="mb-4 flex items-center justify-between gap-4">
                          <div>
                            <p className="text-lg font-bold text-foreground">
                              {dict.Semesters.SemesterLabel} {item.semester}
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {dict.Semesters.NotAvailable}
                            </p>
                          </div>

                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                            <Lock className="h-5 w-5" />
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled
                          className="flex w-full cursor-not-allowed items-center justify-center rounded-xl bg-muted px-4 py-3 text-sm font-bold text-muted-foreground"
                        >
                          {dict.Semesters.NotAvailableButton}
                        </button>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.semester}
                      href={item.href as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${cardClassName}`}
                    >
                      <div className="mb-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-lg font-bold text-foreground">
                            {dict.Semesters.SemesterLabel} {item.semester}
                          </p>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {odd
                              ? dict.Semesters.OddSemester
                              : dict.Semesters.EvenSemester}
                          </p>
                        </div>

                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClassName}`}
                        >
                          <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </div>
                      </div>

                      <div className="flex w-full items-center justify-center rounded-xl bg-background/80 px-4 py-3 text-sm font-bold text-primary shadow-sm transition-colors duration-200 group-hover:bg-background">
                        {dict.Semesters.Button}
                      </div>
                    </Link>
                  );
                })}
              </div>

              <p className="mt-6 text-sm leading-7 text-muted-foreground">
                {dict.Semesters.Note}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
