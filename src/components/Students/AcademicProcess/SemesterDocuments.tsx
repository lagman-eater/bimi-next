import Link from "next/link";
  import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    BookOpen,
  } from "lucide-react";
  
  import AcademicProcessBreadcrumbs from "./AcademicProcessBreadcrumbs";
  import InstituteDocumentCard from "@/components/Institute/shared/InstituteDocumentCard";
  
  type Lang = "ru" | "en" | "kg";
  type Kind = "exams" | "syllabi";
  
  type SemesterDocument = {
    semester: number;
    href: string;
  };
  
  // Добавлять только подтверждённые документы
  // и соответствующие номера семестров.
  
  const semesterDocuments: Record<Kind, SemesterDocument[]> = {
    exams: [],
    syllabi: [],
  };
  
  export default function SemesterDocuments({
    messages,
    lang,
    kind,
  }: {
    messages: any;
    lang: Lang;
    kind: Kind;
  }) {
    const d = messages.Students.AcademicProcess;
    const t = d.DocumentPages;
  
    const exams = kind === "exams";
  
    const title = exams
      ? t.ExamTitle
      : t.SyllabiTitle;
  
    const description = exams
      ? t.ExamDescription
      : t.SyllabiDescription;
  
    const href = exams
      ? d.ExamSchedule.ArchiveHref
      : d.ElectiveCourses.CatalogHref;
  
    const Icon = exams ? CalendarDays : BookOpen;
  
    const base =
      "/" + lang + "/students/academic-process/";
  
    const docs = semesterDocuments[kind];
  
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <AcademicProcessBreadcrumbs
          lang={lang}
          items={[
            {
              label: d.Hero.Title,
              href: base,
            },
            {
              label: title,
            },
          ]}
        />
  
        <header className="rounded-[2rem] bg-gradient-to-br from-[#10254D] to-[#304C9C] p-7 text-white md:p-12">
          <Icon className="mb-5 h-10 w-10" />
  
          <h1 className="text-3xl font-extrabold md:text-5xl">
            {title}
          </h1>
  
          <p className="mt-5 max-w-3xl leading-8 text-white/90">
            {description}
          </p>
  
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-[#304C9C]"
            >
              {exams ? t.ExamLink : t.CatalogLink}
              <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </header>
  
        <section className="mt-10">
          <h2 className="text-2xl font-bold text-foreground">
            {t.SemesterTitle}
          </h2>
  
          {docs.length > 0 ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {docs.map((doc) => (
                <InstituteDocumentCard
                  key={doc.href}
                  title={t.Semester + " " + doc.semester}
                  href={doc.href}
                  buttonLabel={d.OpenButton}
                  unavailableLabel={d.DocumentsUnavailable}
                />
              ))}
            </div>
          ) : (
            <p className="mt-5 rounded-2xl border border-dashed border-border bg-muted/30 p-6 text-muted-foreground">
              {t.Empty}
            </p>
          )}
        </section>
  
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href={base}
            className="inline-flex items-center gap-2 font-bold text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.Back}
          </Link>
  
          {!exams && (
            <Link
              href={base + "elective-courses/"}
              className="rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground"
            >
              {t.Survey}
            </Link>
          )}
        </div>
      </div>
    );
  }
  