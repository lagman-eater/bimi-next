import Link from "next/link";
import {
  CalendarDays,
  ClipboardList,
  GraduationCap,
  BookOpen,
  FileText,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

type Lang = "en" | "ru" | "kg";

type AcademicProcessProps = {
  messages: any;
  lang: Lang;
};

type ActionButtonProps = {
  href: string;
  children: React.ReactNode;
  lang: Lang;
  variant?: "primary" | "secondary";
};

type DocumentItem = {
  Label: string;
  Description?: string;
  Href: string;
};

function isEmptyHref(href?: string) {
  return !href || href === "#";
}

function isExternalHref(href: string) {
  return /^https?:\/\//i.test(href);
}

function isDocumentHref(href: string) {
  const cleanHref = href.split("?")[0];
  return (
    cleanHref.startsWith("/pdf/") ||
    /\.(pdf|png|jpg|jpeg|webp)$/i.test(cleanHref)
  );
}

function resolveHref(href: string, lang: Lang) {
  if (isEmptyHref(href)) return "#";

  if (
    isExternalHref(href) ||
    href.startsWith("#") ||
    href.startsWith("/pdf/") ||
    href.startsWith(`/${lang}/`) ||
    href === `/${lang}`
  ) {
    return href.startsWith("/pdf/") ? encodeURI(href) : href;
  }

  if (href.startsWith("/")) {
    return `/${lang}${href}`;
  }

  return href;
}

function shouldOpenInNewTab(href: string) {
  return isExternalHref(href) || isDocumentHref(href);
}

function ActionButton({
  href,
  children,
  lang,
  variant = "primary",
}: ActionButtonProps) {
  if (isEmptyHref(href)) return null;

  const resolvedHref = resolveHref(href, lang);
  const openInNewTab = shouldOpenInNewTab(resolvedHref);

  const className =
    variant === "primary"
      ? "inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-md"
      : "inline-flex items-center justify-center gap-2 rounded-2xl border border-primary/25 bg-background px-5 py-3 text-sm font-semibold text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/5 hover:shadow-md";

  return (
    <Link
      href={resolvedHref}
      target={openInNewTab ? "_blank" : undefined}
      rel={openInNewTab ? "noopener noreferrer" : undefined}
      className={className}
    >
      {children}
      {openInNewTab ? (
        <ExternalLink className="h-4 w-4" />
      ) : (
        <ArrowRight className="h-4 w-4" />
      )}
    </Link>
  );
}

function SectionCard({
  id,
  icon,
  title,
  subtitle,
  children,
}: {
  id: string;
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-[190px] rounded-[2rem] border border-border bg-background p-6 shadow-sm transition-shadow duration-200 hover:shadow-md md:p-8"
    >
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          {icon}
        </div>

        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-2 text-base leading-7 text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {children}
    </section>
  );
}

function BulletList({
  items,
  variant = "check",
}: {
  items: string[];
  variant?: "check" | "alert";
}) {
  const Icon = variant === "check" ? CheckCircle2 : AlertCircle;

  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex gap-3 text-sm leading-6 text-muted-foreground md:text-base"
        >
          <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function DocumentGrid({
  documents,
  openLabel,
  lang,
}: {
  documents: DocumentItem[];
  openLabel: string;
  lang: Lang;
}) {
  const visibleDocuments = documents.filter(
    (document) => !isEmptyHref(document.Href)
  );

  if (!visibleDocuments.length) return null;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {visibleDocuments.map((document, index) => {
        const resolvedHref = resolveHref(document.Href, lang);
        const openInNewTab = shouldOpenInNewTab(resolvedHref);

        return (
          <Link
            key={`${document.Label}-${index}`}
            href={resolvedHref}
            target={openInNewTab ? "_blank" : undefined}
            rel={openInNewTab ? "noopener noreferrer" : undefined}
            className="group flex h-full flex-col rounded-2xl border border-border bg-background p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5 hover:shadow-sm"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <FileText className="h-5 w-5" />
            </div>

            <h3 className="mb-2 text-base font-bold leading-6 text-foreground group-hover:text-primary">
              {document.Label}
            </h3>

            {document.Description && (
              <p className="text-sm leading-6 text-muted-foreground">
                {document.Description}
              </p>
            )}

            <span className="mt-5 inline-flex w-fit items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all duration-200 group-hover:opacity-90">
              {openLabel}
              <ExternalLink className="h-4 w-4" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export default function AcademicProcess({
  messages,
  lang,
}: AcademicProcessProps) {
  const dict = messages.Students.AcademicProcess;

  const sections = [
    {
      label: dict.Sections[0],
      href: "#class-schedule",
      icon: <CalendarDays className="h-5 w-5" />,
    },
    {
      label: dict.Sections[1],
      href: "#exam-schedule",
      icon: <ClipboardList className="h-5 w-5" />,
    },
    {
      label: dict.Sections[2],
      href: "#academic-calendar",
      icon: <CalendarDays className="h-5 w-5" />,
    },
    {
      label: dict.Sections[3],
      href: "#elective-courses",
      icon: <BookOpen className="h-5 w-5" />,
    },
    {
      label: dict.Sections[4],
      href: "#rating-system",
      icon: <GraduationCap className="h-5 w-5" />,
    },
    {
      label: dict.Sections[5],
      href: "#student-memo",
      icon: <ShieldCheck className="h-5 w-5" />,
    },
  ];

  const calendarActions = [
    {
      label: dict.AcademicCalendar.FallButton,
      href: dict.AcademicCalendar.FallHref,
      variant: "primary" as const,
    },
    {
      label: dict.AcademicCalendar.SpringButton,
      href: dict.AcademicCalendar.SpringHref,
      variant: "secondary" as const,
    },
  ];

  const electiveActions = [
    {
      label: dict.ElectiveCourses.CoursesButton,
      href: dict.ElectiveCourses.CoursesHref,
      variant: "primary" as const,
    },
    {
      label: dict.ElectiveCourses.SurveyButton,
      href: dict.ElectiveCourses.SurveyHref,
      variant: "secondary" as const,
    },
  ].filter((action) => !isEmptyHref(action.href));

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

      <section className="px-4 pb-8">
        <div className="container mx-auto">
          <div className="rounded-[2rem] border border-border bg-background/90 p-5 shadow-sm backdrop-blur md:p-6">
            <h2 className="mb-4 text-xl font-bold text-foreground">
              {dict.SectionsTitle}
            </h2>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sections.map((section) => (
                <Link
                  key={section.href}
                  href={section.href}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-4 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5 hover:text-primary hover:shadow-sm"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    {section.icon}
                  </span>
                  {section.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="px-4 pb-20">
        <div className="container mx-auto space-y-8">
          <SectionCard
            id="class-schedule"
            icon={<CalendarDays className="h-7 w-7" />}
            title={dict.ClassSchedule.Title}
            subtitle={dict.ClassSchedule.Subtitle}
          >
            <p className="mb-6 text-base leading-8 text-muted-foreground">
              {dict.ClassSchedule.Description}
            </p>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl bg-primary/5 p-5">
                <h3 className="mb-4 text-lg font-bold text-foreground">
                  {dict.ClassSchedule.HowToTitle}
                </h3>
                <BulletList items={dict.ClassSchedule.Steps} />
              </div>

              <div className="rounded-2xl bg-muted/40 p-5">
                <h3 className="mb-4 text-lg font-bold text-foreground">
                  {dict.ClassSchedule.ImportantTitle}
                </h3>
                <BulletList
                  items={dict.ClassSchedule.Important}
                  variant="alert"
                />
              </div>
            </div>

            <div className="mt-6">
              <ActionButton href={dict.ClassSchedule.Href} lang={lang}>
                {dict.ClassSchedule.Button}
              </ActionButton>
            </div>
          </SectionCard>

          <SectionCard
            id="exam-schedule"
            icon={<ClipboardList className="h-7 w-7" />}
            title={dict.ExamSchedule.Title}
            subtitle={dict.ExamSchedule.Subtitle}
          >
            <p className="mb-6 text-base leading-8 text-muted-foreground">
              {dict.ExamSchedule.Description}
            </p>

            <ActionButton href={dict.ExamSchedule.Href} lang={lang}>
              {dict.ExamSchedule.Button}
            </ActionButton>
          </SectionCard>

          <SectionCard
            id="academic-calendar"
            icon={<CalendarDays className="h-7 w-7" />}
            title={dict.AcademicCalendar.Title}
            subtitle={dict.AcademicCalendar.Subtitle}
          >
            <p className="mb-6 text-base leading-8 text-muted-foreground">
              {dict.AcademicCalendar.Description}
            </p>

            <div className="mb-6 rounded-2xl bg-primary/5 p-5">
              <h3 className="mb-4 text-lg font-bold text-foreground">
                {dict.AcademicCalendar.ListTitle}
              </h3>
              <BulletList items={dict.AcademicCalendar.Items} />
            </div>

            {calendarActions.length > 0 && (
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {calendarActions.map((action) => isEmptyHref(action.href) ? (
                  <div
                    key={action.label}
                    className="flex flex-col gap-1 rounded-2xl border border-dashed border-border bg-muted/30 p-4"
                  >
                    <span className="font-semibold text-foreground">
                      {action.label}
                    </span>

                    <span className="text-sm text-muted-foreground">
                      {dict.DocumentsUnavailable}
                    </span>
                  </div>
                ) : (
                  <ActionButton
                    key={action.label}
                    href={action.href}
                    lang={lang}
                    variant={action.variant}
                  >
                    {action.label}
                  </ActionButton>
                ))}
              </div>
            )}
          </SectionCard>

          <SectionCard
            id="elective-courses"
            icon={<BookOpen className="h-7 w-7" />}
            title={dict.ElectiveCourses.Title}
            subtitle={dict.ElectiveCourses.Subtitle}
          >
            <p className="mb-6 text-base leading-8 text-muted-foreground">
              {dict.ElectiveCourses.Description}
            </p>

            <div className="mb-6 rounded-2xl bg-primary/5 p-5">
              <BulletList items={dict.ElectiveCourses.Notes} />
            </div>

            {electiveActions.length > 0 && (
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {electiveActions.map((action) => (
                  <ActionButton
                    key={action.label}
                    href={action.href}
                    lang={lang}
                    variant={action.variant}
                  >
                    {action.label}
                  </ActionButton>
                ))}
              </div>
            )}
          </SectionCard>

          <SectionCard
            id="rating-system"
            icon={<GraduationCap className="h-7 w-7" />}
            title={dict.RatingSystem.Title}
            subtitle={dict.RatingSystem.Subtitle}
          >
            <p className="mb-6 text-base leading-8 text-muted-foreground">
              {dict.RatingSystem.Description}
            </p>

            <DocumentGrid
              documents={dict.RatingSystem.Documents}
              openLabel={dict.OpenButton}
              lang={lang}
            />
          </SectionCard>

          <SectionCard
            id="student-memo"
            icon={<ShieldCheck className="h-7 w-7" />}
            title={dict.StudentMemo.Title}
            subtitle={dict.StudentMemo.Subtitle}
          >
            <p className="mb-6 text-base leading-8 text-muted-foreground">
              {dict.StudentMemo.Description}
            </p>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl bg-primary/5 p-5">
                <h3 className="mb-4 text-lg font-bold text-foreground">
                  {dict.StudentMemo.RulesTitle}
                </h3>
                <BulletList items={dict.StudentMemo.Rules} />
              </div>

              <div className="rounded-2xl bg-muted/40 p-5">
                <h3 className="mb-3 text-lg font-bold text-foreground">
                  {dict.StudentMemo.SafetyTitle}
                </h3>

                <p className="mb-5 text-sm leading-7 text-muted-foreground md:text-base">
                  {dict.StudentMemo.SafetyText}
                </p>

                <h4 className="mb-4 text-base font-bold text-foreground">
                  {dict.StudentMemo.EmergencyTitle}
                </h4>

                <BulletList
                  items={dict.StudentMemo.Emergency}
                  variant="alert"
                />
              </div>
            </div>

            <div className="mt-6">
              <ActionButton href={dict.StudentMemo.Href} lang={lang}>
                {dict.OpenButton}
              </ActionButton>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
