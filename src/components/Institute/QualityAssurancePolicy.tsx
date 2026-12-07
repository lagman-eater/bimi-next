import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  BookOpenCheck,
  Building2,
  ClipboardList,
  FileText,
  LineChart,
  Network,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import InstituteDocumentCard from "@/components/Institute/shared/InstituteDocumentCard";

type Lang = "en" | "ru" | "kg";

type QualityAssurancePolicyProps = {
  messages: any;
  lang: Lang;
};

const baseHref = "/pdf/institute/quality-assurance-policy";

const documentSections = [
  {
    key: "StrategyPlansReports",
    icon: LineChart,
    documents: [
      {
        key: "StrategyPlan2024",
        href: "https://drive.google.com/file/d/1wpMAIPx4LeO9prvjtEh3UUXuQxnEdK7M/view?usp=sharing",
        icon: ClipboardList,
      },
      {
        key: "StrategyPlan2025",
        href: "https://drive.google.com/file/d/1V8zuhmAE0VovSpKP1NuSyj6LCZn1YThR/view?usp=sharing",
        icon: ClipboardList,
      },
      {
        key: "StrategyReport2024",
        href: "https://drive.google.com/file/d/1nR8xHA1DnTL7NGiYHUAn5T1NoUww9yNn/view?usp=sharing",
        icon: BookOpenCheck,
      },
      {
        key: "StrategyReport2025",
        href: "https://drive.google.com/file/d/1MGvrJcdRjyPZx6rzY3HMiZ_P0djfKhdK/view?usp=sharing",
        icon: BookOpenCheck,
      },
      {
        key: "StrategyReport2023",
        href: "https://drive.google.com/file/d/1URavGlSCDkBl-e6Ve9J6MHYXll7I_dY8/view?usp=sharing",
        icon: BookOpenCheck,
      }
    ],
  },
  {
    key: "QualityManagementSystem",
    icon: ShieldCheck,
    documents: [
      {
        key: "ImplementationOrder",
        href: `${baseHref}/Система менеджмента качества/Нормативные документы о внедрении СМК в БММИ/Приказ БММИ о внедрении СМК и стандартов ISO в БММИ20260430_17413514.pdf`,
        icon: FileText,
      },
      {
        key: "AcademicCouncilProtocol",
        href: `${baseHref}/Система менеджмента качества/Нормативные документы о внедрении СМК в БММИ/Протокол № 6 УС от 26.01.2024 о внедрении СМК.pdf`,
        icon: FileText,
      },
      {
        key: "QualityPolicy",
        href: `${baseHref}/Система менеджмента качества/Политика в области качества.pdf`,
        icon: BadgeCheck,
      },
      {
        key: "QualityManual",
        href: `${baseHref}/Система менеджмента качества/Руководство по качеству.pdf`,
        icon: BookOpenCheck,
      },
      {
        key: "MonitoringEvaluationManual",
        href: `${baseHref}/Система менеджмента качества/Руководство по мониторингу и оценке.pdf`,
        icon: BarChart3,
      },
      {
        key: "ProcessModel",
        href: `${baseHref}/Система менеджмента качества/Процессная модель СМК БММИ.pdf`,
        icon: Network,
      },
      {
        key: "ProcessRegistry",
        href: `${baseHref}/Система менеджмента качества/Реестр процессов СМК.pdf`,
        icon: ClipboardList,
      },
    ],
  },
  {
    key: "QualityManagementDepartment",
    icon: Building2,
    documents: [
      {
        key: "DepartmentRegulation",
        href: `${baseHref}/Система менеджмента качества/Отдел менеджмента качества/Положение ОМК.pdf`,
        icon: FileText,
      },
      // {
      //   key: "DepartmentPlan2023",
      //   href: undefined,
      //   icon: ClipboardList,
      // },
      {
        key: "DepartmentPlan2024",
        href: "https://drive.google.com/file/d/1C3KeJ_FWotuBH9wuBrz41psnyru8P1dz/view?usp=sharing",
        icon: ClipboardList,
      },
      {
        key: "DepartmentPlan2025",
        href: "https://drive.google.com/file/d/11JF6jG5YG4PiL3013PbbiBnqa3hb6ReU/view?usp=sharing",
        icon: ClipboardList,
      },
      // {
      //   key: "DepartmentReport2023",
      //   href: undefined,
      //   icon: BookOpenCheck,
      // },
      {
        key: "DepartmentReport2024",
        href: "https://drive.google.com/file/d/1BYzkqc-pwLbnPLf2SeYdu2zw_cpdh0J1/view?usp=sharing",
        icon: BookOpenCheck,
      },
      {
        key: "DepartmentReport2025",
        href: undefined,
        icon: BookOpenCheck,
      },
      {
        key: "AnalyticalReports",
        href: "https://drive.google.com/drive/folders/1B0jSdVtnQpPi733WwT6NQxzBpisOjfIs?usp=sharing",
        icon: BarChart3,
      },
    ],
  },
  {
    key: "SatisfactionReports",
    icon: Users,
    documents: [
      {
        key: "StudentsSatisfaction",
        href: undefined,
        icon: Users,
      },
      {
        key: "ApplicantsSatisfaction",
        href: undefined,
        icon: Users,
      },
      {
        key: "FacultySatisfaction",
        href: undefined,
        icon: Users,
      },
      {
        key: "StakeholdersSatisfaction",
        href: undefined,
        icon: Users,
      },
    ],
  },
] as const;

