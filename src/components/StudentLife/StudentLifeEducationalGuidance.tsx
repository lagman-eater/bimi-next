import Link from "next/link";
import {
  ArrowLeft,
  ClipboardList,
  ExternalLink,
  FileCheck2,
  FileText,
  ScrollText,
  UsersRound,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type StudentLifeEducationalGuidanceProps = {
  messages: any;
  lang: Lang;
};

type GuidanceDocument = {
  title: Record<Lang, string>;
  href: string;
};

type GuidanceGroup = {
  key: "PlansReports" | "Orders";
  icon: any;
  documents: GuidanceDocument[];
};

const documentGroups: GuidanceGroup[] = [
  {
    key: "PlansReports",
    icon: ClipboardList,
    documents: [
      {
        title: {
          ru: "План работы кураторов БММИ на 2025–2026 учебный год",
          en: "BMMI Curators Work Plan for the 2025–2026 Academic Year",
          kg: "БММИ кураторлорунун 2025–2026-окуу жылына иш планы",
        },
        href: "https://drive.google.com/file/d/1izHxTByMOeYvJv68qrYknIbhaoTBDAm4/view?usp=sharing",
      },
      {
        title: {
          ru: "Отчет куратора за 2024–2025 учебный год — Абзалбекова А.З.",
          en: "Curator Report for the 2024–2025 Academic Year — Abzalbekova A.Z.",
          kg: "2024–2025-окуу жылы үчүн куратордун отчёту — Абзалбекова А.З.",
        },
        href: "https://drive.google.com/file/d/17vI0OfA8CRZ8cEdIFOdvrr4-RIsUffQG/view?usp=sharing",
      },
      {
        title: {
          ru: "Отчет куратора за 2024–2025 учебный год — Саматова Ж.Б.",
          en: "Curator Report for the 2024–2025 Academic Year — Samatova Zh.B.",
          kg: "2024–2025-окуу жылы үчүн куратордун отчёту — Саматова Ж.Б.",
        },
        href: "https://drive.google.com/file/d/1_7oPyhBkSoDc8Zt6mGzdDT7kRMxRo4XE/view?usp=sharing",
      },
      {
        title: {
          ru: "Отчет куратора за 2024–2025 учебный год — Шеримбекова С.М.",
          en: "Curator Report for the 2024–2025 Academic Year — Sherimbekova S.M.",
          kg: "2024–2025-окуу жылы үчүн куратордун отчёту — Шеримбекова С.М.",
        },
        href: "https://drive.google.com/file/d/1Ik1hDkdq1pMT03GlCiKpnknIV3e6XM_Q/view?usp=sharing",
      },
    ],
  },
  {
    key: "Orders",
    icon: ScrollText,
    documents: [
      {
        title: {
          ru: "Приказ о назначении кураторов групп №7 от 01.03.2026 г.",
          en: "Order on the Appointment of Group Curators No. 7 dated 01.03.2026",
          kg: "Топ кураторлорун дайындоо жөнүндө №7 буйрук, 01.03.2026-ж.",
        },
        href: "https://drive.google.com/file/d/10rCTJ_ogm0bDXz5U9bXrDMbncacvvUQN/view?usp=sharing",
      },
      {
        title: {
          ru: "Приказ о назначении кураторов групп №2 от 16.01.2026 г.",
          en: "Order on the Appointment of Group Curators No. 2 dated 16.01.2026",
          kg: "Топ кураторлорун дайындоо жөнүндө №2 буйрук, 16.01.2026-ж.",
        },
        href: "https://drive.google.com/file/d/1j8rJOFm3mbbJv4fLAJ3ag1xXJzNkdUtc/view?usp=sharing",
      },
    ],
  },
];

export default function StudentLifeEducationalGuidance({
  messages,
  lang,
}: StudentLifeEducationalGuidanceProps) {
  const dict = messages.StudentLife.EducationalGuidance;

  const totalDocuments = documentGroups.reduce(
    (count, group) => count + group.documents.length,
    0
  );

  return (
    <div className="bg-gradient-to-b from-primary/5 via-background to-background">
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

        <div className="container relative mx-auto">
          <div className="mx-auto max-w-5xl">
            <Link
              href={`/${lang}/student-life`}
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

      <section className="px-4 pb-10">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
            <div className="rounded-[2rem] border border-border bg-background p-6 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <UsersRound className="h-7 w-7" />
              </div>

              <div className="text-4xl font-extrabold text-primary">
                {documentGroups.length}
              </div>

              <p className="mt-2 text-sm font-semibold leading-6 text-muted-foreground">
                {dict.Stats.Sections}
              </p>
            </div>

            <div className="rounded-[2rem] border border-border bg-background p-6 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <FileText className="h-7 w-7" />
              </div>

              <div className="text-4xl font-extrabold text-primary">
                {totalDocuments}
              </div>

              <p className="mt-2 text-sm font-semibold leading-6 text-muted-foreground">
                {dict.Stats.Documents}
              </p>
            </div>

            <div className="rounded-[2rem] border border-border bg-background p-6 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <FileCheck2 className="h-7 w-7" />
              </div>

              <div className="text-4xl font-extrabold text-primary">
                2025–2026
              </div>

              <p className="mt-2 text-sm font-semibold leading-6 text-muted-foreground">
                {dict.Stats.AcademicYear}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="mx-auto mb-8 max-w-6xl rounded-[2rem] bg-[#304C9C] p-6 text-white shadow-lg shadow-[#304C9C]/20 md:p-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <ClipboardList className="h-7 w-7" />
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">
              {dict.Section.Title}
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75 md:text-base">
              {dict.Section.Description}
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
            {documentGroups.map((group) => {
              const Icon = group.icon;
              const groupDict = dict.Groups[group.key];

              return (
                <section
                  key={group.key}
                  className="overflow-hidden rounded-[2rem] border border-border bg-background shadow-sm"
                >
                  <div className="bg-primary/5 p-6 md:p-7">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-7 w-7" />
                    </div>

                    <h2 className="text-2xl font-extrabold tracking-tight text-foreground">
                      {groupDict.Title}
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {groupDict.Description}
                    </p>
                  </div>

                  <div className="grid gap-3 p-6 md:p-7">
                    {group.documents.map((document, index) => (
                      <Link
                        key={document.href}
                        href={document.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-w-0 items-center justify-between gap-4 rounded-2xl border border-border bg-background p-4 transition-all duration-200 hover:border-primary/30 hover:bg-primary/5"
                      >
                        <div className="flex min-w-0 gap-3">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                            {index + 1}
                          </span>

                          <span className="min-w-0 break-words text-sm font-semibold leading-6 text-muted-foreground [overflow-wrap:anywhere] group-hover:text-primary">
                            {document.title[lang]}
                          </span>
                        </div>

                        <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition-colors duration-200 group-hover:text-primary" />
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
