import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowLeft,
  BadgeCheck,
  BookOpenCheck,
  ClipboardCheck,
  ExternalLink,
  FileText,
  GraduationCap,
  Landmark,
  Scale,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type Props = {
  messages: any;
  lang: Lang;
};

const baseHref = "/pdf/education/normative-documents";

const documentGroups = [
  {
    key: "LawsAndStrategies",
    icon: Scale,
    documents: [
      {
        key: "EducationLaw",
        href: "https://cbd.minjust.gov.kg/4-3419/edition/1273902/ru",
        icon: Scale,
        external: true,
      },
      {
        key: "HealthLaw",
        href: "https://cbd.minjust.gov.kg/4-5301/edition/3727/ru",
        icon: Scale,
        external: true,
      },
      {
        key: "NationalStrategy",
        href: "https://cbd.minjust.gov.kg/430002/edition/1095562/ru",
        icon: Landmark,
        external: true,
      },
      {
        key: "HealthcareReformProgram",
        href: "https://cbd.minjust.gov.kg/12975/edition/929712/ru",
        icon: Landmark,
        external: true,
      },
    ],
  },
  {
    key: "StateStandards",
    icon: Landmark,
    documents: [
      {
        key: "GosMedicine2021External",
        href: "https://cbd.minjust.gov.kg/200650/edition/1088824/ru",
        icon: GraduationCap,
        external: true,
      },
      {
        key: "GosMedicine2021Order",
        href: "https://cbd.minjust.gov.kg/4-3419/edition/1273902/ru",
        icon: GraduationCap,
        external: true,
      },
      {
        key: "GosMedicine2026",
        href: `${baseHref}/ГОС  Лечебное дело  560001 (2026).pdf`,
        icon: GraduationCap,
        external: false,
      },
    ],
  },
  {
    key: "EducationalProcess",
    icon: BookOpenCheck,
    documents: [
      {
        key: "HigherEducationRegulations",
        href: "https://cbd.minjust.gov.kg/7-33050/edition/17445/ru",
        icon: FileText,
        external: true,
      },
      {
        key: "EducationalProcessOrganization",
        href: `${baseHref}/Положение_об_организации_учебного_процесса_в_образовательных_организациях.pdf`,
        icon: FileText,
        external: false,
      },
      {
        key: "CreditTechnology",
        href: `${baseHref}/Положение_об_организации_учебного_процесса_на_основе_кредитной_техн.pdf`,
        icon: FileText,
        external: false,
      },
      {
        key: "TransferDismissalRestoration",
        href: `${baseHref}/Положение_о_порядке_перевода,_отчисления,_восстановления_и_предоставления.pdf`,
        icon: Scale,
        external: false,
      },
    ],
  },
  {
    key: "Assessment",
    icon: ClipboardCheck,
    documents: [
      {
        key: "Brs2025",
        href: `${baseHref}/Положение о БРС 2025 год.pdf`,
        icon: BadgeCheck,
        external: false,
      },
      {
        key: "Brs2023Detailed",
        href: `${baseHref}/Положение_о_Бально_рейтинговой_системе_2023_года.pdf`,
        icon: BadgeCheck,
        external: false,
      },
      {
        key: "Brs2025Detailed",
        href: `${baseHref}/Положение_о_Бально_рейтинговой_системе_2025.pdf`,
        icon: BadgeCheck,
        external: false,
      },
      {
        key: "CurrentControl",
        href: `${baseHref}/Положение_о_проведении_текущего_контроля_и_промежуточной_аттестации.pdf`,
        icon: ClipboardCheck,
        external: false,
      },
      {
        key: "FinalAttestation",
        href: `${baseHref}/Положение о ИГА.pdf`,
        icon: BookOpenCheck,
        external: false,
      },
    ],
  },
] as const;

export default function EducationNormativeDocuments({ messages, lang }: Props) {
  const dict = messages.Education.EducationNormativeDocuments;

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
              <FileText className="h-8 w-8" />
            </div>

            <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
              {dict.Intro.Title}
            </h2>

            <p className="max-w-4xl text-base leading-8 text-white/85 md:text-lg">
              {dict.Intro.Description}
            </p>
          </div>

          <div className="mx-auto max-w-6xl space-y-8">
            {documentGroups.map((group) => {
              const GroupIcon = group.icon;
              const groupDict = dict.Groups[group.key];

              return (
                <section
                  key={group.key}
                  className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8"
                >
                  <div className="mb-6 flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <GroupIcon className="h-7 w-7" />
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                        {groupDict.Title}
                      </h2>

                      <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground md:text-base">
                        {groupDict.Description}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {group.documents.map((document) => {
                      const Icon = document.icon;
                      const item = groupDict.Items[document.key];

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
                              {document.external ? (
                                <ExternalLink className="h-5 w-5" />
                              ) : (
                                <ArrowDownToLine className="h-5 w-5" />
                              )}
                            </div>
                          </div>

                          <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground group-hover:text-primary">
                            {item.Title}
                          </h3>

                          <p className="mb-6 text-sm leading-7 text-muted-foreground">
                            {item.Description}
                          </p>

                          <div className="inline-flex items-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 group-hover:bg-[#263f86]">
                            {dict.OpenButton}
                            {document.external ? (
                              <ExternalLink className="h-4 w-4" />
                            ) : (
                              <FileText className="h-4 w-4" />
                            )}
                          </div>
                        </Link>
                      );
                    })}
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