const strategyPdfHref = `${baseHref}/Стратегия развития и стратегический план развития БММИ на 2024-2028 гг/Стратегия развития БММИ на 24-28 гг.pdf`;

function SectionHeader({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6 flex items-start gap-4">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        {icon}
      </div>

      <div>
        <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          {title}
        </h2>

        <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground md:text-base">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function QualityAssurancePolicy({
  messages,
  lang,
}: QualityAssurancePolicyProps) {
  const dict = messages.Institute.QualityAssurancePolicy;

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
              <ShieldCheck className="h-8 w-8" />
            </div>

            <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
              {dict.Intro.Title}
            </h2>

            <p className="max-w-3xl text-base leading-8 text-white/85 md:text-lg">
              {dict.Intro.Description}
            </p>
          </div>

          <div className="mx-auto mb-8 grid max-w-6xl gap-5 md:grid-cols-2 xl:grid-cols-3">
            <Link
              href={`/${lang}/university/about`}
              className="group rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Target className="h-7 w-7" />
                </div>

                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>

              <h3 className="mb-3 text-xl font-bold tracking-tight text-foreground group-hover:text-primary">
                {dict.TopCards.Mission.Title}
              </h3>

              <p className="mb-6 text-sm leading-7 text-muted-foreground">
                {dict.TopCards.Mission.Description}
              </p>

              <div className="inline-flex items-center gap-2 rounded-2xl bg-[#304C9C] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#304C9C]/20 transition-all duration-200 group-hover:bg-[#263f86]">
                {dict.TopCards.Mission.Button}
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </Link>

            <InstituteDocumentCard
              title={dict.TopCards.StrategyPdf.Title}
              description={dict.TopCards.StrategyPdf.Description}
              href={strategyPdfHref}
              buttonLabel={dict.OpenButton}
              unavailableLabel={dict.Unavailable}
              icon={<LineChart className="h-7 w-7" />}
            />

            {/* <InstituteDocumentCard
              title={dict.TopCards.Qms.Title}
              description={dict.TopCards.Qms.Description}
              buttonLabel={dict.ScrollButton}
              unavailableLabel={dict.Unavailable}
              icon={<ShieldCheck className="h-7 w-7" />}
            /> */}
          </div>

          <div className="mx-auto mb-8 max-w-6xl rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8">
            <SectionHeader
              icon={<LineChart className="h-7 w-7" />}
              title={dict.Strategy.Title}
              description={dict.Strategy.Description}
            />

            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-2xl bg-primary/5 p-5">
                <h3 className="mb-4 text-lg font-bold text-foreground">
                  {dict.Strategy.PrioritiesTitle}
                </h3>

                <ul className="space-y-3">
                  {dict.Strategy.Priorities.map(
                    (item: string, index: number) => (
                      <li
                        key={index}
                        className="flex gap-3 text-sm leading-7 text-muted-foreground"
                      >
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div className="rounded-2xl bg-muted/40 p-5">
                <h3 className="mb-3 text-lg font-bold text-foreground">
                  {dict.Strategy.MainGoalTitle}
                </h3>

                <p className="mb-5 text-sm leading-7 text-muted-foreground">
                  {dict.Strategy.MainGoal}
                </p>

                <h4 className="mb-3 text-base font-bold text-foreground">
                  {dict.Strategy.IndicatorsTitle}
                </h4>

                <ul className="space-y-3">
                  {dict.Strategy.Indicators.map(
                    (item: string, index: number) => (
                      <li
                        key={index}
                        className="flex gap-3 text-sm leading-7 text-muted-foreground"
                      >
                        <BadgeCheck className="mt-1 h-5 w-5 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {dict.Strategy.Goals.map(
                (
                  goal: {
                    Title: string;
                    Items: string[];
                  },
                  index: number
                ) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-border bg-background p-5"
                  >
                    <p className="mb-3 text-sm font-bold uppercase tracking-wide text-primary">
                      {dict.Strategy.GoalLabel} {index + 1}
                    </p>

                    <h3 className="mb-4 text-lg font-bold leading-7 text-foreground">
                      {goal.Title}
                    </h3>

                    <ul className="space-y-2">
                      {goal.Items.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="flex gap-3 text-sm leading-6 text-muted-foreground"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="mx-auto max-w-6xl space-y-8">
            {documentSections.map((section) => {
              const SectionIcon = section.icon;
              const sectionDict = dict.Sections[section.key];

              return (
                <section
                  key={section.key}
                  id={section.key}
                  className="rounded-[2rem] border border-border bg-background p-6 shadow-sm md:p-8"
                >
                  <SectionHeader
                    icon={<SectionIcon className="h-7 w-7" />}
                    title={sectionDict.Title}
                    description={sectionDict.Description}
                  />

                  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {section.documents.map((document) => {
                      const DocumentIcon = document.icon;
                      const item = sectionDict.Items[document.key];

                      return (
                        <InstituteDocumentCard
                          key={document.key}
                          title={item.Title}
                          description={item.Description}
                          href={document.href}
                          buttonLabel={dict.OpenButton}
                          unavailableLabel={dict.Unavailable}
                          icon={<DocumentIcon className="h-7 w-7" />}
                        />
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>

          <p className="mx-auto mt-8 max-w-4xl text-center text-sm leading-7 text-muted-foreground">
            {dict.Note}
          </p>
        </div>
      </section>
    </div>
  );
}
